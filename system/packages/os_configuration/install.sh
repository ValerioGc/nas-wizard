#!/usr/bin/env bash
# Prepares Debian for the NAS, with the packages the launcher needs, the Wi-Fi check, the screen and
# the base firewall, which comes last because it learns the user of the screen.
#
#   sudo ./install.sh
#   ./install.sh --dry-run      # prints what it would do, without doing it

set -euo pipefail

here=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
case ${1:-} in
  --dry-run|'') ;;
  *) printf 'error: unknown option: %s\n' "$1" >&2; exit 2 ;;
esac
if [[ ${1:-} != --dry-run ]]; then
  "$here/scripts/uninstall.sh" --snapshot
fi
"$here/scripts/system-packages.sh" "$@"
"$here/scripts/wifi.sh" "$@"
"$here/scripts/screen.sh" "$@"
"$here/scripts/firewall.sh" "$@"
