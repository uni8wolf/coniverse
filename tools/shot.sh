#!/bin/sh
# Developer helper: renders the site in headless Chrome and saves a screenshot.
# Prints any browser or shader errors (and exits with status 1) so a broken shader is never missed.
# Waits until the site has finished loading before taking the picture.
# Usage: tools/shot.sh <name> "<url query>" [width] [height]
# Example: tools/shot.sh earth "at=earth&L=4.95"
# A width under 500 is a phone (see also tools/phone.sh).
exec node "$(dirname "$0")/shot.mjs" "$@"
