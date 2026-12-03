#!/usr/bin/env bash
# Installs the brand typefaces. Archivo (OFL) is committed to the repo;
# Satoshi (ITF Free Font License) is not, because the licence forbids
# redistribution through publicly accessible servers and this repo is public.
set -euo pipefail
cd "$(dirname "$0")/.."

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

echo "Fetching Satoshi from Fontshare..."
curl -sL --fail -A "Mozilla/5.0" \
  "https://api.fontshare.com/v2/fonts/download/satoshi" -o "$tmp/satoshi.zip"
unzip -q "$tmp/satoshi.zip" -d "$tmp/x"

src="$tmp/x/Satoshi_Complete/Fonts/WEB/fonts"
mkdir -p video/public/fonts thumbnail/fonts
for w in Regular Medium Bold Black; do
  cp "$src/Satoshi-$w.ttf" video/public/fonts/
  cp "$src/Satoshi-$w.ttf" thumbnail/fonts/
done

echo "Installed:"
ls -1 video/public/fonts/Satoshi-*.ttf
echo
echo "Licence: $tmp is removed, but the ITF Free Font License ships inside the"
echo "zip at Satoshi_Complete/License/FFL.txt. Commercial use and self-hosting"
echo "are permitted; redistribution is not."
