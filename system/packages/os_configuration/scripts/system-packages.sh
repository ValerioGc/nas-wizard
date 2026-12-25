#!/usr/bin/env bash
# Installs the missing Debian packages the launcher needs, without what they recommend.
#
#   polkitd          grants the launcher its few actions
#   nftables         filters the addresses in front of the NAS
#   network-manager  lists and joins the wireless networks
#   wpasupplicant    joins a wireless network for NetworkManager
#   wireless-regdb   the radio rules of the country
#   parted/e2fsprogs initialize the empty data disks
#   smartmontools    reads the health of the disks
#   cryptsetup       encrypts the data disks with LUKS2
#   avahi-daemon     announces the NAS as <name>.local (mDNS)
#
# NetworkManager leaves the interfaces of /etc/network/interfaces alone, so an SSH connection stays
# up. The packages installed here are written in /var/lib/nas-os-configuration/packages, and only
# those are removed later by scripts/uninstall.sh.
#
#   sudo scripts/system-packages.sh [--dry-run]

set -euo pipefail

readonly PACKAGES=(polkitd nftables network-manager wpasupplicant wireless-regdb parted e2fsprogs smartmontools cryptsetup avahi-daemon)

# Overridable so the script can be tested without root and without writing into /var/lib.
readonly STATE=${NAS_CONFIGURATION_STATE:-/var/lib/nas-os-configuration}
readonly ROOT=${NAS_CONFIGURATION_ROOT:-}

readonly LOCK_WAIT=(-o DPkg::Lock::Timeout=600)

fail() {
  printf 'error: %s\n' "$1" >&2
  exit 1
}

dry_run=false
case ${1:-} in
  --dry-run) dry_run=true ;;
  '') ;;
  *) fail "unknown option: $1" ;;
esac

$dry_run || [[ $EUID -eq 0 || -n ${NAS_CONFIGURATION_STATE:-} ]] || fail "it has to run as root, with sudo $0"

installed() {
  dpkg-query -W -f='${Status}' "$1" 2>/dev/null | grep -q 'install ok installed'
}

missing=()
for package in "${PACKAGES[@]}"; do
  installed "$package" || missing+=("$package")
done
if $dry_run; then
  if ((${#missing[@]} == 0)); then
    printf 'system packages already installed: %s\n' "${PACKAGES[*]}"
  else
    printf '[dry run] apt-get install --no-install-recommends %s\n' "${missing[*]}"
  fi
  exit 0
fi

export DEBIAN_FRONTEND=noninteractive
before=$(mktemp)
trap 'rm -f -- "$before"' EXIT
dpkg-query -W -f='${binary:Package}\t${db:Status-Status}\n' |
  awk '$2 == "installed" { print $1 }' | LC_ALL=C sort -u >"$before"
record_packages() {
  local status=$?
  "$(dirname -- "${BASH_SOURCE[0]}")/uninstall.sh" --record-packages "$before" || status=1
  rm -f -- "$before"
  exit "$status"
}
trap record_packages EXIT

if ((${#missing[@]} == 0)); then
  printf 'system packages already installed: %s\n' "${PACKAGES[*]}"
else
  apt-get update -q -o APT::Update::Error-Mode=any "${LOCK_WAIT[@]}" || fail 'the package index could not be refreshed'
  install -d -m 0755 "$STATE"
  printf '%s\n' "${missing[@]}" >>"$STATE/packages"
  apt-get install -q -y --no-install-recommends "${LOCK_WAIT[@]}" -- "${missing[@]}" ||
    fail "apt-get could not install ${missing[*]}"
  printf 'installed: %s\n' "${missing[*]}"
fi

if [[ ! -f $ROOT/etc/NetworkManager/NetworkManager.conf ]]; then
  install -d -m 0755 "$ROOT/etc/NetworkManager"
  cat >"$ROOT/etc/NetworkManager/NetworkManager.conf" <<'CONFIG'
[main]
plugins=ifupdown,keyfile

[ifupdown]
managed=false
CONFIG
fi
systemctl enable --now NetworkManager.service
