#!/bin/sh
# Developer helper: a phone-size screenshot (default 390 by 844 CSS pixels, saved at double size
# like a real phone screen).
# Usage: tools/phone.sh <name> "<url query>" [width] [height]
# Example: tools/phone.sh earth "at=earth&L=4.45"
tools/shot.sh "$1" "$2" "${3:-390}" "${4:-844}"
