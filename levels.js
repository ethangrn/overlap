'use strict';
// all 100 levels. Every level has its own tile shape, picture layout, mix of pictures, parts and colors.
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
// ten ways to lay the pictures out around the middle: [x, y, size] measured from the center
const around = (count, r, size, start = 0) =>
  range(count).map((i) => {
    const t = ((start + (i * 360) / count) * Math.PI) / 180;
    return [r * Math.sin(t), -r * Math.cos(t), size];
  });
const grid = (xs, ys, size) => xs.flatMap((x) => ys.map((y) => [x, y, size]));
// prettier-ignore
const LAYOUTS = [
  around(3, 26, 1.2),
  grid([-24, 24], [-24, 24], 1.15), // corners
  [[0, -28, 1.6], [0, 28, 1.6]], // two big ones
  around(8, 30, 0.75, 22.5),
  grid([-29, 29], [-21, 0, 21], 0.82), // side columns
  [[0, -27, 1.75], [-22, 23, 1], [22, 23, 1]], // one giant, two small
  [[-23, -23, 1.5], [23, 23, 1.5], [24, -24, 0.7], [-24, 24, 0.7]], // diagonal
  grid([-27, 0, 27], [-29, 29], 0.85), // top and bottom rows
  range(7).map((i) => [...around(1, 21 + i * 2.2, 0, i * 52)[0].slice(0, 2), 0.55 + i * 0.1]), // spiral
  [...around(4, 31, 1.05), ...around(4, 31, 0.5, 45)], // big and tiny
];
// how the tiles sit on the board (odd and even) and dance (even only); 0 is plain
const boardStyle = (level) => {
  const n = ((level - 1) % 100) + 1;
  const w = ((n - 1) / 10) | 0,
    l = (n - 1) % 10;
  if (HANDMADE[n]) return { form: 0, dance: 0 };
  return { form: (l * 7 + w) % 10, dance: n % 2 ? 0 : 1 + (((l >> 1) + w * 3) % 10) };
};
// every generated level also has its own tile shape (the looks are in style.css)
const tileShape = (level) => {
  const n = ((level - 1) % 100) + 1;
  return HANDMADE[n] ? 0 : (((n - 1) % 10) * 3 + (((n - 1) / 10) | 0)) % 10;
};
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
  if (!made[n]) made[n] = HANDMADE[n] ? handmade(n) : design(n);
  return made[n];
}
// a hand-made set can only move as a whole ring (level 2 already has its own orbits)
function handmade(n) {
  const set = HANDMADE[n];
  const all = MOTIONS[n]?.all;
  return all ? set.map((layer, l) => (l === 2 ? layer.map(all) : layer)) : set;
}
// puts the picture at every spot of a layout, then applies the level's motion
function arrange(pic, spots, upright, motion = {}) {
  const items = spots
    .map(([x, y, size], j) => {
      const t = +((Math.atan2(x, -y) * 180) / Math.PI).toFixed(1);
      const r = +Math.hypot(x, y).toFixed(1);
      const v = `<g transform="rotate(${upright ? -t : 0}) scale(${+size.toFixed(2)})">${pic}</g>`;
      const moved = motion.each ? motion.each(v, j, spots.length) : v;
      return `<g transform="translate(50 50) rotate(${t}) translate(0 ${-r})">${moved}</g>`;
    })
    .join('');
  return motion.all ? motion.all(items) : items;
}
// ---------- the parts every generated level is put together from ----------
const many = (items, draw) => items.map(draw).join('');
const spots = (list, v) => many(list, ([x, y]) => move(x, y, v));
const hollow = (tag, attrs, c, w = 3) =>
  `<${tag} ${attrs} fill="none" stroke="${c}" stroke-width="${w}"/>`;
// ten backgrounds
// prettier-ignore
const BACKS = [
  (c, bit) => turn(4, move(13, 13, bit(c), 1.7) + move(27, 8, bit(c), 0.8) + move(8, 27, bit(c), 0.8)),
  (c) => many([-60, -20, 20, 60], (x) => S(`M${x} 100L${x + 100} 0`, c, 13)),
  (c) => turn(2, rect(0, 0, 50, 50, c)),
  (c) => turn(8, PA('M50 50L38 -20H62Z', c)),
  (c) => many([20, 36, 52, 68], (r) => ring(50, 50, r, c, 6)),
  (c) => spots([8, 29, 50, 71, 92].flatMap((x) => [8, 29, 50, 71, 92].map((y) => [x, y])), O(0, 0, 4, c)),
  (c) => many([8, 34, 60, 86], (y) => S(`M-6 ${y}q14 -12 28 0t28 0t28 0t28 0`, c, 8)),
  (c) => PA('M50 -8L108 50L50 108L-8 50Z', c) + PA('M50 20L80 50L50 80L20 50Z', '#00000055'),
  (c) => turn(4, PA('M0 0H100L50 34Z', c)),
  (c, bit) => PA('M0 0H100L0 100Z', c) + spots([[16, 16], [84, 84]], move(0, 0, bit(c), 2.4)),
];
// on moving levels the background pattern moves as well
// prettier-ignore
const BACK_MOVES = [
  (v) => turning(v, [0, 360], 16),
  (v) => mid(v, loop('scale', '1;1.3;1', 4)),
  (v) => turning(v, [360, 0], 9),
  (v) => group(v, loop('translate', '-9 -9;9 9;-9 -9', 5)),
  (v) => turning(v, [-28, 28, -28], 5),
];
// ten borders; the six in a level differ by how many pieces they have
// prettier-ignore
const FRAMES = [
  (k, c, bit) => turn(k, move(50, 10, bit(c), k > 10 ? 0.8 : k > 6 ? 1 : 1.3)),
  (k, c) => turn(k, S('M50 4V17', c, k > 10 ? 3 : 5)),
  (k, c) => ring(50, 50, 42, c, 6, `stroke-dasharray="${(264 / k) * 0.62} ${(264 / k) * 0.38}"`),
  (k, c) => turn(k, hollow('circle', `cx="50" cy="9" r="${k > 8 ? 5 : 7}"`, c)),
  (k, c) => {
    const sides = [3, 4, 5, 6, 8, 12][[4, 6, 8, 10, 12, 16].indexOf(k)];
    const pts = range(sides).map((i) => {
      const t = (i * 2 * Math.PI) / sides;
      return [+(50 + 43 * Math.sin(t)).toFixed(1), +(50 - 43 * Math.cos(t)).toFixed(1)];
    });
    return hollow('polygon', `points="${pts.join(' ')}"`, c, 3.5) + spots(pts, O(0, 0, 4, c));
  },
  (k, c) => turn(k, O(50, 6, 3, c) + O(50, 17, k > 10 ? 2 : 3, c)),
  (k, c) => turn(k, `<ellipse cx="50" cy="12" rx="${k > 10 ? 3 : 5}" ry="10" fill="${c}"/>`),
  (k, c) => turn(k, S('M43 6L50 14L57 6', c, k > 10 ? 2.5 : 4)),
  (k, c) =>
    hollow('polygon', `points="${range(k * 2).map((i) => {
      const t = (i * Math.PI) / k, r = i % 2 ? 35 : 46;
      return `${(50 + r * Math.sin(t)).toFixed(1)},${(50 - r * Math.cos(t)).toFixed(1)}`;
    }).join(' ')}"`, c, 3.5),
  (k, c) => turn(k, rect(46, 4, k > 10 ? 5 : 8, k > 10 ? 5 : 8, c, 1)),
];
// ten shapes behind the center picture
// prettier-ignore
const BADGES = [
  (f) => O(50, 50, 14, '#000') + O(50, 50, 11.5, f),
  (f) => rect(37, 37, 26, 26, '#000', 3) + rect(39.5, 39.5, 21, 21, f, 2),
  (f) => PA('M50 31L69 50L50 69L31 50Z', '#000') + PA('M50 35L65 50L50 65L35 50Z', f),
  (f) => PA('M42 35H58L67 50L58 65H42L33 50Z', '#000') + PA('M43.5 38H56.5L63.5 50L56.5 62H43.5L36.5 50Z', f),
  (f) => PA('M43 34H57L66 43V57L57 66H43L34 57V43Z', '#000') + PA('M44 37H56L63 44V56L56 63H44L37 56V44Z', f),
  (f) => star(8, 19, 14, '#000') + O(50, 50, 11.5, f),
  (f) => PA('M36 36H64V52Q62 64 50 69Q38 64 36 52Z', '#000') + PA('M39 39H61V52Q59 61 50 65.5Q41 61 39 52Z', f),
  (f) => rect(35, 35, 30, 30, '#000', 11) + rect(37.5, 37.5, 25, 25, f, 9),
  (f) => turn(8, O(50, 37.5, 5, '#000')) + O(50, 50, 13, '#000') + O(50, 50, 11.5, f),
  (f) => O(50, 50, 16, f) + O(50, 50, 13.5, '#000') + O(50, 50, 11.5, f),
];
function design(n) {
  const w = ((n - 1) / 10) | 0,
    l = (n - 1) % 10,
    // six of the world's ten pictures; a different six on each of its levels
    pics = range(6).map((i) => PICS[w][(l * 3 + i) % 10]),
    layout = LAYOUTS[(l + 3 * w) % 10],
    // colors and every part change from level to level
    [a, b] = KITS[(w + l) % 10],
    col = hues(a),
    bg = hues(b),
    bit = BITS[(l + w) % 10],
    back = BACKS[(l + 3 * w) % 10],
    frame = FRAMES[(3 * l + w + (w >= 5 ? 5 : 0)) % 10],
    badge = BADGES[(7 * l + w) % 10],
    edge2 = col[(l + 1) % 3];
  const moves = n % 2 === 0;
  const stir = moves ? BACK_MOVES[((n >> 1) + w) % 5] : (v) => v;
  // the border turns the whole time, a different speed and direction from level to level
  const spin = (v) => (moves ? turning(v, n % 4 ? [0, 360] : [360, 0], 7 + (n % 17)) : v);
  return [
    range(6).map((i) => {
      const k = (i + l) % 6;
      return full(bg[k * 2]) + stir(back(bg[k * 2 + 1], bit));
    }),
    [4, 6, 8, 10, 12, 16].map((count) => spin(frame(count, edge2, bit))),
    range(6).map((i) =>
      // pictures stay upright except on every other ring-shaped level
      arrange(pics[i](col[(i + l) % 3]), layout, !(l % 2 && w % 2), MOTIONS[n]),
    ),
    range(6).map((i) => {
      const p = (i + l) % 6,
        light = (i + l) % 2;
      return (
        badge(light ? '#f4f1ea' : '#1b1b26') +
        move(50, 50, pics[p](light ? '#14141c' : col[i % 3]), 0.82)
      );
    }),
  ];
}
