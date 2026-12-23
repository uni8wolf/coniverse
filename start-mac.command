#!/bin/sh
# Double-click this file on macOS to start Coniverse and open it in your browser.
cd "$(dirname "$0")" || exit 1
pause_if_interactive() {
  if [ -t 0 ]; then
    printf "Press Return to close this window."
    read -r _
  fi
}
if ! command -v node >/dev/null 2>&1; then
  echo "Coniverse needs Node.js 18 or newer."
  echo "Install it from https://nodejs.org/ by choosing the LTS button, then double-click this file again."
  pause_if_interactive
  exit 1
fi
node serve.mjs --open
status=$?
if [ "$status" -ne 0 ]; then
  pause_if_interactive
fi
exit "$status"
