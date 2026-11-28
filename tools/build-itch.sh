#!/bin/sh
# Nullstorm · tools/build-itch.sh · Zips the playable game for an itch.io HTML upload.
# Run from the repo root: sh tools/build-itch.sh  →  nullstorm-itch.zip (index.html at the zip root)
set -e
cd "$(dirname "$0")/.."
rm -f nullstorm-itch.zip
# sw.js is left out on purpose: itch.io serves each upload from its own URL, so the offline cache is not needed there
zip -q -r nullstorm-itch.zip index.html css js icons manifest.webmanifest LICENSE
echo "Wrote nullstorm-itch.zip ($(du -k nullstorm-itch.zip | cut -f1)K)"
