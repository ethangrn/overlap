'use strict';
// one design set per level. Each has 4 layers of 6: background, outer ring, middle, center.
// Within a layer the pieces are meant to look alike, so you have to look close.
const turn = (n, v, off = 0) => rot(n, v, off);
const full = (c) => rect(0, 0, 100, 100, c);
const oval = (cx, cy, rx, ry, f, more = '') =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${more}/>`;
const dot = (r, f) => circ(50, 50, r, '#000') + circ(50, 50, r - 3, f);
const star = (n, R, r, f, more = '') =>
  poly(
    range(n * 2)
      .map((i) => {
        const d = i % 2 ? r : R,
          a = (i * Math.PI) / n;
        return `${(50 + d * Math.sin(a)).toFixed(1)},${(50 - d * Math.cos(a)).toFixed(1)}`;
      })
      .join(' '),
    f,
    more,
  );

const FLOWERS = [
  [
    full('#14361f') + turn(4, oval(13, 13, 11, 5, '#2f7a45', 'transform="rotate(45 13 13)"')),
    full('#14361f') + turn(4, oval(9, 17, 8, 4, '#2f7a45') + oval(17, 9, 4, 8, '#2f7a45')),
    full('#14361f') + turn(4, line('M2 30Q4 4 30 2', '#3d9157', 4) + circ(12, 12, 4, '#3d9157')),
    full('#3a1c2b') +
      turn(4, circ(11, 11, 6, '#8c3f63') + circ(24, 6, 3, '#8c3f63') + circ(6, 24, 3, '#8c3f63')),
    full('#1b2440') +
      turn(4, line('M0 22Q22 22 22 0', '#40568f', 5) + line('M0 34Q34 34 34 0', '#40568f', 3)),
    full('#3b2a12') + turn(4, poly('4,4 24,8 8,24', '#8a6426')),
  ],
  [5, 6, 7, 8, 10, 12].map((n, i) =>
    turn(
      n,
      oval(
        50,
        15,
        Math.min(9, 56 / n),
        12,
        ['#ff8fc7', '#ffd1e8', '#ff6b8b', '#ffffff', '#ffb37a', '#d7a6ff'][i],
        'stroke="#000" stroke-width="1.5"',
      ),
    ),
  ),
  [
    turn(4, oval(50, 32, 9, 15, '#ffd23f'), 45),
    turn(5, oval(50, 32, 7, 15, '#ffd23f')),
    turn(6, oval(50, 32, 6, 15, '#ffd23f')),
    turn(4, `<path d="M50 50C32 34 40 14 50 25C60 14 68 34 50 50Z" fill="#ff4f79"/>`),
    turn(5, `<path d="M50 50C32 34 40 14 50 25C60 14 68 34 50 50Z" fill="#ff4f79"/>`),
    turn(8, poly('50,18 56,36 50,50 44,36', '#9b6bff')),
  ],
  [
    dot(13, '#ffe27a'),
    dot(13, '#ffe27a') + turn(6, circ(50, 44, 2.2, '#7a4b00')),
    dot(13, '#8a4f1d') + turn(8, circ(50, 43, 1.8, '#ffd23f')),
    dot(13, '#ff9f1c'),
    dot(13, '#ffffff') + circ(50, 50, 4, '#ff4f79'),
    dot(13, '#7bd88f') + circ(50, 50, 4, '#14361f'),
  ],
];

const SPACE_SKIES = [
  full('#070b24') +
    turn(4, circ(10, 10, 3, '#fff') + circ(24, 7, 1.8, '#fff') + circ(8, 27, 1.8, '#fff')),
  full('#070b24') + turn(4, star(4, 7, 2, '#fff', 'transform="translate(-37 -37)"')),
  full('#1c0a2e') + turn(4, circ(0, 0, 24, '#4b2178') + circ(0, 0, 13, '#6d35a8')),
  full('#2a0d12') + turn(4, line('M3 30L30 3', '#8d2f3c', 4) + circ(10, 10, 4, '#8d2f3c')),
  full('#04201f') + turn(4, ring(0, 0, 18, '#127a72', 4) + ring(0, 0, 29, '#127a72', 2)),
  full('#15151c') +
    turn(4, circ(12, 12, 8, '#44444f') + circ(9, 10, 2.5, '#23232b') + circ(15, 15, 2, '#23232b')),
];
// anything wrapped in orbit() circles the planet
const orbit = (sec, v, dir = 1) =>
  `<g>${v}<animateTransform attributeName="transform" type="rotate" from="0 50 50" to="${dir * 360} 50 50" dur="${sec}s" repeatCount="indefinite"/></g>`;
const moon = (a, r, f) => `<g transform="rotate(${a} 50 50)">${circ(50, 10, r, f)}</g>`;
const path = ring(50, 50, 40, '#ffffff55', 1.5);
const hoop = (c, tilt, more = '') =>
  oval(
    50,
    50,
    30,
    9,
    'none',
    `stroke="${c}" stroke-width="4" transform="rotate(${tilt} 50 50)" ${more}`,
  );
const globe = (c, v) => circ(50, 50, 17, '#000') + circ(50, 50, 15, c) + v;

const SPACE = [
  SPACE_SKIES,
  [
    path + orbit(7, moon(0, 8, '#e6e8f0')),
    path + orbit(7, moon(0, 6.5, '#e6e8f0') + moon(180, 6.5, '#e6e8f0')),
    path +
      orbit(7, moon(0, 5.5, '#e6e8f0') + moon(120, 5.5, '#e6e8f0') + moon(240, 5.5, '#e6e8f0')),
    path + orbit(4, line('M22 22A40 40 0 0 1 50 10', '#ffb648', 5) + circ(50, 10, 6, '#ffe066')),
    path +
      orbit(
        9,
        [0, 180]
          .map(
            (a) =>
              `<g transform="rotate(${a} 50 50)">${rect(39, 7, 7, 7, '#7ad7ff') + rect(47, 8, 6, 5, '#fff') + rect(54, 7, 7, 7, '#7ad7ff')}</g>`,
          )
          .join(''),
      ),
    orbit(14, turn(14, circ(50, 10, 3.2, '#c9a27a'))),
  ],
  [
    hoop('#ffd166', -25),
    hoop('#ffd166', 25),
    hoop('#ffd166', -25) + hoop('#ffd166', 25),
    hoop('#5ee6c5', 90),
    hoop('#5ee6c5', 0, 'stroke-dasharray="9 5"'),
    ring(50, 50, 23, '#ff7ab6', 4, 'stroke-dasharray="4 6"'),
  ],
  [
    globe(
      '#d9dbe4',
      circ(45, 45, 4, '#8b8e9c') + circ(56, 55, 3, '#8b8e9c') + circ(55, 43, 2, '#8b8e9c'),
    ),
    globe('#e8663d', line('M39 46Q50 52 61 44M42 58Q51 61 58 57', '#8c2f16', 3)),
    globe('#4aa3ff', circ(45, 45, 6, '#3fce7a') + circ(56, 56, 4.5, '#3fce7a')),
    globe('#d9a566', line('M37 45H63M36 53H64', '#8a5a22', 3.5)),
    globe('#9b6bff', circ(56, 45, 4.5, '#4b2178')),
    globe('#ffd23f', star(8, 12, 7, '#ff8a1c')),
  ],
];

// six corner patterns in a level's own colors: [base, accent] per tile background
const corners = (cols) =>
  cols.map(
    ([b, c], i) =>
      full(b) +
      turn(
        4,
        [
          poly('0,0 28,0 0,28', c),
          circ(0, 0, 26, c) + circ(0, 0, 12, b),
          rect(5, 5, 10, 10, c) + rect(19, 5, 6, 6, c) + rect(5, 19, 6, 6, c),
          line('M4 30V4H30', '' + c, 5),
          line('M2 16L16 2M2 28L28 2', c, 4),
          circ(9, 9, 5, c) + circ(23, 8, 3, c) + circ(8, 23, 3, c),
        ][i],
      ),
  );

// gears and clockwork
const gear = (n, c) => turn(n, rect(46, 6, 8, 11, c, 1)) + ring(50, 50, 35, c, 6);
const GEARS = [
  corners([
    ['#2b1d10', '#7a5426'],
    ['#1d242b', '#4f6272'],
    ['#2b1513', '#7d362c'],
    ['#14261f', '#33705a'],
    ['#241f2e', '#5c4d80'],
    ['#26260f', '#6f6f26'],
  ]),
  [
    gear(8, '#d9a441'),
    gear(10, '#d9a441'),
    gear(12, '#d9a441'),
    gear(16, '#d9a441'),
    gear(8, '#b8c4d0'),
    gear(12, '#b8c4d0'),
  ],
  [3, 4, 5, 6]
    .map((n) => turn(n, line('M50 50V21', '#e8825a', 7)) + ring(50, 50, 28, '#e8825a', 4))
    .concat([turn(6, circ(50, 27, 7, '#8fd3c1')), turn(8, circ(50, 27, 5, '#8fd3c1'))]),
  [
    dot(13, '#d9a441') + line('M50 50V41M50 50H57', '#000', 3),
    dot(13, '#d9a441') + line('M50 50V41M50 50H43', '#000', 3),
    dot(13, '#d9a441') + line('M42 50H58', '#000', 4),
    dot(13, '#b8c4d0') + line('M44 44L56 56M56 44L44 56', '#000', 3.5),
    dot(13, '#b8c4d0') + poly('50,42 57,55 43,55', '#000'),
    dot(13, '#e8825a') + circ(50, 50, 4, '#000'),
  ],
];

// weather
const WEATHER = [
  corners([
    ['#0e2442', '#2c5c9e'],
    ['#27303d', '#5d6c82'],
    ['#3a2350', '#8250a8'],
    ['#4a2412', '#b0582a'],
    ['#093533', '#1c827b'],
    ['#101024', '#33336b'],
  ]),
  [
    turn(8, poly('46,14 50,3 54,14', '#ffd23f')),
    turn(12, poly('46,14 50,3 54,14', '#ffd23f')),
    turn(8, oval(50, 10, 3.5, 6, '#6cc7ff')),
    turn(12, oval(50, 10, 3, 5.5, '#6cc7ff')),
    turn(8, line('M50 4V16M45 7L55 13M55 7L45 13', '#fff', 2.2)),
    turn(4, poly('53,3 44,14 50,14 47,22 58,9 52,9', '#ffe566')),
  ],
  [3, 4, 5]
    .map((n) => turn(n, circ(50, 30, 11, '#e9eef7')))
    .concat([
      turn(3, line('M50 50Q72 40 62 22Q56 14 50 22', '#8fe3ff', 5)),
      turn(4, line('M50 50Q70 40 62 24Q56 17 51 23', '#8fe3ff', 5)),
      ring(50, 50, 30, '#ff5c5c', 4) +
        ring(50, 50, 25, '#ffd23f', 4) +
        ring(50, 50, 20, '#4ade80', 4),
    ]),
  [
    dot(14, '#ffd23f'),
    dot(14, '#ffd23f') + circ(56, 46, 9, '#27303d'),
    dot(14, '#3d7bd9') + poly('50,40 57,53 50,59 43,53', '#cdeaff'),
    dot(14, '#56627a') + poly('53,39 43,52 49,52 46,61 58,47 52,47', '#ffe566'),
    dot(14, '#8fd8ff') + turn(6, line('M50 50V41', '#fff', 2.5)),
    dot(14, '#e9eef7') + line('M41 46H56M44 52H60M41 58H54', '#56627a', 2.5),
  ],
];

// little monsters
const eye = (x, y, r) => circ(x, y, r, '#fff') + circ(x, y + 1, r * 0.48, '#000');
const MONSTERS = [
  corners([
    ['#1f0f33', '#5b2d8f'],
    ['#0f2b16', '#2a7a3f'],
    ['#33101c', '#8f2d4e'],
    ['#0d2233', '#28648f'],
    ['#332408', '#8f6a1c'],
    ['#1c1c1c', '#525252'],
  ]),
  [
    turn(8, poly('42,16 50,3 58,16', '#9dff57')),
    turn(12, poly('44,15 50,4 56,15', '#9dff57')),
    turn(16, circ(50, 10, 4.5, '#ff8a3d')),
    turn(10, line('M50 17Q43 11 50 4', '#ff8a3d', 4)),
    turn(4, poly('36,15 42,2 48,15', '#f4e9c1') + poly('52,15 58,2 64,15', '#f4e9c1')),
    turn(6, circ(50, 11, 6, '#c77dff') + circ(50, 11, 2.5, '#000')),
  ],
  [3, 4, 5, 6]
    .map((n) => turn(n, line('M50 50Q62 36 50 20', '#3ddcc0', 9) + circ(50, 20, 6, '#3ddcc0')))
    .concat([turn(5, eye(50, 24, 7)), turn(6, eye(50, 24, 7))]),
  [
    dot(15, '#ff5c8a') + eye(50, 50, 8),
    dot(15, '#ff5c8a') + eye(44, 50, 5) + eye(56, 50, 5),
    dot(15, '#8be04e') + eye(43, 53, 4.5) + eye(57, 53, 4.5) + eye(50, 43, 4.5),
    dot(15, '#8be04e') + eye(50, 45, 6) + line('M43 56Q50 62 57 56', '#000', 2.5),
    dot(15, '#ffb02e') +
      eye(44, 46, 4) +
      eye(56, 46, 4) +
      poly('42,54 46,60 50,54 54,60 58,54', '#000'),
    dot(15, '#6fa8ff') + line('M42 47L48 49M58 47L52 49M44 58Q50 53 56 58', '#000', 2.5),
  ],
];

// crystals
const gem = (n, c, off = 0) =>
  turn(n, poly('50,3 56,11 50,21 44,11', c, 'stroke="#000" stroke-width="1"'), off);
const facet = (n, c) =>
  turn(n, poly('50,16 59,32 50,50 41,32', c, 'stroke="#fff" stroke-width="1.5"'));
const CRYSTALS = [
  corners([
    ['#10163a', '#3a4aa8'],
    ['#2e0f38', '#8a2fa3'],
    ['#06303a', '#108aa0'],
    ['#3a0f1a', '#a82a48'],
    ['#0c3320', '#1f9a5c'],
    ['#2f2f3a', '#74748a'],
  ]),
  [
    gem(4, '#7ef0ff'),
    gem(6, '#7ef0ff'),
    gem(8, '#7ef0ff'),
    gem(4, '#ff9df0', 45),
    gem(6, '#ff9df0'),
    gem(8, '#ff9df0'),
  ],
  [
    facet(3, '#8f7bff'),
    facet(4, '#8f7bff'),
    facet(5, '#8f7bff'),
    facet(6, '#2fd6a3'),
    facet(4, '#2fd6a3'),
    facet(5, '#2fd6a3'),
  ],
  [
    [3, '#fff'],
    [4, '#fff'],
    [6, '#fff'],
    [3, '#ffd23f'],
    [4, '#ffd23f'],
    [6, '#ffd23f'],
  ].map(
    ([n, c]) =>
      circ(50, 50, 15, '#000') +
      poly(
        range(n)
          .map((i) => {
            const a = (i * 2 * Math.PI) / n;
            return `${(50 + 12 * Math.sin(a)).toFixed(1)},${(50 - 12 * Math.cos(a)).toFixed(1)}`;
          })
          .join(' '),
        c,
      ),
  ),
];

// neon arcade
const glow = (d, c, w = 4) =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`;
const NEON = [
  corners([
    ['#000000', '#3a0ca3'],
    ['#000000', '#b5175e'],
    ['#000000', '#0077b6'],
    ['#000000', '#2d6a4f'],
    ['#000000', '#9a6a00'],
    ['#000000', '#555555'],
  ]),
  [
    glow('M50 6L94 50L50 94L6 50Z', '#ff2bd6'),
    glow('M13 13H87V87H13Z', '#ff2bd6'),
    glow('M50 6L88 28V72L50 94L12 72V28Z', '#ff2bd6'),
    glow('M32 8H68L92 32V68L68 92H32L8 68V32Z', '#2bf0ff'),
    ring(50, 50, 42, '#2bf0ff', 4),
    turn(4, glow('M30 9Q50 2 70 9', '#2bf0ff', 5)),
  ],
  [
    glow('M50 19L77 66H23Z', '#faff2b'),
    glow('M50 81L23 34H77Z', '#faff2b'),
    glow('M29 29H71V71H29Z', '#faff2b'),
    glow('M50 19L81 50L50 81L19 50Z', '#39ff6a'),
    turn(4, glow('M50 50V20H64', '#39ff6a', 5)),
    turn(4, glow('M50 50V20H36', '#39ff6a', 5)),
  ],
  [
    dot(13, '#ff2bd6') + line('M44 50H56M50 44V56', '#000', 4),
    dot(13, '#2bf0ff') + line('M44 50H56', '#000', 4),
    dot(13, '#faff2b') + poly('45,42 59,50 45,58', '#000'),
    dot(13, '#39ff6a') + ring(50, 50, 5, '#000', 3),
    dot(13, '#fff') + rect(43, 43, 5, 14, '#000') + rect(52, 43, 5, 14, '#000'),
    dot(13, '#ff8a1c') + star(5, 9, 4, '#000'),
  ],
];

// constellations: stars joined by lines, drawn around a small center
const sky = (pts) => pts.map(([x, y]) => `${x} ${y}`);
const constel = (pts, c, closed) =>
  line('M' + sky(pts).join(' L') + (closed ? ' Z' : ''), c, 2.5) +
  pts
    .map(([x, y], i) =>
      star(4, i % 3 ? 5.5 : 7, 1.8, '#fff', `transform="translate(${x - 50} ${y - 50})"`),
    )
    .join('');
const STARS = [
  corners([
    ['#060a22', '#26346e'],
    ['#160a2b', '#4a2a7d'],
    ['#041a24', '#0f5266'],
    ['#24091c', '#6e2154'],
    ['#0a1f14', '#1f5c3c'],
    ['#14141c', '#3c3c52'],
  ]),
  [
    ring(50, 50, 42, '#8fa8ff', 2.5, 'stroke-dasharray="1 7" stroke-linecap="round"'),
    ring(50, 50, 42, '#8fa8ff', 2),
    turn(12, line('M50 5V12', '#8fa8ff', 2.5)),
    turn(4, star(4, 9, 2.5, '#ffe9a8', 'transform="translate(0 -40)"')),
    turn(8, circ(50, 8, 2.8, '#ffe9a8')),
    turn(4, line('M32 11Q50 3 68 11', '#ffe9a8', 3)),
  ],
  [
    constel(
      [
        [16, 30],
        [30, 26],
        [40, 34],
        [52, 30],
        [64, 24],
        [82, 34],
        [74, 50],
      ],
      '#7fd4ff',
    ),
    constel(
      [
        [15, 36],
        [32, 68],
        [50, 28],
        [68, 68],
        [85, 36],
      ],
      '#ffb3de',
    ),
    constel(
      [
        [28, 18],
        [72, 24],
        [57, 46],
        [76, 80],
        [30, 76],
        [43, 52],
      ],
      '#ffd36b',
      true,
    ),
    constel(
      [
        [50, 15],
        [82, 72],
        [18, 72],
      ],
      '#8dffb5',
      true,
    ),
    constel(
      [
        [50, 13],
        [50, 87],
      ],
      '#c9a6ff',
    ) +
      constel(
        [
          [18, 36],
          [82, 36],
        ],
        '#c9a6ff',
      ),
    constel(
      [
        [18, 62],
        [24, 32],
        [42, 22],
        [62, 22],
        [78, 34],
        [82, 62],
      ],
      '#ff9a7a',
    ),
  ],
  [
    dot(12, '#fff3c4'),
    dot(12, '#12142a') + circ(46, 50, 7, '#fff3c4') + circ(50, 48, 6.5, '#12142a'),
    dot(12, '#12142a') + `<path d="M50 41A9 9 0 0 0 50 59Z" fill="#fff3c4"/>`,
    circ(50, 50, 13, '#000') + star(4, 13, 4, '#7fd4ff'),
    circ(50, 50, 13, '#000') + star(5, 12, 5, '#ffd36b'),
    dot(12, '#ff7a59') + oval(50, 50, 13, 3.5, 'none', 'stroke="#fff" stroke-width="2"'),
  ],
];
