# Coniverse · 宇宙之旅

**English** | [中文](README.zh-CN.md)

A local website for children that lets them zoom seamlessly from Earth out to the edge of the
observable universe: planets and moons, the asteroid and Kuiper belts, the real constellations,
the nearest stars, the Milky Way, other galaxies and the cosmic web. Each place has a short,
child-friendly story and a longer detailed part in seven languages, and the short story can
also be read aloud in every language. You can simply open the site in your browser on GitHub Pages,
or run it on your own computer and home network — after the download, the desktop app and the local
server need no internet connection.

## Screenshots

|                                  |                                  |
| -------------------------------- | -------------------------------- |
| ![Earth](screenshots/earth.png)   | ![Saturn](screenshots/saturn.png) |
| Earth, 2,000 km wide             | Saturn and seven of its moons     |
| ![Solar System](screenshots/system.png) | ![Nearby stars](screenshots/stars.png) |
| The Solar System with the real constellations (中文) | The nearest stars, to scale (中文) |
| ![Milky Way](screenshots/milkyway.png) | ![Universe](screenshots/universe.png) |
| The Milky Way from outside       | The cosmic web at the edge of the observable universe (中文) |
| ![Story card](screenshots/card.png) | ![On a phone](screenshots/phone-earth.png) |
| A story card, read aloud in Chinese (中文) | The same site on a phone |

## Features

- One continuous zoom, Earth → planets → Solar System → nearby stars → Milky Way → galaxies →
  the observable universe, with a scale that is real at every level.
- Real data: about 9,200 stars with true positions, brightness and colour; about 10,600 galaxies;
  the 88 constellations; Keplerian planet orbits.
- A story card for every world, in 中文, English, 日本語, Deutsch, Español, Français and العربية —
  "Read to me" plays a recorded voice in the card's own language, and "Take me there" flies to it.
- Names that never cover each other or the interface, on any screen from a phone to a desktop.
- The time menu speeds up the planets: watch Mercury race around the Sun, or Neptune crawl.
- The ♪ button plays a gentle music loop.

## Getting started

### Open in your browser (no download)

Open [https://uni8wolf.github.io/coniverse/](https://uni8wolf.github.io/coniverse/) and the whole
journey loads right in the browser — on a computer, tablet or phone. The first visit downloads a few
megabytes; the "Read to me" recordings for each language are fetched only when you press the button.

### Desktop app

Download an installer from the project's **GitHub Releases** page:

- **macOS:** `Coniverse-0.0.1-arm64.dmg` (Apple Silicon) or `Coniverse-0.0.1-x64.dmg` (Intel) —
  open it and drag Coniverse into Applications.
- **Windows:** `Coniverse-Setup-0.0.1.exe` — run it and start Coniverse from the Start Menu.
- **Linux:** `Coniverse-0.0.1-x86_64.AppImage`.

The app bundles its own browser engine and needs no Node.js and no internet connection. The
installers are not code-signed, so the system shows a warning the first time:

- **Windows SmartScreen:** choose **More info** → **Run anyway**.
- **Windows Smart App Control (new Windows 11 installs):** this stricter block has no
  "Run anyway" button. To run the app, open **Windows Security** → **App & browser control** →
  **Smart App Control settings** and choose **Off**, then start Coniverse again. This switch is
  one-way: Windows only turns Smart App Control back on when Windows itself is reinstalled or
  reset, so only turn it off if you are comfortable managing what runs on that computer yourself.
- **macOS Gatekeeper:** right-click Coniverse and choose **Open**, or use System Settings →
  Privacy & Security → **Open Anyway**.

### Run from source

Install [Node.js](https://nodejs.org/) 18 or newer, download this repository from GitHub (green
**Code** button → **Download ZIP**, or clone it), then:

- **Windows:** double-click `start-windows.bat`
- **macOS:** double-click `start-mac.command`
- **Any system:** `npm start` (or `node serve.mjs`)

The local server starts and your browser opens `http://localhost:4173`. A tablet or phone on the
same Wi-Fi can open the "On your network" address the server prints. Stop with `Control+C`.

## Where the data comes from

| Part                          | Source                                   | Notes                                                                                |
| ----------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------ |
| Planet positions              | Keplerian orbit formulas (Standish, JPL) | Good for 1800–2050. Fine for viewing, not for observing.                              |
| Moon positions                | Simplified circular orbits               | Real tilts, sizes, distances and periods; today's exact positions are approximate.    |
| Stars                         | HYG catalogue (about 9,200 stars)        | Real 3-D positions, brightness and colour.                                            |
| Constellations                | d3-celestial                             | 88 constellations with Simplified Chinese names.                                      |
| Galaxies                      | OpenNGC (about 10,600 galaxies)          | Real directions and sizes; distances from redshift or brightness.                     |
| Milky Way, cosmic web         | Procedural                               | A particle model matching the real size and structure; the cosmic web is an illustration. |
| Narration                     | NVIDIA Magpie TTS Multilingual           | Pre-recorded MP3s, generated locally; the site only plays the files.                  |

Sizes and distances are to scale at every level. Only point-like things (stars, planets seen from
far away) are drawn larger than they really appear, otherwise they would be invisible.

## Development

```sh
npm install           # once, for the desktop-app tooling
npm start             # run the site
npm test              # logic tests, no browser needed
npm run smoke         # browser failure-mode tests (needs headless Chrome)
npm run dist:win      # build the Windows installer (also: npm run dist:mac, npm run dist:linux)
```

To rebuild the data or the narration from the original catalogues and model, see
[CREDITS.md](CREDITS.md). If Electron downloads too slowly, set
`ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/` and
`ELECTRON_BUILDER_BINARIES_MIRROR=https://npmmirror.com/mirrors/electron-builder-binaries/`.

## Licences and credits

Different parts of Coniverse use different licences; [LICENSE.md](LICENSE.md) maps every folder and
[CREDITS.md](CREDITS.md) lists the sources, changes and notices. Full licence texts are in
[LICENSES/](LICENSES/).

- Code: Coniverse contributors — written with AI assistance under human direction and review — MIT.
- Original stories and text: Coniverse contributors, CC BY 4.0.
- Stars: [HYG Database](https://github.com/astronexus/HYG-Database), CC BY-SA 4.0.
- Galaxies: [OpenNGC](https://github.com/mattiaverga/OpenNGC), CC BY-SA 4.0.
- Constellations: [d3-celestial](https://github.com/ofrohn/d3-celestial), BSD-3-Clause.
- Planet textures: [Solar System Scope](https://www.solarsystemscope.com/textures/), CC BY 4.0.
- Music: ["Frozen Star"](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Frozen%20Star.mp3)
  by Kevin MacLeod (incompetech.com), CC BY 4.0.
- Narration: generated locally with
  [NVIDIA Magpie TTS Multilingual](https://huggingface.co/nvidia/magpie_tts_multilingual_357m),
  NVIDIA Open Model License.
- 3D engine: [three.js](https://threejs.org), MIT.
