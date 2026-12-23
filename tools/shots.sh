#!/bin/sh
# Developer helper: renders a fixed set of views with headless Chrome, for checking the site.
# Usage: tools/shots.sh [name-query pairs...]   (defaults below)
if [ $# -gt 0 ]; then set -- "$@"; else
set -- \
  earth "at=earth&L=4.45" \
  moonclose "at=moon&L=3&speed=1" \
  saturn "at=saturn&L=5.75" \
  card "at=moon&L=4.6&lang=zh&sel=moon" \
  system "at=sun&L=10.75&lang=zh" \
  kuiper "at=sun&L=11.4&lang=zh" \
  stars "at=sun&L=14.9&lang=zh" \
  milkyway "at=milkyway&L=18.1&lang=zh" \
  andromeda "at=g0224&lang=zh&sel=g0224" \
  galaxies "at=universe&L=21.3&lang=zh" \
  universe "at=universe&L=23.9&lang=zh"
fi
DIR=$(cd "$(dirname "$0")" && pwd)
while [ $# -ge 2 ]; do "$DIR/shot.sh" "$1" "$2" "${W:-1280}" "${H:-800}" 2>&1 | grep -v "GPU stall" | grep -v "^saved"; shift 2; done
echo "done"
