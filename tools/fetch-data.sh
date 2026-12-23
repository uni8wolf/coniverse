#!/bin/sh
# Downloads the open-licensed source material for Coniverse into a scratch folder.
# Usage: tools/fetch-data.sh [target-dir]   (default: /tmp/coniverse_fetch/raw)
set -e
RAW="${1:-/tmp/coniverse_fetch/raw}"
mkdir -p "$RAW"
TEX="$RAW/../textures"
mkdir -p "$TEX"
UA="coniverse-local-build/1.0 (personal, non-commercial)"

dl() { # dl <url> <output-file>
  if [ -s "$RAW/$2" ]; then echo "have   $2"; else
    echo "fetch  $2"; curl -sS -L -m 300 -A "$UA" --retry 2 -o "$RAW/$2" "$1"
  fi
}

# Stars (HYG v3.8, CC BY-SA 4.0) - served by jsDelivr because raw.githubusercontent.com is slow here
dl "https://cdn.jsdelivr.net/gh/astronexus/HYG-Database@main/hyg/v3/hyg_v38.csv.gz" hyg_v38.csv.gz
dl "https://raw.githubusercontent.com/astronexus/HYG-Database/main/hyg/CURRENT/LICENSE" hyg_LICENSE
# Galaxies (OpenNGC, CC BY-SA 4.0)
dl "https://cdn.jsdelivr.net/gh/mattiaverga/OpenNGC@master/database_files/NGC.csv" OpenNGC.csv
# Constellations, star names (d3-celestial, BSD-3-Clause)
dl "https://raw.githubusercontent.com/ofrohn/d3-celestial/master/data/constellations.lines.json" constellations.lines.json
dl "https://raw.githubusercontent.com/ofrohn/d3-celestial/master/data/constellations.json" constellations.json
dl "https://raw.githubusercontent.com/ofrohn/d3-celestial/master/data/starnames.json" starnames.json

# Planet textures (Solar System Scope, CC BY 4.0)
for f in 2k_sun.jpg 2k_mercury.jpg 2k_venus_atmosphere.jpg 2k_earth_daymap.jpg \
         2k_earth_nightmap.jpg 2k_earth_clouds.jpg 2k_moon.jpg 2k_mars.jpg \
         2k_jupiter.jpg 2k_saturn.jpg 2k_saturn_ring_alpha.png 2k_uranus.jpg \
         2k_neptune.jpg 2k_stars_milky_way.jpg; do
  if [ -s "$TEX/$f" ]; then echo "have   $f"; else
    echo "fetch  $f"; curl -sS -L -m 300 -A "$UA" -o "$TEX/$f" "https://www.solarsystemscope.com/textures/download/$f"
  fi
done
echo "done: $RAW"
