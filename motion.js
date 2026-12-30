'use strict';
// how things move. Every moving level gets its own entry, so no two move alike.

const loop = (type, values, sec, more = '') =>
  `<animateTransform attributeName="transform" type="${type}" values="${values}" dur="${sec}s" repeatCount="indefinite" ${more}/>`;
const group = (v, motion) => `<g>${v}${motion}</g>`;
const fade = (values, sec, more = '') =>
  `<animate attributeName="opacity" values="${values}" dur="${sec}s" repeatCount="indefinite" ${more}/>`;

const times = (t) => `keyTimes="${t}"`;
const STEPPED = 'calcMode="discrete"';
// starts picture j of n part way through its cycle, so they move one after another
const after = (j, n, sec) => `begin="-${((j / n) * sec).toFixed(2)}s"`;
// scale or skew around the middle of the tile instead of its corner
const mid = (v, motion) =>
  `<g transform="translate(50 50)">${group(`<g transform="translate(-50 -50)">${v}</g>`, motion)}</g>`;
// turn the whole ring around the middle of the tile
const turning = (v, angles, sec, more) =>
  group(v, loop('rotate', angles.map((a) => `${a} 50 50`).join(';'), sec, more));
const steps = (count, dir = 1) => [...Array(count).keys()].map((i) => (i * 360 * dir) / count);
// slides a tile-sized pattern across forever; the second copy hides the seam
const stream = (v, x, y, sec) =>
  group(
    v + `<g transform="translate(${x} ${y})">${v}</g>`,
    loop('translate', `${-x} ${-y};0 0`, sec),
  );

// prettier-ignore
const FLAKES = [[12, 8], [38, 46], [66, 18], [88, 62], [24, 78], [74, 90]]
  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#ffffffd0"/>`)
  .join('');
// prettier-ignore
const DUST = [[6, 14], [52, 30], [20, 52], [70, 64], [34, 82], [80, 94]]
  .map(([x, y]) => `<path d="M${x} ${y}h13" stroke="#ffd0a890" stroke-width="2.4" stroke-linecap="round"/>`)
  .join('');

// `each` moves every picture on its own spot (up is away from the middle of the tile),
// `all` moves the whole ring at once. j is the picture's place in the ring of n.
// prettier-ignore
const MOTIONS = {
  // ----- space (level 2 has its own orbiting moons) -----
  4: { all: (v) => turning(v, [0, 360], 14) }, // the night sky turns
  6: { each: (v) => group(v, loop('rotate', '0;360', 4)) }, // satellites spin in place
  8: { each: (v) => group(v, loop('translate', '0 3;0 -7;0 3', 3)) }, // drift out and back
  10: { each: (v) => group(v, loop('translate', '4 0;0 4;-4 0;0 -4;4 0', 2.4)) }, // little orbits

  // ----- monsters -----
  12: { each: (v) => group(v, loop('rotate', '0;-22;22;-12;0;0;0', 1.6)) }, // jiggle
  14: { each: (v, j, n) => group(v, loop('scale', '1 1;1 1;1 .1;1 1;1 1', 3, `${times('0;.42;.5;.58;1')} ${after(j, n, 3)}`)) }, // blink in turn
  16: { each: (v, j, n) => group(v, loop('translate', '0 0;0 -10;0 0;0 0', 2.4, `${times('0;.12;.24;1')} ${after(j, n, 2.4)}`)) }, // hop in turn
  18: { each: (v) => group(v, loop('scale', '1 1;1.3 .7;.75 1.25;1 1;1 1', 1.8)) }, // squash and stretch
  20: { each: (v, j) => group(v, loop('translate', j % 2 ? '0 -7;0 4;0 -7' : '0 4;0 -7;0 4', 1.1)) }, // chomp

  // ----- ice -----
  22: { all: (v) => group(v, loop('translate', '-2 0;2 0;-2 0', 4)) + stream(FLAKES, 0, 100, 5) }, // snowfall
  24: { each: (v) => group(v, loop('rotate', '-40 0 -12;40 0 -12;-40 0 -12', 2.6)) }, // icicle pendulums
  26: { each: (v) => group(v, loop('translate', '0 0;2.2 0;-2.2 0;2.2 0;-2.2 0;0 0;0 0;0 0', 1.4)) }, // shiver
  28: { each: (v, j, n) => group(v, loop('scale', '1 1;.05 1;1 1;1 1', 2.8, `${times('0;.16;.32;1')} ${after(j, n, 2.8)}`)) }, // glint in turn
  30: { all: (v) => group(v, loop('translate', '-8 0;8 0;-8 0', 3.6)) }, // skating side to side

  // ----- night city -----
  32: { all: (v) => group(v, fade('1;1;.3;1;.5;1;1;1;.35;1;1', 2.6)) }, // neon flicker
  34: { each: (v, j, n) => group(v, fade('1;.3;.3;1', 2.4, `${times('0;.25;.75;1')} ${after(j, n, 2.4)}`)) }, // lights chase round
  36: { all: (v) => turning(v, steps(4), 4, STEPPED) }, // traffic lights: quarter turns
  38: { each: (v) => group(v, loop('translate', '0 0;5 -4;0 0;-5 4;0 0;5 4;0 0;-5 -4;0 0', 3.2)) }, // figure eights
  40: { all: (v) => mid(v, loop('scale', '1;1.18;1;1.12;1;1', 1.5, times('0;.1;.22;.32;.45;1'))) }, // bass thump

  // ----- mars -----
  42: { all: (v) => group(v, loop('translate', '0 0;1.5 -1;0 0;-1.5 1;0 0', 1)) + stream(DUST, 100, 0, 2.8) }, // dust storm
  44: { all: (v) => group(v, loop('translate', '0 0;-4 2;4 -2;-3 -3;3 3;0 0;0 0;0 0;0 0', 2.2)) }, // quake
  46: { all: (v) => turning(v, [-35, 35, -35], 3) }, // radar sweep
  48: { each: (v, j, n) => group(group(v, loop('rotate', '0;360;360', 2.4, `${times('0;.5;1')} ${after(j, n, 2.4)}`)), loop('translate', '0 0;0 -8;0 0;0 0', 2.4, `${times('0;.25;.5;1')} ${after(j, n, 2.4)}`)) }, // rovers tumble
  50: { all: (v) => group(v, loop('translate', '-6 -6;6 6;-6 -6', 4)) }, // sliding dunes

  // ----- fiery hell -----
  52: { all: (v) => mid(v, loop('scale', '1;1.14;.95;1.09;1', 1.1)) }, // the whole fire pulses
  54: { each: (v, j, n) => group(v, loop('scale', '1;1.45;.8;1', 1.5, after(j, n, 1.5))) }, // flames leap in turn
  56: { each: (v, j, n) => group(group(v, fade('0;1;1;0', 2, after(j, n, 2))), loop('translate', '0 7;0 -9', 2, after(j, n, 2))) }, // embers rise
  58: { all: (v) => turning(v, [0, 720, 720], 3.6, `${times('0;.45;1')} calcMode="spline" keySplines=".4 0 .2 1;0 0 1 1"`) }, // spin out and stop
  60: { all: (v) => mid(v, loop('skewX', '-18;18;-18', 1.8)) }, // heat shimmer

  // ----- alien jungle -----
  62: { each: (v) => group(v, loop('rotate', '-28 0 14;28 0 14;-28 0 14', 3.4)) }, // vines sway
  64: { each: (v) => group(v, loop('rotate', '0;30;0;-30', 2, STEPPED)) }, // nodding pods
  66: { each: (v, j, n) => group(v, loop('translate', '-7 0;7 0;-7 0', 2, after(j, n, 2))) }, // snake wiggle
  68: { each: (v, j, n) => group(v, loop('scale', '.45;1.3;1.15;.45', 3.2, `${times('0;.4;.75;1')} ${after(j, n, 3.2)}`)) }, // blooming
  70: { all: (v) => mid(v, loop('scale', '1.15 .85;.85 1.15;1.15 .85', 2.2)) }, // breathing jelly

  // ----- robot factory -----
  72: { all: (v) => turning(v, steps(12), 6, STEPPED) }, // gear ticks
  74: { each: (v, j) => group(v, loop('rotate', steps(8, j % 2 ? -1 : 1).join(';'), 2.4, STEPPED)) }, // cogs, opposite ways
  76: { each: (v, j) => group(v, loop('translate', j % 2 ? '0 -7;0 2' : '0 2;0 -7', 1, STEPPED)) }, // pistons
  78: { all: (v) => mid(v, loop('scale', '1 1;1 -1;1 1;1 1', 3, times('0;.25;.5;1'))) }, // press flips the plate
  80: { all: (v) => group(v, loop('translate', '0 0;7 0;-5 2;0 0;0 0;-7 -2;0 0;0 0', 1.6, STEPPED)) }, // glitch

  // ----- sky kingdom -----
  82: { all: (v) => group(v, loop('translate', '0 0;0 -8;0 0;0 8;0 0', 4)) }, // floating islands
  84: { each: (v, j, n) => group(v, loop('translate', '0 0;3 -6;0 -9;-3 -4;0 0', 4, after(j, n, 4))) }, // balloons
  86: { each: (v) => group(v, loop('rotate', '0 9 0;360 9 0', 3)) }, // windmills
  88: { each: (v, j, n) => group(v, loop('translate', '0 3;0 -8;0 3', 1.8, after(j, n, 1.8))) }, // breeze ripple
  90: { each: (v, j, n) => group(v, loop('rotate', '0;360;360', 3.6, `${times('0;.22;1')} ${after(j, n, 3.6)}`)) }, // twirl in turn

  // ----- black hole -----
  92: { all: (v) => turning(mid(v, loop('scale', '1;.82;1', 3.5)), [360, 0], 7) }, // swallowed
  94: { each: (v, j, n) => group(group(v, loop('rotate', '360;0', 2)), loop('translate', '0 4;0 -8;0 4', 3, after(j, n, 3))) }, // spiral arms
  96: { each: (v, j, n) => group(v, loop('skewY', '-35;35;-35', 1.6, after(j, n, 1.6))) }, // space bends
  98: { each: (v) => group(group(group(v, fade('1;1;.25;1', 2.2)), loop('scale', '1.25;.6;1.25', 2.2)), loop('translate', '0 -6;0 6;0 -6', 2.2)) }, // falling in
  100: { all: (v) => turning(v, [0, 360], 5), each: (v) => group(v, loop('scale', '1 1;-1 1;1 1', 1.3)) }, // vortex
};
