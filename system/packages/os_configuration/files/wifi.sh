#!/usr/bin/env bash
# Unmasks and starts wpa_supplicant only on a machine with a wireless card. Run at every boot by
# nas-os-wifi.service, and by udev when a card appears later. The mask is in /run only, so nothing
# is written on the disk.

set -euo pipefail

export PATH=${PATH:-/usr/sbin:/usr/bin:/sbin:/bin}
readonly NET=${NAS_WIFI_NET:-/sys/class/net}
readonly UNIT=wpa_supplicant.service

shopt -s nullglob
cards=("$NET"/*/wireless "$NET"/*/phy80211)

if ((${#cards[@]} > 0)); then
  systemctl unmask --runtime "$UNIT"
  systemctl start --no-block "$UNIT" || true
  echo "a wireless card is there, $UNIT available"
else
  systemctl mask --runtime "$UNIT"
  systemctl stop --no-block "$UNIT" || true
  echo "no wireless card, $UNIT off until one appears"
fi
