//! The interface on a monitor connected to the NAS. `nas-wizard screen` starts and stops the
//! browser on tty1 and leaves the screen to the text console on Ctrl+Alt+F2. DEVELOPMENT.md
//! describes the cycle.

use std::{
    collections::HashSet,
    fs,
    io::Read,
    path::{Path, PathBuf},
    process::Command,
    sync::{Arc, Mutex},
    time::{Duration, Instant},
};

pub const BROWSER: &str = "nas-os-screen-browser.service";
pub const CONSOLE: &str = "tty1";
pub const DEFAULT_MINUTES: u64 = 10;
const MAX_MINUTES: u64 = 240;
const TICK: Duration = Duration::from_secs(1);
const EVENT_SIZE: usize = 24;

#[derive(Debug, Clone)]
pub struct Paths {
    pub outputs: PathBuf,
    pub inputs: PathBuf,
    pub framebuffers: PathBuf,
    pub minutes: PathBuf,
    pub console: PathBuf,
}

impl Paths {
    pub fn system() -> Self {
        Self {
            outputs: PathBuf::from("/sys/class/drm"),
            inputs: PathBuf::from("/dev/input"),
            framebuffers: PathBuf::from("/sys/class/graphics"),
            minutes: std::env::var_os("NAS_SCREEN_MINUTES").map_or_else(
                || PathBuf::from("/var/lib/nas-os/screen-off-minutes"),
                PathBuf::from,
            ),
            console: PathBuf::from("/sys/class/tty/tty0/active"),
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum State {
    Dark,
    Showing,
    Standby,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Step {
    Show,
    Hide,
    Sleep,
    Wake,
}

/// What follows `state`, after nothing was touched for `idle`. The screen goes dark after `limit`.
pub fn next(
    state: State,
    connected: bool,
    idle: Duration,
    limit: Duration,
) -> (State, Option<Step>) {
    match (state, connected) {
        (State::Dark, true) => (State::Showing, Some(Step::Show)),
        (State::Dark, false) => (State::Dark, None),
        (State::Showing, false) => (State::Dark, Some(Step::Hide)),
        (State::Showing, true) if idle >= limit => (State::Standby, Some(Step::Sleep)),
        (State::Showing, true) => (State::Showing, None),
        (State::Standby, false) => (State::Dark, Some(Step::Hide)),
        (State::Standby, true) if idle < limit => (State::Showing, Some(Step::Wake)),
        (State::Standby, true) => (State::Standby, None),
    }
}

/// Reads the status of every output, without those of no monitor (writeback).
pub fn connected(outputs: &Path) -> bool {
    let Ok(entries) = fs::read_dir(outputs) else {
        return false;
    };
    entries.flatten().any(|entry| {
        let name = entry.file_name().to_string_lossy().into_owned();
        name.starts_with("card")
            && name.contains('-')
            && !name.contains("Writeback")
            && fs::read_to_string(entry.path().join("status"))
                .is_ok_and(|status| status.trim() == "connected")
    })
}

/// Always true on a machine without consoles.
pub fn in_front(console: &Path) -> bool {
    fs::read_to_string(console).map_or(true, |active| active.trim() == CONSOLE)
}

/// Minutes from 1 to 240, ten when the file is missing or not valid.
pub fn limit(minutes: &Path) -> Duration {
    let minutes = fs::read_to_string(minutes)
        .ok()
        .and_then(|text| text.trim().parse::<u64>().ok())
        .filter(|minutes| (1..=MAX_MINUTES).contains(minutes))
        .unwrap_or(DEFAULT_MINUTES);
    Duration::from_secs(minutes * 60)
}

/// Powers the framebuffers down, so the monitor goes into standby, or on again.
pub fn blank(framebuffers: &Path, dark: bool) {
    let Ok(entries) = fs::read_dir(framebuffers) else {
        return;
    };
    for entry in entries.flatten() {
        if entry.file_name().to_string_lossy().starts_with("fb") {
            let _ = fs::write(entry.path().join("blank"), if dark { "4" } else { "0" });
        }
    }
}

/// The last time a key, a button or the mouse was touched.
#[derive(Clone)]
pub struct Activity(Arc<Mutex<Instant>>);

impl Activity {
    pub fn new(now: Instant) -> Self {
        Self(Arc::new(Mutex::new(now)))
    }

    pub fn touch(&self, now: Instant) {
        if let Ok(mut last) = self.0.lock() {
            *last = now;
        }
    }

    pub fn idle(&self, now: Instant) -> Duration {
        self.0
            .lock()
            .map_or(Duration::ZERO, |last| now.saturating_duration_since(*last))
    }
}

/// Reads each input device on a thread that ends with the device. Those plugged later are found at
/// the next call.
pub fn watch_inputs(inputs: &Path, activity: &Activity, reading: &Arc<Mutex<HashSet<PathBuf>>>) {
    let Ok(entries) = fs::read_dir(inputs) else {
        return;
    };
    for entry in entries.flatten() {
        let path = entry.path();
        if !entry.file_name().to_string_lossy().starts_with("event") {
            continue;
        }
        let Ok(mut opened) = reading.lock() else {
            return;
        };

        if !opened.insert(path.clone()) {
            continue;
        }

        drop(opened);
        let (activity, reading) = (activity.clone(), reading.clone());
        std::thread::spawn(move || {
            if let Ok(mut device) = fs::File::open(&path) {
                let mut event = [0_u8; EVENT_SIZE];
                while matches!(device.read(&mut event), Ok(read) if read > 0) {
                    activity.touch(Instant::now());
                }
            }
            if let Ok(mut opened) = reading.lock() {
                opened.remove(&path);
            }
        });
    }
}

pub struct Screen<Act: FnMut(Step)> {
    paths: Paths,
    state: State,
    activity: Activity,
    reading: Arc<Mutex<HashSet<PathBuf>>>,
    act: Act,
}

impl<Act: FnMut(Step)> Screen<Act> {
    pub fn new(paths: Paths, now: Instant, act: Act) -> Self {
        Self {
            paths,
            state: State::Dark,
            activity: Activity::new(now),
            reading: Arc::new(Mutex::new(HashSet::new())),
            act,
        }
    }

    pub fn state(&self) -> State {
        self.state
    }

    pub fn activity(&self) -> &Activity {
        &self.activity
    }

    pub fn tick(&mut self, now: Instant) -> Option<Step> {
        watch_inputs(&self.paths.inputs, &self.activity, &self.reading);
        let (state, step) = next(
            self.state,
            connected(&self.paths.outputs) && in_front(&self.paths.console),
            self.activity.idle(now),
            limit(&self.paths.minutes),
        );
        self.state = state;
        if let Some(step) = step {
            // A monitor that just came, or the screen lit up again, counts from now.
            if matches!(step, Step::Show | Step::Wake) {
                self.activity.touch(now);
            }
            (self.act)(step);
        }
        step
    }
}

fn systemctl(verb: &str) {
    match Command::new("systemctl").args([verb, BROWSER]).status() {
        Ok(status) if status.success() => {}
        Ok(status) => eprintln!("systemctl {verb} {BROWSER} ended with {status}"),
        Err(error) => eprintln!("systemctl {verb} {BROWSER}: {error}"),
    }
}

pub fn carry_out(framebuffers: &Path, step: Step) {
    println!("screen: {step:?}");
    match step {
        Step::Show | Step::Wake => {
            blank(framebuffers, false);
            systemctl("start");
        }
        Step::Hide => {
            systemctl("stop");
            blank(framebuffers, false);
        }
        Step::Sleep => {
            systemctl("stop");
            blank(framebuffers, true);
        }
    }
}

/// Starts with the screen lit, in case it stopped in standby.
pub fn run(paths: Paths) {
    let framebuffers = paths.framebuffers.clone();
    blank(&framebuffers, false);
    let mut screen = Screen::new(paths, Instant::now(), move |step| {
        carry_out(&framebuffers, step);
    });
    loop {
        screen.tick(Instant::now());
        std::thread::sleep(TICK);
    }
}

#[cfg(test)]
#[path = "../tests/screen.rs"]
mod tests;
