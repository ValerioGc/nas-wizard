#!/usr/bin/env bash
# Prepares Debian for the NAS, run first by the entry script. It asks for nothing.
#
#   sudo ./install.sh
#   ./install.sh --dry-run        # prints what it would do, without doing it

set -euo pipefail

here=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)

case ${1:-} in
  --dry-run | '') ;;
  *)
    printf 'error: unknown option: %s\n' "$1" >&2
    exit 2
    ;;
esac

say() { printf '\n== %s\n' "$1"; }

say "Operating system"
"$here/../os_configuration/install.sh" "$@"
