# Overlap

An endless tile matching game that runs in the browser and installs to a phone's home screen.

Play: https://ethangrn.github.io/overlap/

## How to play

Tap a tile, then another that shares part of its design. Shared parts disappear. Keep matching from the second tile to build a combo, and clear the board to reach the next level.

## Install on iPhone

Open the link in Safari, tap Share, then Add to Home Screen.

## Files

- `index.html`, `style.css`: page layout and looks
- `engine.js`: game rules (dealing, matching, restoring a save), no page access
- `game.js`: drawing, taps, sounds, skips, the map screen and saving
- `art.js`: small SVG drawing helpers
- `themes.js`: hand-made design sets
- `levels.js`: the design for each of the 100 levels
- `motion.js`: how each moving level moves
- `pictures.js`: the little pictures, ten per world
- `map.js`: the level map and its ten worlds
- `sw.js`: offline support
- `manifest.webmanifest`: app name, colors and icon
- `test/`: automated tests

## Develop

There is nothing to build. Serve the folder (`python3 -m http.server`) and open it.

- `npm test`: run the tests (needs Node 18 or newer)
- `npm run format`: tidy the code

When you change any file the page loads, bump the cache name in `sw.js`.

Updates show up the next time the app is opened online.
