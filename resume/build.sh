#!/bin/sh
# Renders resume/resume.html to public/resume.pdf with headless Chrome.
set -e
cd "$(dirname "$0")/.."
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu \
  --no-pdf-header-footer --print-to-pdf="public/resume.pdf" "file://$PWD/resume/resume.html" 2>/dev/null
echo "Wrote public/resume.pdf"
