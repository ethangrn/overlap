'use strict';
// Game rules. Nothing here touches the page, so it can be tested on its own.

const range = (n) => [...Array(n).keys()];

const LAYERS = 4; // background, border, pattern, center
const VARIANTS = 6; // pictures a level can choose from, per layer
const SKIP_EVERY = 330; // seconds of play that earn one level skip

// columns, rows, layers, pictures per layer. The last entry repeats forever.
const LEVELS = [
  [5, 6, 3, 4],
  [5, 6, 4, 4],
  [5, 6, 4, 5],
  [5, 6, 4, 6],
  [5, 6, 4, 6],
  [6, 6, 4, 6],
  [6, 6, 4, 6],
  [6, 6, 4, 6],
  [6, 6, 4, 6],
  [6, 7, 4, 6],
];

function cfg(level) {
  const [c, r, layers, pics] = LEVELS[Math.min(level, LEVELS.length) - 1];
  return { c, r, layers, pics, n: c * r };
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// A tile is one picture number per layer, or -1 once that layer is cleared.
const empty = (tile) => tile.every((v) => v < 0);

// Every picture is dealt an even number of times, so a board can always be cleared.
function deal(level) {
  const g = cfg(level);
  const layers = range(LAYERS).map((l) => {
    if (l >= g.layers) return Array(g.n).fill(-1);
    const use = shuffle(range(VARIANTS)).slice(0, g.pics);
    return shuffle(range(g.n / 2).flatMap((i) => [use[i % use.length], use[i % use.length]]));
  });
  const tiles = range(g.n).map((i) => layers.map((l) => l[i]));

  // No two tiles may be exact twins. Swapping pictures between tiles keeps every count even.
  const twins = () => tiles.filter((t, i) => tiles.findIndex((u) => u.join() === t.join()) !== i);
  const swap = (a, b, l) => {
    [a[l], b[l]] = [b[l], a[l]];
  };
  for (let tries = 0, d = twins(); d.length && tries < 20000; tries++) {
    const a = d[(Math.random() * d.length) | 0];
    const b = tiles[(Math.random() * g.n) | 0];
    const l = (Math.random() * g.layers) | 0;
    swap(a, b, l);
    const after = twins();
    if (after.length > d.length) swap(a, b, l);
    else d = after;
  }
  return tiles;
}

// Clears every layer two tiles share and returns which layers those were.
function match(a, b) {
  const shared = range(LAYERS).filter((l) => a[l] >= 0 && a[l] === b[l]);
  shared.forEach((l) => {
    a[l] = b[l] = -1;
  });
  return shared;
}

// Turns whatever was saved (possibly nothing, old or damaged) into a playable state.
function restore(saved) {
  const d = saved && typeof saved === 'object' ? saved : {};
  const num = (v, min) => (Number.isInteger(v) && v >= min ? v : min);
  const s = {
    level: num(d.level, 1),
    combo: num(d.combo, 0),
    best: num(d.best, 0),
    skips: num(d.skips, 0),
    play: Math.min(num(d.play, 0), SKIP_EVERY - 1),
    sel: null,
  };
  const isTile = (t) =>
    Array.isArray(t) &&
    t.length === LAYERS &&
    t.every((v) => Number.isInteger(v) && v >= -1 && v < VARIANTS);
  const usable =
    d.level === s.level &&
    Array.isArray(d.tiles) &&
    d.tiles.length === cfg(s.level).n &&
    d.tiles.every(isTile);

  if (usable) {
    if (!d.tiles.every(empty)) {
      const sel = Number.isInteger(d.sel) && d.tiles[d.sel] && !empty(d.tiles[d.sel]);
      return { ...s, tiles: d.tiles, sel: sel ? d.sel : null };
    }
    s.level++; // closed during the "level cleared" animation
  }
  return { ...s, tiles: deal(s.level) };
}

if (typeof module !== 'undefined') {
  module.exports = { LAYERS, VARIANTS, SKIP_EVERY, LEVELS, cfg, deal, empty, match, restore };
}
