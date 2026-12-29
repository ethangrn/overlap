'use strict';
// the level map: level 1 at the bottom, 10 levels per world, scenery changes as you climb
const WORLDS = [
  ['Space', '#7fa8ff'],
  ['Monsters', '#9dff57'],
  ['Ice', '#bdf1ff'],
  ['Night City', '#ff4fd8'],
  ['Mars', '#ff9a62'],
  ['Fiery Hell', '#ff5a1f'],
  ['Alien Jungle', '#3dffb0'],
  ['Robot Factory', '#ffd23f'],
  ['Sky Kingdom', '#ffe27a'],
  ['Black Hole', '#b37bff'],
];
const STEP = 78,
  TALL = STEP * 10,
  FULL = TALL * WORLDS.length;
const spot = (n) => ({
  x: 180 + Math.round(105 * Math.sin((n - 1) * 0.9)),
  y: FULL - (n - 1) * STEP - STEP / 2,
});
// scenery motion, built on loop/group/fade from levels.js. Shapes are drawn around 0,0.
const bob = (v, dy, sec) => group(v, loop('translate', `0 0;0 ${-dy};0 0;0 ${dy};0 0`, sec));
const glide = (v, dx, sec) => group(v, loop('translate', `${-dx} 0;${dx} 0;${-dx} 0`, sec));
const spin = (v, sec, dir = 1) => group(v, loop('rotate', `0;${360 * dir}`, sec));
const sway = (v, deg, foot, sec) =>
  group(v, loop('rotate', `${-deg} 0 ${foot};${deg} 0 ${foot};${-deg} 0 ${foot}`, sec));
const throb = (v, values, sec) => group(v, loop('scale', values, sec));
const shine = (v, values, sec) => group(v, fade(values, sec));
const hop = (v, sec) => group(v, loop('translate', '0 0;0 -11;0 0;0 -4;0 0;0 0;0 0', sec));
const lick = (v, sec) => throb(v, '1 1;1.1 1.18;.92 .94;1.05 1.1;1 1', sec);
// drawing helpers for the scenery
const at = (x, y, v, k = 1, turn = 0) =>
  `<g transform="translate(${x | 0} ${y | 0}) rotate(${turn}) scale(${k})">${v}</g>`;
const fill = (d, f, o = 1) => `<path d="${d}" fill="${f}" opacity="${o}"/>`;
const oval2 = (x, y, rx, ry, f, o = 1) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" opacity="${o}"/>`;
const halo2 = (x, y, r, c) =>
  [1, 0.72, 0.48].map((k) => circ(x, y, (r * k) | 0, c + '22')).join('');
const eyes = (x, y, s, c = '#fff') =>
  [-1, 1]
    .map(
      (d) =>
        circ(x + d * s * 1.3, y, s, c) +
        circ(x + d * s * 1.2, y + 1, s * 0.5, '#000') +
        circ(x + d * s * 1.05, y - 1, s * 0.18, '#fff'),
    )
    .join('');
const planet = (r, c, dark, ringed) =>
  halo2(0, 0, r * 1.6, c) +
  circ(0, 0, r, c) +
  fill(`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${r * 0.55} ${r} 0 0 0 0 ${-r}Z`, dark, 0.6) +
  circ(-r * 0.4, -r * 0.35, r * 0.18, dark) +
  circ(-r * 0.15, r * 0.35, r * 0.12, dark) +
  circ(-r * 0.45, -r * 0.5, r * 0.12, '#ffffff88') +
  (ringed
    ? `<ellipse cx="0" cy="0" rx="${r * 1.7}" ry="${r * 0.42}" fill="none" stroke="#ffd166" stroke-width="${r * 0.14}" transform="rotate(-18)" stroke-dasharray="${r * 5} ${r * 0.6}"/>`
    : '');
const rocket =
  fill('M0 -34C14 -20 14 6 9 20H-9C-14 6 -14 -20 0 -34Z', '#e8ecf5') +
  fill('M-9 6L-20 26L-9 20ZM9 6L20 26L9 20Z', '#ff5a5a') +
  circ(0, -10, 6, '#4aa3ff') +
  ring(0, -10, 6, '#8a93a8', 2) +
  fill('M-7 22Q0 52 7 22Z', '#ffb02e') +
  fill('M-3 22Q0 38 3 22Z', '#fff3a0');
const saucer =
  oval2(0, -6, 13, 11, '#9ee7ff', 0.9) +
  oval2(0, 2, 30, 9, '#8a93a8') +
  oval2(0, 0, 30, 6, '#c7cede') +
  [-18, -6, 6, 18].map((x) => circ(x, 3, 2.5, '#ffe27a')).join('') +
  fill('M-10 10L-24 48H24L10 10Z', '#9dff57', 0.18);
const beast = (c, d, n) =>
  oval2(0, 32, 26, 6, '#000', 0.35) +
  fill('M-20 -16L-24 -40L-6 -24ZM20 -16L24 -40L6 -24Z', d) +
  fill('M-26 6C-30 -36 30 -36 26 6C30 34 12 34 8 26C4 36 -4 36 -8 26C-12 34 -30 34 -26 6Z', c) +
  (n === 1
    ? eyes(0, -6, 0) + circ(0, -7, 12, '#fff') + circ(0, -6, 6, '#000') + circ(-2, -9, 2, '#fff')
    : eyes(0, -8, 7) + (n === 3 ? circ(0, -22, 5, '#fff') + circ(0, -21, 2.5, '#000') : '')) +
  fill('M-13 9Q0 24 13 9Z', '#2a0a18') +
  fill('M-9 10L-6 15L-3 11ZM9 10L6 15L3 11Z', '#fff') +
  circ(-19, 6, 4, d) +
  circ(19, 10, 3, d);
const crystal = (a, b) =>
  oval2(0, 30, 30, 7, '#000', 0.25) +
  [
    [-18, 26, 10, 34],
    [16, 28, 11, 42],
    [0, 30, 15, 66],
  ]
    .map(
      ([x, y, w, h]) =>
        fill(`M${x - w} ${y}L${x - w * 0.6} ${y - h * 0.7}L${x} ${y - h}L${x} ${y}Z`, a) +
        fill(`M${x} ${y}L${x} ${y - h}L${x + w * 0.7} ${y - h * 0.68}L${x + w} ${y}Z`, b) +
        line(`M${x - w * 0.4} ${y - 8}L${x - w * 0.25} ${y - h * 0.6}`, '#ffffffaa', 2),
    )
    .join('');
const flake = (turnLines) =>
  range(6)
    .map(
      (i) =>
        `<g transform="rotate(${i * 60})">${line('M0 0V-14M0 -8L-4 -12M0 -8L4 -12', turnLines, 1.6)}</g>`,
    )
    .join('');
const tower = (w, h, c, win, seedk) => {
  const lights = [0, 1].map((half) =>
    range((h / 12) | 0)
      .flatMap((j) =>
        range(3)
          .filter((i) => (i + j) % 2 === half && (i * 7 + j * 5 + seedk) % 4)
          .map((i) => rect(-w / 2 + 5 + (i * (w - 14)) / 2, -h + 7 + j * 12, 5, 6, win)),
      )
      .join(''),
  );
  return (
    rect(-w / 2, -h, w, h, c) +
    rect(-w / 2, -h, w * 0.22, h, '#ffffff14') +
    line(`M0 ${-h}v-14`, c, 3) +
    shine(circ(0, -h - 15, 2.5, '#ff5a5a'), '1;.1;1', 1.4) +
    shine(lights[0], '1;1;.25;1;1', 3 + seedk * 0.7) +
    shine(lights[1], '1;.3;1;1;1', 4 + seedk * 0.5) +
    rect(-w / 2 - 3, -2, w + 6, 5, '#000')
  );
};
const car = (c) =>
  oval2(0, 10, 24, 4, c, 0.35) +
  fill('M-22 4Q-20 -4 -8 -5Q-2 -13 9 -11L18 -4Q25 -2 23 4Z', c) +
  fill('M-5 -5Q0 -11 7 -9L12 -5Z', '#cdf6ff') +
  circ(-12, 6, 4, '#111') +
  circ(13, 6, 4, '#111') +
  line('M-26 1h-16M-26 6h-10', c, 2);
const mesa = (c, d) =>
  fill('M-44 30L-30 -12L-20 -14L-14 -30L12 -32L20 -12L32 -8L46 30Z', c) +
  fill('M2 -31L12 -32L20 -12L32 -8L46 30H12Z', d) +
  line('M-32 -2H30M-38 14H40', d, 3);
const rover =
  rect(-20, -8, 40, 13, '#d8dde8', 3) +
  rect(-14, -18, 22, 9, '#2a4a8a') +
  line('M12 -9V-24', '#d8dde8', 3) +
  rect(7, -31, 12, 8, '#d8dde8', 2) +
  circ(16, -27, 2.5, '#111') +
  [-16, 0, 16].map((x) => circ(x, 10, 7, '#222') + circ(x, 10, 2.5, '#888')).join('');
const flame =
  fill(
    'M0 30C-26 24 -22 -2 -10 -14C-9 -2 -2 -2 -3 -30C16 -16 10 -4 16 -10C28 10 22 26 0 30Z',
    '#ff4a12',
  ) +
  fill('M0 29C-14 24 -12 8 -2 -4C0 8 8 4 8 -2C16 12 13 25 0 29Z', '#ff9a1f') +
  fill('M0 28C-7 24 -5 16 1 8C7 16 8 24 0 28Z', '#ffe27a');
const volcano =
  halo2(0, -30, 56, '#ff5a1f') +
  fill('M-70 50L-22 -30H22L70 50Z', '#3d1210') +
  fill('M0 -30H22L70 50H20Z', '#27090a') +
  oval2(0, -30, 22, 6, '#ffb02e') +
  shine(line('M-6 -28Q-14 -4 -8 14T-20 50M8 -28Q18 0 12 20T28 50', '#ff6a1a', 5), '1;.5;1', 1.8) +
  [
    [-8, -48, 6],
    [10, -62, 4],
    [-2, -78, 3],
    [18, -44, 3],
  ]
    .map(([x, y, r], i) =>
      group(
        circ(x, y, r, '#ffb02e'),
        loop('translate', '0 20;0 -26', 1.6 + i * 0.3) + fade('0;1;0', 1.6 + i * 0.3),
      ),
    )
    .join('');
const skull =
  fill('M-16 4C-20 -22 20 -22 16 4L9 8V17H-9V8Z', '#e9dcc3') +
  circ(-7, -3, 5, '#2b0505') +
  circ(7, -3, 5, '#2b0505') +
  fill('M0 3L-3 8H3Z', '#2b0505') +
  line('M-3 12v5M3 12v5', '#2b0505', 1.5);
const bloom = (c, d) =>
  line('M0 44C-20 22 14 8 0 -8', '#1f9a5c', 7) +
  fill(
    'M-4 24C-30 30 -40 8 -36 2C-22 6 -8 10 -4 24ZM2 12C26 14 36 -4 32 -10C18 -10 6 -2 2 12Z',
    '#2fc47c',
  ) +
  halo2(0, -18, 34, c) +
  range(6)
    .map((i) => `<g transform="rotate(${i * 60} 0 -18)">${oval2(0, -34, 8, 14, c)}</g>`)
    .join('') +
  circ(0, -18, 11, d) +
  circ(0, -18, 5, '#000') +
  circ(-2, -20, 2, '#fff');
const shroom = (c) =>
  rect(-6, 0, 12, 24, '#d9f7e8', 5) +
  fill('M-28 3C-24 -28 24 -28 28 3Z', c) +
  [
    [-12, -9, 4],
    [4, -16, 5],
    [15, -5, 3],
  ]
    .map(([x, y, r]) => circ(x, y, r, '#ffffffcc'))
    .join('');
const cog = (r, c) =>
  range(10)
    .map(
      (i) =>
        `<g transform="rotate(${i * 36})">${rect(-r * 0.16, -r * 1.32, r * 0.32, r * 0.4, c, 1)}</g>`,
    )
    .join('') +
  circ(0, 0, r, c) +
  circ(0, 0, r * 0.68, '#2a333f') +
  range(4)
    .map(
      (i) =>
        `<g transform="rotate(${i * 90 + 45})">${rect(-r * 0.09, -r * 0.7, r * 0.18, r * 0.7, c)}</g>`,
    )
    .join('') +
  circ(0, 0, r * 0.24, '#ffd23f');
const bot =
  line('M0 -34v-10', '#8a97a8', 3) +
  circ(0, -46, 4, '#ff5a5a') +
  rect(-22, -34, 44, 32, '#aab6c6', 7) +
  rect(-16, -28, 32, 17, '#10161f', 4) +
  circ(-7, -20, 4, '#2bf0ff') +
  circ(7, -20, 4, '#2bf0ff') +
  rect(-18, 2, 36, 30, '#8a97a8', 5) +
  [-8, 0, 8].map((x, i) => circ(x, 13, 3, ['#ff5a5a', '#ffd23f', '#3dffb0'][i])).join('') +
  line('M-18 8L-32 22M18 8L32 -4', '#aab6c6', 6) +
  rect(-16, 32, 10, 12, '#657184') +
  rect(6, 32, 10, 12, '#657184');
const cloud =
  oval2(0, 14, 38, 6, '#1d4f86', 0.3) +
  circ(-20, 2, 15, '#e3f1ff') +
  circ(20, 3, 14, '#e3f1ff') +
  circ(0, -8, 21, '#fff') +
  rect(-22, 0, 44, 17, '#e3f1ff', 6);
const isle =
  fill('M-36 8L-18 34L-4 26L6 42L20 24L36 8Z', '#8a6a4a') +
  fill('M0 8L6 42L20 24L36 8Z', '#6b4f37') +
  oval2(0, 8, 36, 9, '#6fd36a') +
  rect(-17, -20, 34, 28, '#fff1cf') +
  [-22, 12]
    .map(
      (x) =>
        rect(x, -32, 11, 40, '#ffe9b8') +
        poly(`${x - 3},-32 ${x + 5.5},-50 ${x + 14},-32`, '#e8a63a'),
    )
    .join('') +
  poly('-20,-20 0,-40 20,-20', '#e8a63a') +
  rect(-5, -4, 10, 12, '#7a4a2a', 5);
const hole =
  range(7)
    .map(
      (i) =>
        `<ellipse cx="0" cy="0" rx="${96 - i * 11}" ry="${38 - i * 4.4}" fill="none" stroke="${['#3a1d6e', '#5b2d9f', '#8a4fe0', '#b37bff', '#ff7ad9', '#ffb07a', '#fff3c4'][i]}" stroke-width="${3 + i * 0.6}" transform="rotate(-18)" stroke-dasharray="${60 - i * 5} ${9 + i}"><animate attributeName="stroke-dashoffset" from="${2 * (69 - i * 4)}" to="0" dur="${2 + i * 0.5}s" repeatCount="indefinite"/></ellipse>`,
    )
    .join('') +
  circ(0, 0, 23, '#000') +
  ring(0, 0, 24, '#fff3c4', 2);
const rock = (c, d) =>
  fill('M-18 6L-10 -12L6 -15L19 -3L14 12L-4 16Z', c) + fill('M6 -15L19 -3L14 12L2 2Z', d);

// per world: sky top, sky bottom, back ridge, front ridge, particle color, props, landmark
const LOOKS = [
  [
    '#1b1650',
    '#060a1f',
    '#141a44',
    '#20285c',
    '#fff',
    [
      bob(planet(19, '#4aa3ff', '#14508a', true), 5, 5),
      bob(planet(15, '#d9a566', '#8a5a22'), 4, 6),
      bob(rocket, 10, 2.2),
      glide(bob(saucer, 6, 2.4), 14, 6),
      spin(rock('#7d8198', '#53566b'), 9),
    ],
    bob(planet(46, '#9b6bff', '#4b2178', true), 7, 7),
  ],
  [
    '#2c1250',
    '#12091f',
    '#24103f',
    '#341a55',
    '#9dff57',
    [
      hop(beast('#7a3fc0', '#4f2588', 2), 2.1),
      hop(beast('#2fae5c', '#1c6e39', 1), 2.7),
      sway(beast('#e0528c', '#98285a', 3), 9, 30, 1.8),
      hop(beast('#f59b2d', '#a85f0c', 2), 3.2),
    ],
    at(0, 0, throb(beast('#35b7c9', '#1b6e7c', 3), '1;1.07;1', 2.6), 1.8),
  ],
  [
    '#1d5c85',
    '#0a2440',
    '#2b6d95',
    '#8fd0ee',
    '#fff',
    [
      shine(crystal('#d8f6ff', '#8fdcff'), '1;.65;1', 2.4),
      shine(crystal('#c9c2ff', '#8f86e8'), '1;.65;1', 3.1),
      spin(flake('#e8fbff'), 7),
      oval2(0, 26, 26, 8, '#000', 0.2) +
        circ(0, 12, 17, '#fff') +
        circ(0, -12, 12, '#fff') +
        eyes(0, -15, 2.4) +
        poly('0,-11 16,-8 0,-6', '#ff8a1c') +
        line('M-10 -1Q0 4 10 -1', '#ff5a5a', 5),
    ],
    at(0, 0, shine(crystal('#eefcff', '#7fc8f0'), '1;.7;1', 3), 1.9),
  ],
  [
    '#2a0e52',
    '#0d0a24',
    '#1a1040',
    '#241457',
    '#ff9df0',
    [
      tower(40, 90, '#2d1b62', '#2bf0ff', 1),
      tower(34, 120, '#3a2178', '#ff4fd8', 2),
      tower(46, 70, '#241852', '#ffe27a', 3),
      glide(car('#2bf0ff'), 30, 3.4),
      glide(car('#ff4fd8'), 24, 2.8),
    ],
    at(
      0,
      0,
      throb(halo2(0, 0, 66, '#ff4fd8'), '1;1.12;1', 3) +
        circ(0, 0, 38, '#ffd6f4') +
        circ(-12, -8, 8, '#f3b4e3') +
        circ(12, 10, 6, '#f3b4e3'),
    ) +
      at(-34, 70, tower(30, 80, '#2d1b62', '#2bf0ff', 0)) +
      at(4, 70, tower(36, 112, '#3a2178', '#ffe27a', 2)) +
      at(40, 70, tower(28, 66, '#241852', '#ff4fd8', 1)),
  ],
  [
    '#b0502a',
    '#4a170d',
    '#8a3218',
    '#a8431f',
    '#ffd0a8',
    [
      mesa('#c65a32', '#8c3418'),
      glide(rover, 18, 4.5),
      at(0, 0, rock('#d07045', '#8c3418'), 1.5),
      bob(planet(11, '#e9d9c8', '#a89078'), 6, 4),
    ],
    at(
      0,
      0,
      oval2(0, 44, 56, 10, '#000', 0.25) +
        fill('M-44 40C-44 -18 44 -18 44 40Z', '#cdefff', 0.45) +
        line('M-44 40C-44 -18 44 -18 44 40M0 -3V40M-24 8Q0 20 24 8', '#e8f6ff', 2.5) +
        rect(-52, 38, 104, 9, '#d8dde8', 3) +
        rect(-14, 20, 28, 20, '#d8dde8') +
        rect(-5, 27, 10, 13, '#2a4a8a'),
    ) + at(52, 0, bob(rocket, 9, 2.4), 1.1),
  ],
  [
    '#1a0204',
    '#5a0d05',
    '#3d0906',
    '#6b1408',
    '#ffb02e',
    [
      lick(flame, 0.9),
      at(0, 0, lick(flame, 1.2), 1.3),
      bob(skull, 6, 3),
      at(0, 0, rock('#4a1a14', '#27090a'), 1.6),
    ],
    at(0, 0, volcano, 1.25),
  ],
  [
    '#0b4230',
    '#021710',
    '#063322',
    '#0d5236',
    '#3dffb0',
    [
      sway(bloom('#ff4fd8', '#ffe27a'), 9, 44, 3.6),
      sway(bloom('#8f7bff', '#fff'), 9, 44, 4.4),
      throb(shroom('#ff7a59'), '1 1;1.08 .92;.96 1.06;1 1', 2),
      throb(shroom('#b35cff'), '1 1;1.08 .92;.96 1.06;1 1', 2.6),
    ],
    at(0, 0, sway(bloom('#ff6b8b', '#ffe27a'), 5, 44, 5), 1.9),
  ],
  [
    '#2a3444',
    '#11161e',
    '#222b37',
    '#364252',
    '#ffd23f',
    [
      spin(cog(20, '#8a97a8'), 6),
      spin(cog(14, '#d9a441'), 4, -1),
      bob(bot, 4, 1.6),
      line('M-30 20H6V-22H32', '#57667c', 12) +
        circ(-30, 20, 8, '#8a97a8') +
        circ(32, -22, 8, '#8a97a8'),
    ],
    at(0, 0, spin(cog(40, '#7d8ba0'), 11)) + at(44, 44, spin(cog(22, '#d9a441'), 6, -1)),
  ],
  [
    '#8fd0ff',
    '#2f6fb5',
    '#5d9fdc',
    '#e3f1ff',
    '#fff3b0',
    [
      glide(cloud, 26, 9),
      at(0, 0, glide(cloud, 30, 7), 0.7),
      bob(isle, 8, 4),
      shine(fill('M4 -22L-12 4H0L-6 26L16 -4H3L12 -22Z', '#ffe27a'), '1;1;.15;1;.3;1;1', 2.2),
    ],
    at(
      0,
      0,
      halo2(0, -10, 80, '#ffe27a') +
        line('M-70 30A70 70 0 0 1 70 30', '#ff7a7a', 6) +
        line('M-64 30A64 64 0 0 1 64 30', '#ffd23f', 6) +
        line('M-58 30A58 58 0 0 1 58 30', '#6fe08a', 6),
    ) + at(0, 8, bob(isle, 6, 5), 1.5),
  ],
  [
    '#000000',
    '#140a2c',
    '#0b0618',
    '#1c0f38',
    '#d9c2ff',
    [
      spin(rock('#4d3a78', '#2a1d4a'), 6),
      at(0, 0, spin(rock('#6b4fa0', '#3d2a66'), 8, -1), 1.5),
      bob(planet(13, '#6a5a8a', '#2a1d4a'), 5, 4),
      glide(line('M-22 14Q0 -2 24 -14', '#b37bff', 3) + circ(24, -14, 4, '#fff'), 12, 2.6),
    ],
    hole,
  ],
];
// one sky and two cliffs run the whole way up, fading from each world's colors into the next
const blend = (id, k) =>
  `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${FULL}" x2="0" y2="0">` +
  LOOKS.map((l, w) =>
    [0.22, 0.78]
      .map(
        (t, i) =>
          `<stop offset="${(w + t) / LOOKS.length}" stop-color="${k === 0 ? l[1 - i] : l[k]}"/>`,
      )
      .join(''),
  ).join('') +
  '</linearGradient>';
function cliff(left, depth, f, seed0) {
  let seed = seed0;
  const r = (a, b) => (a + ((seed = (seed * 16807) % 2147483647) / 2147483647) * (b - a)) | 0;
  const pts = range(FULL / 60 + 1).map(
    (i) => `${left ? r(8, depth) : 360 - r(8, depth)},${i * 60}`,
  );
  return poly(`${left ? 0 : 360},0 ${pts.join(' ')} ${left ? 0 : 360},${FULL + 32}`, f);
}
// stars, landmark and props for one world
function scenery(w) {
  let seed = w * 97 + 13;
  const r = (a, b) => (a + ((seed = (seed * 16807) % 2147483647) / 2147483647) * (b - a)) | 0;
  const top = FULL - (w + 1) * TALL,
    [, , , , bit, props, big] = LOOKS[w];
  // put big things on the opposite side from the path
  const away = (y, near, far) => {
    const n = (FULL - top - y - STEP / 2) / STEP + 1;
    return Math.sin((n - 1) * 0.9) > 0 ? r(near, far) : 360 - r(near, far);
  };
  // stars drift over into the next world so there's no edge
  let v = range(80)
    .map(() => circ(r(0, 360), r(-110, TALL + 110), r(1, 3), bit))
    .join('');
  v += range(8)
    .map((_, i) =>
      at(
        r(20, 340),
        r(20, TALL - 20),
        shine(line('M-6 0H6M0 -6V6', bit, 1.5), '1;.1;1', 1.6 + i * 0.3),
      ),
    )
    .join('');
  v += at(away(390, 62, 82), 390, big);
  v += range(11)
    .map((i) => {
      const y = 44 + i * 68 + r(-12, 12);
      if (Math.abs(y - 390) < 100) return '';
      return at(away(y, 34, 82), y, props[(i + w) % props.length], r(8, 12) / 10, r(-7, 7));
    })
    .join('');
  // a couple of things peek in from the world below
  if (w)
    v += range(2)
      .map((i) => {
        const y = TALL - 95 + i * 55;
        return at(away(y, 30, 70), y, LOOKS[w - 1][5][i], 0.65);
      })
      .join('');
  return at(0, top, v);
}
function mapSvg(level) {
  const here = Math.min(level, FULL / STEP);
  const defs = blend('sky', 0) + blend('back', 2) + blend('front', 3);
  const worlds =
    rect(0, 0, 360, FULL + 32, 'url(#sky)') +
    cliff(true, 62, 'url(#back)', 5) +
    cliff(false, 62, 'url(#back)', 9) +
    cliff(true, 30, 'url(#front)', 21) +
    cliff(false, 30, 'url(#front)', 33) +
    WORLDS.map((x, w) => scenery(w)).join('');
  // a gate with the world's name where each world starts
  const gates = WORLDS.map(([name, glow], w) => {
    const y = w ? FULL - w * TALL - 10 : FULL + 12;
    return (
      rect(56, y - 13, 248, 23, '#000000cc', 11) +
      `<rect x="56" y="${y - 13}" width="248" height="23" rx="11" fill="none" stroke="${glow}" stroke-width="2"/>` +
      [72, 288]
        .map((x) => star(5, 7, 3, glow, `transform="translate(${x - 50} ${y - 51})"`))
        .join('') +
      `<text x="180" y="${y + 3}" class="world" fill="${glow}">WORLD ${w + 1} · ${name.toUpperCase()}</text>`
    );
  }).join('');
  const d =
    'M' +
    range(FULL / STEP)
      .map((i) => {
        const p = spot(i + 1);
        return p.x + ' ' + p.y;
      })
      .join(' L');
  const path =
    line(d, '#00000088', 17) +
    line(d, '#ffffff30', 11) +
    `<path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 11" stroke-linecap="round"/>`;
  const nodes = range(FULL / STEP)
    .map((i) => {
      const n = i + 1,
        p = spot(n),
        glow = WORLDS[(i / 10) | 0][1],
        done = n < level,
        now = n === here,
        boss = n % 10 === 0,
        k = boss ? 28 : 22;
      const face = done || now ? glow : '#2a2d38';
      return `<g class="node${now ? ' now' : ''}" data-level="${n}">${now ? halo2(p.x, p.y, 52, '#ffffff') + ring(p.x, p.y, k + 9, '#fff', 4, 'class="pulse"') : ''}${oval2(p.x, p.y + 7, k + 2, k, '#000', 0.45)}${circ(p.x, p.y, k, face)}${oval2(p.x, p.y - k * 0.45, k * 0.62, k * 0.3, '#fff', done || now ? 0.45 : 0.12)}${ring(p.x, p.y, k, done || now ? '#fff' : '#8088a0', 3)}${boss ? poly(`${p.x - 14},${p.y - k + 1} ${p.x - 17},${p.y - k - 16} ${p.x - 7},${p.y - k - 8} ${p.x},${p.y - k - 19} ${p.x + 7},${p.y - k - 8} ${p.x + 17},${p.y - k - 16} ${p.x + 14},${p.y - k + 1}`, '#ffd23f', 'stroke="#000" stroke-width="2"') : ''}<text x="${p.x}" y="${p.y + 6}" fill="${done || now ? '#101217' : '#c3c8d4'}">${done ? '✓' : n}</text></g>`;
    })
    .join('');
  return `<svg viewBox="0 0 360 ${FULL + 32}" role="img" aria-label="Level map, you are on level ${level}"><defs>${defs}</defs>${worlds}${path}${gates}${nodes}</svg>`;
}
