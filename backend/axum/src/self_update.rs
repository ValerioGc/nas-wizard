//! `nas-wizard self-update --into <dir>` looks for a newer wizard before this one starts, and
//! prints the folder where it unpacked it. It asks without a token, so with a private repository
//! the wizard of the package goes on.

use crate::{
    config::Config,
    forge::{self, Wanted},
};
use std::path::{Path, PathBuf};

pub const VERSION: &str = env!("CARGO_PKG_VERSION");

pub fn wizard_asset(version: &str) -> String {
    format!("nas-wizard-{version}-linux-x64.tar.gz")
}

pub async fn run(config: &Config, into: &Path) -> Result<Option<PathBuf>, String> {
    let release = forge::latest(config, &config.wizard_repository, None)
        .await
        .map_err(|failure| failure.describe(&config.wizard_repository))?;
    if !forge::is_newer(&release.version, VERSION) {
        return Ok(None);
    }
    let directory = into.join(&release.version);
    let wanted = Wanted {
        repository: &config.wizard_repository,
        asset: wizard_asset,
    };
    forge::fetch(config, &wanted, None, &directory).await?;
    Ok(Some(directory))
}

#[cfg(test)]
#[path = "../tests/self_update.rs"]
mod tests;
