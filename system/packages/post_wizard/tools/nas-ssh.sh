#!/usr/bin/env bash
# Opens or closes SSH from a monitor and a keyboard, also while the interface does not answer. The
# setting is the same of the Security Center, and it stays after a restart. Open sessions stay open.
#
#   sudo ~/nas-tools/nas-ssh.sh        # how SSH stands
#   sudo ~/nas-tools/nas-ssh.sh on     # open to the local network, with the password of the user
#   sudo ~/nas-tools/nas-ssh.sh off    # closed

set -uo pipefail

# Overridable so the script can be tested without a real NAS.
readonly STATE=${NAS_TOOLS_STATE:-/var/lib/nas-os}
readonly HELPER=${NAS_TOOLS_SSH_HELPER:-/usr/local/lib/nas-os/apply-ssh.sh}
readonly OWNER=${NAS_TOOLS_OWNER:-nas-os}
readonly UNIT=nas-os-ssh@apply.service
readonly TABLE=nas_ssh

fail() {
  printf 'error: %s\n' "$1" >&2
  exit 1
}

filtered() {
  nft list table inet "$TABLE" >/dev/null 2>&1
}

show() {
  if ! filtered; then
    echo 'SSH is not managed by the NAS, port 22 follows the base firewall and Debian'
  elif nft list table inet "$TABLE" | grep -q saddr; then
    echo 'SSH is open to the local network'
  else
    echo 'SSH is closed'
  fi
}

# Written as the user of the NAS, whose folder it is, so a link planted there leads nowhere else.
save() {
  runuser -u "$OWNER" -- bash -c 'printf %s "$1" >"$2.new" && mv -Tf -- "$2.new" "$2"' _ "$1" \
    "$STATE/ssh" || fail 'the setting could not be saved'
}

action=${1:-status}
case $action in
  on | off | status) (($# <= 1)) || fail 'one option at a time' ;;
  *)
    printf 'usage: sudo %s [on | off]\n' "${0##*/}" >&2
    exit 2
    ;;
esac
if ((EUID != 0)) && [[ -z ${NAS_TOOLS_STATE:-} ]]; then
  fail "it has to run as root, sudo $0"
fi
command -v nft >/dev/null || fail 'nft is not installed'

if [[ $action == status ]]; then
  show
  exit 0
fi

if [[ ! -x $HELPER ]]; then
  [[ $action == on ]] || fail 'the launcher is not installed, SSH cannot be closed from here'
  if filtered; then
    nft delete table inet "$TABLE" || fail 'nft could not remove the filter of port 22'
  fi
  show
  exit 0
fi

save "$action password"
if ! systemctl start "$UNIT"; then
  journalctl -u "$UNIT" -n 8 --no-pager -o cat 2>/dev/null
  fail "SSH was not turned $action"
fi
show
