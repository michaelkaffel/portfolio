#!/usr/bin/env bash
# Regenerates the social share images and app icons in public/ from og.html and
# icon.html, using headless Chrome and macOS sips. Run from anywhere:
#   bash scripts/share-images/render.sh
# Edit the HTML (name, role, colors), rerun, and check the results.
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
public="$here/../../public"
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

shoot() { # html width height out.png
  "$chrome" --headless=new --disable-gpu --allow-file-access-from-files --hide-scrollbars \
    --force-device-scale-factor=1 --virtual-time-budget=3000 \
    --window-size="$2,$3" --screenshot="$4" "file://$here/$1" 2>/dev/null
}

# og-image.jpg is the 1200x630 link preview; the 1:1, 4:3 and 16:9 crops are for
# the JSON-LD `image` list (Google prefers all three, each >= 1200px wide).
for spec in og-image:1200:630 og-image-16x9:1200:675 og-image-4x3:1200:900 og-image-1x1:1200:1200; do
  IFS=: read -r name w h <<<"$spec"
  shoot og.html "$w" "$h" "$tmp/$name.png"
  sips -s format jpeg -s formatOptions 72 "$tmp/$name.png" --out "$public/$name.jpg" >/dev/null
done

# Headless Chrome has a minimum window width, so render the icon large and scale it down.
shoot icon.html 1024 1024 "$tmp/icon.png"
sips -z 180 180 "$tmp/icon.png" --out "$public/apple-touch-icon.png" >/dev/null
sips -z 192 192 "$tmp/icon.png" --out "$public/android-chrome-192x192.png" >/dev/null
sips -z 512 512 "$tmp/icon.png" --out "$public/android-chrome-512x512.png" >/dev/null

ls -l "$public"/og-image*.jpg "$public"/apple-touch-icon.png "$public"/android-chrome-*.png
