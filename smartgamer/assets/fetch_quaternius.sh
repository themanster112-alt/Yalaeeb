#!/bin/bash
# Download Quaternius packs (CC0) from the Google Drive folder linked on each pack page.
set -e
cd "$(dirname "$0")"; mkdir -p lib/quaternius
for p in "${@:-animatedrobot cars cubeworldkit ultimateplatformer toonshootergamekit ultimatespacekit}"; do for q in $p; do
  u=$(curl -sL https://quaternius.com/packs/$q.html | grep -oE "https://drive.google.com/drive/folders/[A-Za-z0-9_-]+" | head -1)
  echo "$q $u"; gdown --folder -q "$u" -O lib/quaternius/$q
done; done
