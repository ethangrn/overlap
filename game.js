'use strict';
// The page: drawing, taps, sounds, the map, skips and saving. Rules live in engine.js.

const KEY = 'overlap-v1';
const IDLE = 120000; // play time stops counting after this long without a tap (ms)
const PARTS = ['background', 'border', 'pattern', 'center']; // for screen readers
// page color per level
const PAGES = [
  '#101217',
  '#17101a',
  '#10180f',
  '#0b1519',
  '#181309',
  '#1a1012',
  '#0e1320',
  '#130f1d',
  '#0d1618',
  '#0b0b0f',
];

const $ = (id) => document.getElementById(id);
const board = $('board');
const main = document.querySelector('main');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

const POP = new Audio('pop.mp3');
const WRONG = new Audio('wrong.mp3');
POP.preload = WRONG.preload = 'auto';

let s; // saved state
let set; // picture set for the current level
let busy = false; // true while a cleared level animates out
let lastTap = 0;
let restartArmed = 0;
let skipArmed = 0;

const say = (text) => {
  $('msg').textContent = text;
};

function sound(audio) {
  audio.currentTime = 0;
  const playing = audio.play();
  if (playing) playing.catch(() => {}); // the browser may refuse; the game goes on
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    // storage full or blocked: keep playing without saving
  }
}

function load() {
  try {
    return restore(JSON.parse(localStorage.getItem(KEY)));
  } catch {
    return restore(null);
  }
}

// ---------- drawing ----------

// size the board and tint the page for the current level
function layout() {
  const g = cfg(s.level);
  const css = document.documentElement.style;
  set = levelSet(s.level);
  // designs keep their own colors for the first 100 levels, then shift
  const hue = (Math.floor((s.level - 1) / 100) * 47) % 360;
  css.setProperty('--shift', hue ? `hue-rotate(${hue}deg)` : 'none');
  css.setProperty('--bg', PAGES[(s.level - 1) % PAGES.length]);
  css.setProperty('--c', g.c);
  css.setProperty('--r', g.c / g.r);
  const { form, dance } = boardStyle(s.level);
  Object.assign(board.dataset, { shape: tileShape(s.level), form, dance });
  board.replaceChildren(
    ...range(g.n).map((i) => {
      const b = document.createElement('button');
      b.onclick = () => tap(i);
      return b;
    }),
  );
}

// start every picture on the same clock, so matching tiles move together
function sync(el) {
  if (still) el.pauseAnimations();
  else el.setCurrentTime(performance.now() / 1000);
}

const svg = (x, c = '') => `<svg class="${c}" viewBox="0 0 100 100" aria-hidden="true">${x}</svg>`;

function describe(tile) {
  if (empty(tile)) return 'cleared';
  return tile
    .map((v, l) => (v < 0 ? '' : `style ${v + 1} ${PARTS[l]}`))
    .filter(Boolean)
    .join(', ');
}

function draw() {
  s.tiles.forEach((t, i) => {
    const b = board.children[i];
    const k = t.join();
    if (b.dataset.k !== k) {
      b.dataset.k = k;
      b.innerHTML = svg(t.map((v, l) => (v < 0 ? '' : set[l][v])).join(''));
      sync(b.firstChild);
    }
    b.classList.add('tile');
    b.classList.toggle('empty', empty(t));
    b.classList.toggle('sel', s.sel === i);
    b.setAttribute('aria-label', `Tile ${i + 1}: ${describe(t)}`);
    b.setAttribute('aria-pressed', s.sel === i);
    b.setAttribute('aria-disabled', empty(t));
  });
  for (const k of ['level', 'combo', 'best']) $(k).textContent = s[k];
}

// ---------- animation ----------

const anim = (el, frames, options) => (still ? null : el.animate(frames, options));

const wait = (i) => {
  const c = cfg(s.level).c;
  return ((i % c) + ((i / c) | 0)) * 35;
};

// matched pieces pop, then spin and shrink away
function burst(i, pieces) {
  const b = board.children[i];
  b.insertAdjacentHTML('beforeend', svg(pieces, 'ghost'));
  const ghost = b.lastElementChild;
  sync(ghost);
  const a = anim(
    ghost,
    [
      { transform: 'none', opacity: 1 },
      { transform: 'scale(1.15)', opacity: 1, offset: 0.25 },
      { transform: 'scale(.1) rotate(120deg)', opacity: 0 },
    ],
    { duration: 450, easing: 'ease-in', fill: 'forwards' },
  );
  if (a) a.onfinish = () => ghost.remove();
  else ghost.remove();
}

function dealIn() {
  [...board.children].forEach((b, i) =>
    anim(
      b,
      [
        { transform: 'scale(.4) rotate(-20deg)', opacity: 0 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: 320, delay: wait(i), easing: 'cubic-bezier(.2,1.5,.4,1)', fill: 'backwards' },
    ),
  );
}

function wave() {
  [...board.children].forEach((b, i) =>
    anim(
      b,
      [
        { backgroundColor: 'transparent' },
        { backgroundColor: '#00d684', transform: 'scale(1.1)' },
        { backgroundColor: 'transparent' },
      ],
      { duration: 420, delay: 300 + wait(i) },
    ),
  );
}

function shake(b) {
  const frames = [0, -6, 6, -4, 4, 0].map((x) => ({
    transform: `translateX(${x}px) scale(1.08)`,
  }));
  anim(b, frames, { duration: 320 });
}

// ---------- playing ----------

function tap(i) {
  if (busy || empty(s.tiles[i]) || s.sel === i) return;
  // playing on cancels a half-pressed Skip or Restart
  disarmRestart();
  disarmSkip();

  let gone = '';
  let from = null;
  let miss = false;
  if (s.sel === null) {
    s.sel = i;
    say('Now tap a tile that shares a picture with it.');
  } else {
    const a = s.tiles[s.sel];
    const b = s.tiles[i];
    const before = a.slice();
    const shared = match(a, b);
    if (shared.length) {
      gone = shared.map((l) => set[l][before[l]]).join('');
      from = s.sel;
      if (empty(a) || empty(b)) sound(POP);
      s.combo++;
      s.best = Math.max(s.best, s.combo);
      s.sel = empty(b) ? null : i;
      say(
        s.sel === null
          ? 'Tile cleared. Pick any tile and keep your combo.'
          : 'Match. Keep going from this tile.',
      );
    } else {
      miss = true;
      sound(WRONG);
      s.combo = 0;
      s.sel = i;
      say('No match, combo reset.');
    }
  }

  const cleared = s.tiles.every(empty);
  if (cleared) {
    busy = true;
    say(`Level ${s.level} cleared!`);
    setTimeout(() => {
      busy = false;
      startLevel(s.level + 1);
      say(s.level === 2 ? 'Level 2: centers join in.' : `Level ${s.level}. Go!`);
      openMap();
    }, 1200);
  }
  save();
  draw();
  if (gone) {
    burst(from, gone);
    burst(i, gone);
  }
  if (miss) shake(board.children[i]);
  if (cleared) wave();
}

function startLevel(level) {
  s.level = level;
  s.tiles = deal(level);
  s.sel = null;
  save();
  layout();
  draw();
  dealIn();
}

// ---------- restart (two taps, so a stray one doesn't wipe the board) ----------

function disarmRestart() {
  clearTimeout(restartArmed);
  restartArmed = 0;
  $('new').textContent = 'Restart';
  $('new').classList.remove('confirm');
}

$('new').onclick = () => {
  if (busy) return;
  if (!restartArmed) {
    $('new').textContent = 'Tap again';
    $('new').classList.add('confirm');
    restartArmed = setTimeout(disarmRestart, 2500);
    return;
  }
  disarmRestart();
  s.tiles = deal(s.level);
  s.sel = null;
  s.combo = 0;
  save();
  draw();
  dealIn();
  say('Level restarted.');
};

// ---------- skips: one for every 5:30 of play; they stack up and are saved ----------

function drawSkip() {
  const left = SKIP_EVERY - s.play;
  const time = `${(left / 60) | 0}:${String(left % 60).padStart(2, '0')}`;
  const b = $('skip');
  b.textContent = skipArmed ? 'Tap again' : s.skips ? `⏭ Skip ×${s.skips} · ${time}` : `⏭ ${time}`;
  b.setAttribute('aria-label', s.skips ? `Skip level, ${s.skips} saved` : `Next skip in ${time}`);
  b.classList.toggle('confirm', !!skipArmed);
  b.setAttribute('aria-disabled', !s.skips);
}

function disarmSkip() {
  clearTimeout(skipArmed);
  skipArmed = 0;
  drawSkip();
}

$('skip').onclick = () => {
  if (busy) return;
  if (!s.skips) {
    say('No skips yet. Keep playing to earn one.');
    return;
  }
  if (!skipArmed) {
    skipArmed = setTimeout(disarmSkip, 2500);
    drawSkip();
    return;
  }
  s.skips--;
  s.combo = 0;
  disarmRestart();
  disarmSkip();
  startLevel(s.level + 1);
  say(`Skipped to level ${s.level}.`);
  openMap();
};

// Time only counts while the board is on screen and you've tapped recently.
function tick() {
  if (document.hidden || busy || !$('map').hidden || Date.now() - lastTap > IDLE) return;
  if (++s.play >= SKIP_EVERY) {
    s.play = 0;
    s.skips++;
    say('You earned a skip!');
  }
  save();
  drawSkip();
}

// ---------- map ----------

function openMap() {
  $('mapscroll').innerHTML = mapSvg(s.level);
  if (still) $('mapscroll').firstChild.pauseAnimations();
  $('play').textContent = `Play level ${s.level}`;
  $('map').hidden = false;
  main.inert = true; // keyboard and screen readers stay on the map
  document.querySelector('#map .now').scrollIntoView({ block: 'center' });
  $('play').focus({ preventScroll: true });
}

function closeMap() {
  $('map').hidden = true;
  $('mapscroll').textContent = ''; // no animating while it's out of sight
  main.inert = false;
  dealIn();
}

$('mapbtn').onclick = () => {
  if (!busy) openMap();
};
$('play').onclick = closeMap;
$('mapscroll').onclick = (e) => {
  if (e.target.closest('.node.now')) closeMap();
};

// ---------- start ----------

addEventListener('pointerdown', () => {
  lastTap = Date.now();
});
addEventListener('keydown', (e) => {
  lastTap = Date.now();
  if (e.key === 'Escape' && !$('map').hidden) closeMap();
});

s = load();
layout();
draw();
drawSkip();
dealIn();
say('Tap a tile, then one that shares any part of its design.');
setInterval(tick, 1000);

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
