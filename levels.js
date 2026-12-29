'use strict';
// all 100 levels. Each world has 6 little pictures of its own; every level arranges them differently.
const PA = (d, f) => `<path d="${d}" fill="${f}"/>`;
const S = (d, c, w = 2.5) => line(d, c, w);
const O = (x, y, r, f) => circ(x, y, r, f);
const R = (x, y, w, h, f, r) => rect(x, y, w, h, f, r);
const D = '#0b0b12';
const spark = (n, a, b, c) =>
  poly(
    range(n * 2)
      .map((i) => {
        const d = i % 2 ? b : a,
          t = (i * Math.PI) / n;
        return `${(d * Math.sin(t)).toFixed(1)},${(-d * Math.cos(t)).toFixed(1)}`;
      })
      .join(' '),
    c,
  );
// pictures are drawn around 0,0 in a 20x20 box
const PICS = [
  [
    // space: rocket, saucer, planet, star, moon, comet
    (c) =>
      PA('M0 -11C7 -5 6 3 4 7H-4C-6 3 -7 -5 0 -11Z', c) +
      PA('M-4 2L-9 10L-4 7ZM4 2L9 10L4 7Z', c) +
      O(0, -3, 2.3, D),
    (c) =>
      O(0, -3, 5, c) +
      PA('M-11 2Q0 -6 11 2Q0 10 -11 2Z', c) +
      O(-5, 2, 1.4, D) +
      O(0, 3, 1.4, D) +
      O(5, 2, 1.4, D),
    (c) => O(0, 0, 6.5, c) + S('M-11 4Q-6 8 11 -4', c),
    (c) => spark(5, 11, 4.5, c),
    (c) => PA('M3 -10A10 10 0 1 0 3 10A13 13 0 0 1 3 -10Z', c),
    (c) => O(4, 4, 5, c) + S('M1 0L-10 -9M-1 4L-11 0M4 0L-3 -11', c, 2),
  ],
  [
    // monsters: cyclops, horned, fangs, ghost, claw, eyeball
    (c) => O(0, 0, 10, c) + O(0, -1, 5, '#fff') + O(0, -1, 2.4, D),
    (c) => PA('M-9 -11L-3 -5H3L9 -11L9 2Q9 10 0 10T-9 2Z', c) + O(-3.5, 0, 2, D) + O(3.5, 0, 2, D),
    (c) =>
      PA('M-11 -5Q0 -10 11 -5Q9 10 0 10T-11 -5Z', c) +
      PA('M-7 -4L-4 3L-2 -5ZM2 -5L4 3L7 -4Z', '#fff'),
    (c) =>
      PA('M-8 10V-2C-8 -13 8 -13 8 -2V10L4 6L0 10L-4 6Z', c) + O(-3, -3, 2, D) + O(3, -3, 2, D),
    (c) => S('M-7 9Q-11 -2 -6 -10M0 10Q-2 -2 1 -11M7 9Q8 0 10 -8', c, 3.5),
    (c) => PA('M-11 0Q0 -12 11 0Q0 12 -11 0Z', c) + O(0, 0, 4.5, D) + O(-1.5, -1.5, 1.5, '#fff'),
  ],
  [
    // ice: flake, shard, snowman, icicles, penguin, peak
    (c) =>
      S('M0 -11V11M-9.5 -5.5L9.5 5.5M9.5 -5.5L-9.5 5.5M-3 -10L0 -7L3 -10M-3 10L0 7L3 10', c, 2),
    (c) => PA('M0 -11L7 -2L0 11L-7 -2Z', c) + S('M0 -11V11', D, 1),
    (c) =>
      O(0, 4, 7, c) +
      O(0, -6, 4.8, c) +
      O(-1.6, -7, 1, D) +
      O(1.6, -7, 1, D) +
      O(0, 2, 1.2, D) +
      O(0, 6, 1.2, D),
    (c) => PA('M-11 -9H11L7 2L4 -5L1 11L-3 -4L-6 5Z', c),
    (c) =>
      PA('M0 -11C8 -11 8 0 9 8H-9C-8 0 -8 -11 0 -11Z', c) +
      O(0, 3, 4.5, '#fff') +
      PA('M-3 -5H3L0 -1Z', '#ff9a1f'),
    (c) => PA('M-12 9L-3 -9L1 -2L4 -6L12 9Z', c) + PA('M-3 -9L0 -3L-3 -1L-6 -3Z', '#fff'),
  ],
  [
    // night city: tower, car, lamp, signal, bolt, cocktail
    (c) =>
      R(-6, -11, 12, 22, c) + [-7, -1, 5].map((y) => R(-3, y, 2, 3, D) + R(2, y, 2, 3, D)).join(''),
    (c) =>
      PA('M-11 4Q-10 -1 -5 -1Q-1 -8 5 -5L8 -1Q12 0 11 4Z', c) + O(-5, 5, 2.8, c) + O(6, 5, 2.8, c),
    (c) => S('M-4 11V-6Q-4 -10 1 -10H6', c, 3) + O(6, -6, 4, c),
    (c) => R(-5, -11, 10, 22, c, 3) + O(0, -6, 2.4, D) + O(0, 0, 2.4, D) + O(0, 6, 2.4, D),
    (c) => PA('M3 -11L-7 2H0L-3 11L8 -3H1Z', c),
    (c) => PA('M-10 -9H10L0 2Z', c) + S('M0 0V9M-5 10H5', c, 2.5),
  ],
  [
    // mars: rover, dome, mesa, rock, flag, alien
    (c) =>
      R(-9, -3, 18, 7, c, 2) +
      S('M3 -3V-10', c, 2) +
      R(0, -11, 7, 4, c) +
      O(-6, 7, 3, c) +
      O(0, 7, 3, c) +
      O(6, 7, 3, c),
    (c) => PA('M-10 7C-10 -12 10 -12 10 7Z', c) + R(-12, 7, 24, 3, c) + R(-2.5, 1, 5, 6, D),
    (c) => PA('M-12 10L-6 -5L-3 -7L4 -7L7 -2L10 -1L12 10Z', c) + S('M-9 3H10', D, 1.5),
    (c) => PA('M-10 4L-6 -7L3 -9L11 -1L7 8L-3 9Z', c) + O(-2, -1, 2.4, D) + O(4, 3, 1.6, D),
    (c) => S('M-6 11V-10', c, 2.5) + PA('M-5 -11L10 -6L-5 -1Z', c),
    (c) =>
      PA('M0 -10C13 -10 9 4 0 11C-9 4 -13 -10 0 -10Z', c) +
      PA('M-7 -3Q-2 -3 -2 3Q-7 2 -7 -3ZM7 -3Q2 -3 2 3Q7 2 7 -3Z', D),
  ],
  [
    // fiery: flame, skull, fork, horns, drop, bat
    (c) => PA('M0 11C-11 7 -8 -2 -3 -5C-3 0 0 0 -1 -11C8 -5 5 0 8 -3C11 4 8 10 0 11Z', c),
    (c) =>
      PA('M-9 1C-11 -13 11 -13 9 1L5 3V10H-5V3Z', c) +
      O(-3.5, -2, 2.5, D) +
      O(3.5, -2, 2.5, D) +
      S('M-1.5 7V10M1.5 7V10', D, 1),
    (c) => S('M0 11V-10M-7 -10V-4Q-7 0 0 0T7 -4V-10', c, 2.8),
    (c) => PA('M-10 -10Q-12 6 0 8Q12 6 10 -10Q8 0 0 1Q-8 0 -10 -10Z', c),
    (c) => PA('M0 -11C3 -4 8 0 8 4A8 8 0 0 1 -8 4C-8 0 -3 -4 0 -11Z', c) + O(-3, 4, 2, '#fff'),
    (c) =>
      PA(
        'M0 -4L3 -8L4 -3Q9 -8 12 -2Q9 -2 8 3Q5 0 3 5L0 2L-3 5Q-5 0 -8 3Q-9 -2 -12 -2Q-9 -8 -4 -3L-3 -8Z',
        c,
      ),
  ],
  [
    // jungle: leaf, mushroom, bloom, beetle, vine, pod
    (c) => PA('M0 -11C11 -5 9 6 0 11C-9 6 -11 -5 0 -11Z', c) + S('M0 -8V11', D, 1.2),
    (c) =>
      PA('M-11 1C-10 -13 10 -13 11 1Z', c) +
      R(-3, 1, 6, 10, c, 2) +
      O(-4, -4, 1.8, D) +
      O(4, -3, 1.8, D),
    (c) =>
      range(5)
        .map((i) => `<g transform="rotate(${i * 72})">${O(0, -6.5, 4.5, c)}</g>`)
        .join('') + O(0, 0, 3, D),
    (c) =>
      O(0, 2, 8, c) +
      O(0, -7, 3.5, c) +
      S('M0 -5V10', D, 1.3) +
      S('M-7 -3L-11 -6M7 -3L11 -6M-7 6L-11 9M7 6L11 9', c, 1.8),
    (c) => S('M-2 11C-10 4 9 0 4 -6C1 -10 -5 -8 -3 -4C-1 -2 2 -4 1 -5', c, 3),
    (c) =>
      O(-4, 3, 5.5, c) +
      O(4, 3, 5.5, c) +
      O(0, -5, 5.5, c) +
      O(-4, 3, 1.8, D) +
      O(4, 3, 1.8, D) +
      O(0, -5, 1.8, D),
  ],
  [
    // robots: gear, bot, nut, battery, chip, wrench
    (c) =>
      range(8)
        .map((i) => `<g transform="rotate(${i * 45})">${R(-2, -11, 4, 5, c)}</g>`)
        .join('') +
      O(0, 0, 7.5, c) +
      O(0, 0, 3, D),
    (c) =>
      R(-9, -6, 18, 15, c, 4) +
      S('M0 -6V-10', c, 2) +
      O(0, -10.5, 2, c) +
      O(-4, 0, 2.3, D) +
      O(4, 0, 2.3, D) +
      S('M-4 5H4', D, 1.8),
    (c) => spark(3, 11, 11, c) + O(0, 0, 4.5, D),
    (c) => R(-6, -8, 12, 19, c, 2) + R(-3, -11, 6, 3, c) + S('M-3 -1H3M0 -4V2M-3 6H3', D, 1.8),
    (c) =>
      R(-7, -7, 14, 14, c, 2) +
      S('M-11 -4H-7M-11 4H-7M7 -4H11M7 4H11M-4 -11V-7M4 -11V-7M-4 7V11M4 7V11', c, 2) +
      R(-3, -3, 6, 6, D),
    (c) => PA('M-3 -11A7 7 0 0 0 -3 1V11H3V1A7 7 0 0 0 3 -11V-5H-3Z', c),
  ],
  [
    // sky: cloud, sun, bolt, feather, crown, balloon
    (c) => O(-5, 2, 5.5, c) + O(2, -2, 7, c) + O(7, 3, 4.5, c) + R(-5, 2, 12, 5.5, c),
    (c) =>
      O(0, 0, 5.5, c) +
      range(8)
        .map((i) => `<g transform="rotate(${i * 45})">${S('M0 -8V-11', c, 2.2)}</g>`)
        .join(''),
    (c) => PA('M2 -11L-7 1H-1L-4 11L8 -2H1L6 -11Z', c),
    (c) => PA('M8 -11C-4 -10 -9 0 -6 7C4 6 10 -2 8 -11Z', c) + S('M-9 11L5 -7', D, 1.3),
    (c) => PA('M-11 8L-11 -7L-5 -1L0 -10L5 -1L11 -7V8Z', c) + O(0, 3, 2, D),
    (c) =>
      PA('M0 -11C11 -11 9 3 0 6C-9 3 -11 -11 0 -11Z', c) +
      S('M-3 4L-2 8M3 4L2 8', c, 1.2) +
      R(-3, 7, 6, 4, c),
  ],
  [
    // black hole: swirl, nova, asteroid, portal, meteor, hourglass
    (c) => S('M0 0C4 -2 5 4 0 5C-7 6 -8 -5 0 -7C10 -9 13 7 2 10', c, 2.8),
    (c) => spark(8, 11, 3.5, c),
    (c) => PA('M-9 -4L-3 -10L7 -8L10 1L4 10L-7 7Z', c) + O(2, -2, 2.5, D) + O(-3, 3, 1.5, D),
    (c) =>
      `<ellipse rx="10" ry="6" fill="none" stroke="${c}" stroke-width="3" transform="rotate(-30)"/>` +
      O(0, 0, 2.5, c),
    (c) => PA('M10 -10L-7 -2A6 6 0 1 0 2 7Z', c) + O(-3, 3, 2, D),
    (c) => PA('M-8 -11H8L2 0L8 11H-8L-2 0Z', c),
  ],
];
// per world: three picture colors and six tile backgrounds [base, accent]
const hues = (s) => s.split(' ').map((x) => '#' + x);
const KITS = [
  [
    '7fd4ff ffd36b ff7ab6',
    '0a0f30 2c3f8f 1c0a35 562c94 04222c 12667c 2a0b20 862a62 0b2416 226b44 17171f 484860',
  ],
  [
    '9dff57 ff8a3d e27bff',
    '22103a 6433a0 0f2e18 2b8444 36101e 98304e 0c2436 2a6c9c 362608 987020 1d1d1d 585858',
  ],
  [
    'eefcff 7ee8ff b9a8ff',
    '0d3050 2a6a9c 123d5c 3b86b0 1a2a5c 3e58a8 083a42 14808e 26265a 5656a8 24364a 54728e',
  ],
  [
    'ff4fd8 2bf0ff ffe566',
    '12082a 3a1a7a 080e2c 1c3c8c 240a30 74207c 062028 0e5c6c 26101c 7c2850 101018 3c3c5c',
  ],
  [
    'ffd0a8 7ee0c0 ffc53d',
    '4a1a0e a8431f 3c2410 8a5a24 511410 b03a28 2e1a26 6e3c5a 40280c 98641a 24140e 66382a',
  ],
  [
    'ffd23f ff6a2a fff0d8',
    '2b0505 8a1a0c 1c0808 5e1c1c 361002 a0400a 1a0410 5a1038 241004 6e300c 120c0c 443030',
  ],
  [
    '3dffb0 ff6fd8 ffe27a',
    '062a1c 14784a 1a2a06 4c7a14 06262c 126c74 24102e 68308a 0c200c 2a5c2a 2a1c08 74521a',
  ],
  [
    'ffd23f 6ee7ff e8eef7',
    '1c232e 49586e 2a1e12 6e5030 12262a 2e6670 26161a 6e3a46 1e1e32 4a4a82 20261c 52603e',
  ],
  [
    'ffffff ffe566 bff3ff',
    '2f6fb5 5d9fe0 4a5ab8 7c8ce0 1f7f9c 3fb0c8 8a5aa8 b584d0 b06a3a dc9660 3d6a7c 6a9cae',
  ],
  [
    'd9b8ff ff7ad9 9ee7ff',
    '05030c 2a1458 0c0616 401c70 02080e 0e3048 10040c 4a1038 060606 303040 0a0414 24246a',
  ],
];
// the little shape a level puts in its corners and around its edge
const BITS = [
  (c) => O(0, 0, 4.5, c),
  (c) => PA('M0 -6L5 0L0 6L-5 0Z', c),
  (c) => R(-4, -4, 8, 8, c, 1),
  (c) => PA('M0 -6L6 5H-6Z', c),
  (c) => S('M0 -6V6', c, 3.5),
  (c) => spark(4, 7, 2.5, c),
  (c) => ring(0, 0, 4, c, 2.5),
  (c) => S('M-5 3L0 -3L5 3', c, 3),
  (c) => S('M-4 -4L4 4M4 -4L-4 4', c, 2.8),
  (c) => PA('M-6 0A6 6 0 0 1 6 0Z', c),
];
const move = (x, y, v, k = 1, a = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${v}</g>`;
// ten ways to lay out the middle picture: [angles, size]
const SPOTS = [
  [[0, 120, 240], 1.15],
  [[0, 90, 180, 270], 1.05],
  [[45, 135, 225, 315], 1.15],
  [[0, 72, 144, 216, 288], 1.08],
  [[0, 60, 120, 180, 240, 300], 0.95],
  [[60, 180, 300], 1.25],
  [[0, 180], 1.45],
  [[90, 270], 1.45],
  [[36, 108, 180, 252, 324], 1.08],
  [[30, 90, 150, 210, 270, 330], 0.95],
];
// level 1 is the easy one to read: one big picture in a simple frame
const FRAME = '#ffffffb0';
const FIRST = [
  '1d3a8a 5b21a6 0f6b66 8f1d45 1f6b34 3f3f52'
    .split(' ')
    .map((c) => full('#' + c) + turn(4, O(10, 10, 2, FRAME))),
  [
    ring(50, 50, 39, FRAME, 4),
    ring(50, 50, 39, FRAME, 4, 'stroke-dasharray="14 6.4"'),
    `<rect x="12" y="12" width="76" height="76" rx="6" fill="none" stroke="${FRAME}" stroke-width="4"/>`,
    `<path d="M50 5L95 50L50 95L5 50Z" fill="none" stroke="${FRAME}" stroke-width="4"/>`,
    turn(4, O(50, 11, 7, FRAME)),
    turn(4, S('M10 28V10H28', FRAME, 5)),
  ],
  ['#7fd4ff', '#9dff57', '#ffd36b', '#ffe566', '#fff3c4', '#ff8ac4'].map((c, i) =>
    move(50, 50, PICS[0][i](c), 2.4),
  ),
  [0, 1, 2, 3, 4, 5].map((i) => O(50, 50, 8, '#000') + move(50, 50, BITS[i]('#fff'), 0.9)),
];
// hand-made levels keep their own sets
const HANDMADE = {
  1: FIRST,
  2: SPACE,
  4: STARS,
  11: MONSTERS,
  21: CRYSTALS,
  31: NEON,
  61: FLOWERS,
  71: GEARS,
  81: WEATHER,
};
const made = {};
function levelSet(level) {
  const n = ((level - 1) % 100) + 1;
  if (!made[n]) {
    const set = HANDMADE[n] || design(n);
    // every other level moves (level 2 already has its own orbits)
    made[n] = n % 2 === 0 && n !== 2 ? moving(set, n) : set;
  }
  return made[n];
}
// ---------- motion: each world moves its middle pictures in its own way ----------
const loop = (type, values, sec, more = '') =>
  `<animateTransform attributeName="transform" type="${type}" values="${values}" dur="${sec}s" repeatCount="indefinite" ${more}/>`;
const group = (v, motion) => `<g>${v}${motion}</g>`;
const fade = (values, sec) =>
  `<animate attributeName="opacity" values="${values}" dur="${sec}s" repeatCount="indefinite"/>`;
// grows and shrinks around the middle of the tile
const zoom = (v, values, sec, more) =>
  move(
    50,
    50,
    group(`<g transform="translate(-50 -50)">${v}</g>`, loop('scale', values, sec, more)),
  );
// slides a tile-sized pattern across forever; the second copy hides the seam
const stream = (v, x, y, sec) =>
  group(
    v + `<g transform="translate(${x} ${y})">${v}</g>`,
    loop('translate', `${-x} ${-y};0 0`, sec),
  );
const FLAKES = [
  [12, 8],
  [38, 46],
  [66, 18],
  [88, 62],
  [24, 78],
  [74, 90],
]
  .map(([x, y]) => O(x, y, 2.2, '#ffffffd0'))
  .join('');
const DUST = [
  [6, 14],
  [52, 30],
  [20, 52],
  [70, 64],
  [34, 82],
  [80, 94],
]
  .map(([x, y]) => S(`M${x} ${y}h13`, '#ffd0a890', 2.4))
  .join('');
const STEPS = range(12)
  .map((i) => `${i * 30} 50 50`)
  .join(';');
// one per world. `turn` is 1 or -1 and flips on every second moving level.
const MOTIONS = [
  // space: orbit
  (v, turn) => orbit(14, v, turn),
  // monsters: jiggle and blink
  (v) =>
    zoom(
      group(v, loop('rotate', '0 50 50;-12 50 50;12 50 50;-7 50 50;0 50 50;0 50 50;0 50 50', 2)),
      '1 1;1 1;1 .2;1 1;1 1',
      3.5,
      'keyTimes="0;0.46;0.5;0.54;1"',
    ),
  // ice: snow drifting down
  (v) => group(v, loop('translate', '-2 0;2 0;-2 0', 4)) + stream(FLAKES, 0, 100, 6),
  // night city: neon flicker
  (v) => group(v, fade('1;1;.3;1;.55;1;1;1;.4;1;1', 2.6)),
  // mars: dust blowing across
  (v, turn) =>
    group(v, loop('translate', '0 0;1.5 -1;0 0;-1.5 1;0 0', 1.2)) +
    stream(DUST, 100 * turn, 0, 3.5),
  // fiery hell: pulsing like a flame
  (v) => zoom(v, '1;1.14;.96;1.1;1', 1.4),
  // alien jungle: swaying
  (v) => group(v, loop('rotate', '-18 50 50;18 50 50;-18 50 50', 4.5)),
  // robot factory: ticking round like a gear
  (v, turn) =>
    group(
      v,
      loop(
        'rotate',
        turn > 0 ? STEPS : STEPS.split(';').reverse().join(';'),
        9,
        'calcMode="discrete"',
      ),
    ),
  // sky kingdom: floating up and down
  (v) => group(v, loop('translate', '0 0;0 -6;0 0;0 6;0 0', 4)),
  // black hole: swirling inward
  (v, turn) => orbit(7, zoom(v, '1;.82;1', 3.5), turn),
];
const moving = (set, n) => {
  const motion = MOTIONS[((n - 1) / 10) | 0],
    turn = n % 4 ? -1 : 1;
  return set.map((layer, l) => (l === 2 ? layer.map((v) => motion(v, turn)) : layer));
};
function design(n) {
  const w = ((n - 1) / 10) | 0,
    l = (n - 1) % 10,
    pics = PICS[w],
    [a, b] = KITS[w],
    col = hues(a),
    bg = hues(b),
    bit = BITS[(l + w) % 10],
    edge2 = col[(l + 1) % 3];
  return [
    range(6).map((i) => {
      const k = (i + l) % 6,
        base = bg[k * 2],
        c = bg[k * 2 + 1];
      return (
        full(base) +
        turn(
          4,
          move(13, 13, bit(c), 1.7, l * 9) + move(27, 8, bit(c), 0.8) + move(8, 27, bit(c), 0.8),
        )
      );
    }),
    [4, 6, 8, 10, 12, 16].map((count) =>
      turn(count, move(50, 10, bit(edge2), count > 10 ? 0.8 : count > 6 ? 1 : 1.3)),
    ),
    range(6).map((i) =>
      SPOTS[l][0]
        .map((t) =>
          move(50, 50, move(0, -25, pics[i](col[(i + l) % 3]), SPOTS[l][1], l % 2 ? 0 : -t), 1, t),
        )
        .join(''),
    ),
    range(6).map((i) => {
      const p = (i + l) % 6,
        light = (i + l) % 2;
      return (
        O(50, 50, 14, '#000') +
        O(50, 50, 11.5, light ? '#f4f1ea' : '#1b1b26') +
        move(50, 50, pics[p](light ? '#14141c' : col[i % 3]), 0.82)
      );
    }),
  ];
}
