#!/usr/bin/env bash
# Renders resume.html to public/resume.pdf (the "Download Resume" link) with headless Chrome.
#   bash scripts/resume/render.sh
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"

"$chrome" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$here/../../public/resume.pdf" "file://$here/resume.html" 2>/dev/null

ls -l "$here/../../public/resume.pdf"
