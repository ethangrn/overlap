'use strict';
// the little pictures: ten for each world, drawn around 0,0 in a 20x20 box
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
// four more for each world, so every level can use a different mix
// prettier-ignore
const MORE = [
  [ // space: helmet, satellite, telescope, earth
    (c) => O(0, -1, 10, c) + R(-6, -5, 12, 8, D, 4) + O(-2.5, -2, 1.3, '#fff') + R(-7, 8, 14, 3, c, 1),
    (c) => R(-3, -4, 6, 8, c, 1) + R(-12, -3, 7, 6, c) + R(5, -3, 7, 6, c) + S('M-8.5 -3V3M8.5 -3V3', D, 1) + S('M0 -4V-9', c, 1.5) + O(0, -10, 1.8, c),
    (c) => PA('M-11 0L7 -10L11 -4L-7 4Z', c) + S('M-1 1L-7 11M-1 1L6 11M-1 1V11', c, 2),
    (c) => O(0, 0, 10, c) + PA('M-6 -6Q0 -9 3 -4Q-1 -2 -3 1Q-8 0 -6 -6ZM2 2Q8 0 8 4Q5 9 2 7Z', D),
  ],
  [ // monsters: slime, spider, pumpkin, three eyes
    (c) => PA('M-11 9Q-11 -10 0 -10T11 9Q8 6 5 9Q2 12 -1 9Q-4 6 -6 9Q-8 12 -11 9Z', c) + O(-3, -2, 2, D) + O(4, -1, 2.8, D),
    (c) => O(0, 1, 6, c) + S('M-5 -2L-10 -8L-11 -3M5 -2L10 -8L11 -3M-6 3L-11 4L-10 10M6 3L11 4L10 10', c, 2) + O(-2, 0, 1.4, D) + O(2, 0, 1.4, D),
    (c) => `<ellipse cx="0" cy="2" rx="11" ry="9" fill="${c}"/>` + S('M0 -7L2 -11', c, 3) + PA('M-7 -1L-3 -4L-2 1ZM7 -1L3 -4L2 1ZM-6 5L-3 4L-1 7L1 4L3 7L6 5Q0 12 -6 5Z', D),
    (c) => R(-11, -7, 22, 15, c, 7) + [-6, 0, 6].map((x) => O(x, -1, 2.6, '#fff') + O(x, -1, 1.2, D)).join(''),
  ],
  [ // ice: mitten, igloo, ice cube, skate
    (c) => PA('M-5 5V-6Q-5 -11 1 -11T7 -6V5ZM-5 0Q-11 -5 -10 0Q-9 4 -5 5Z', c) + R(-6, 6, 14, 4, c, 1),
    (c) => PA('M-11 8A11 14 0 0 1 11 8Z', c) + PA('M-4 8V4A4 4 0 0 1 4 4V8Z', D) + S('M-9 1H9M-6 -4H6', D, 1),
    (c) => PA('M0 -11L10 -5V6L0 11L-10 6V-5Z', c) + S('M-10 -5L0 0L10 -5M0 0V11', D, 1.3),
    (c) => PA('M-7 -10H0V-2L9 0Q11 2 9 5H-7Z', c) + S('M-9 10H10M-4 5V10M5 5V10', c, 2),
  ],
  [ // night city: moon window, headphones, note, gem
    (c) => R(-9, -10, 18, 20, c, 2) + S('M0 -10V10M-9 0H9', D, 2) + O(4.5, -5, 2.5, D),
    (c) => S('M-8 3V-1A8 9 0 0 1 8 -1V3', c, 3) + R(-11, 0, 6, 10, c, 2.5) + R(5, 0, 6, 10, c, 2.5),
    (c) => O(-5, 7, 4, c) + O(6, 4, 4, c) + S('M-1.5 7V-8L9.5 -11V4', c, 2.4),
    (c) => PA('M-6 -9H6L11 -2L0 11L-11 -2Z', c) + S('M-11 -2H11M-4 -2L0 11L4 -2L0 -9Z', D, 1),
  ],
  [ // mars: dish, crater, footprint, drill
    (c) => PA('M-10 -6A11 11 0 0 0 6 8Z', c) + S('M-2 2L5 -6M-2 4V11M-7 11H3', c, 2) + O(6, -7, 2.2, c),
    (c) => `<ellipse cx="0" cy="3" rx="12" ry="7" fill="${c}"/><ellipse cx="0" cy="3" rx="7" ry="3.5" fill="${D}"/>` + O(-4, -7, 2, c) + O(5, -9, 1.4, c),
    (c) => `<ellipse cx="0" cy="4" rx="6" ry="7" fill="${c}"/>` + [[-7, -4], [-3, -8], [2, -9], [7, -6]].map(([x, y]) => O(x, y, 2.3, c)).join(''),
    (c) => R(-7, -11, 14, 8, c, 2) + PA('M-6 -2H6L0 12Z', c) + S('M-4 2L4 0M-3 6L2 5', D, 1.4),
  ],
  [ // fiery hell: volcano, torch, lava eye, meteor crown
    (c) => PA('M-12 10L-4 -4H4L12 10Z', c) + O(-2, -8, 2.5, c) + O(3, -10, 1.8, c) + S('M-1 -4L-3 4M2 -4L4 2', D, 1.5),
    (c) => PA('M-4 1H4L2 11H-2Z', c) + PA('M0 -11Q8 -4 4 1H-4Q-8 -4 0 -11Z', c) + S('M0 -6V-2', D, 2),
    (c) => PA('M-12 0Q0 -11 12 0Q0 11 -12 0Z', c) + `<ellipse rx="2.5" ry="6" fill="${D}"/>`,
    (c) => PA('M-10 8L-12 -8L-6 -1L-3 -11L1 -2L6 -9L7 0L12 -5L10 8Z', c) + S('M-9 4H9', D, 1.6),
  ],
  [ // alien jungle: frog, snake, flytrap, fern
    (c) => `<ellipse cx="0" cy="3" rx="11" ry="8" fill="${c}"/>` + O(-6, -5, 4, c) + O(6, -5, 4, c) + O(-6, -5, 1.6, D) + O(6, -5, 1.6, D) + S('M-6 4Q0 8 6 4', D, 1.6),
    (c) => S('M-9 9Q9 10 4 3T-4 -2Q-8 -9 3 -8', c, 4) + O(5, -8, 3.5, c) + O(6, -9, 1, D),
    (c) => PA('M-11 -3Q0 -15 11 -3L7 -4L4 -1L0 -5L-4 -1L-7 -4ZM-11 1Q0 13 11 1L7 2L4 -1L0 3L-4 -1L-7 2Z', c) + S('M0 7V12', c, 2.5),
    (c) => S('M0 11V-11M0 -6L-6 -9M0 -6L6 -9M0 0L-9 -3M0 0L9 -3M0 6L-7 3M0 6L7 3', c, 2.4),
  ],
  [ // robot factory: bulb, magnet, screw, gauge
    (c) => O(0, -3, 8, c) + R(-4, 4, 8, 7, c, 1) + S('M-4 7H4M-3 -3L0 1L3 -3', D, 1.4),
    (c) => PA('M-10 -10H-4V1A4 4 0 0 0 4 1V-10H10V1A10 10 0 0 1 -10 1Z', c) + S('M-10 -5H-4M4 -5H10', D, 1.6),
    (c) => R(-8, -11, 16, 6, c, 2) + PA('M-4 -5H4V7L0 12L-4 7Z', c) + S('M-4 -1L4 -3M-4 3L4 1M-4 7L4 5', D, 1.2),
    (c) => PA('M-11 7A11 11 0 0 1 11 7Z', c) + S('M0 5L5 -1', D, 2) + O(0, 5, 2, D) + R(-11, 8, 22, 3, c),
  ],
  [ // sky kingdom: rainbow, kite, castle, bird
    (c) => S('M-11 7A11 11 0 0 1 11 7M-6 7A6 6 0 0 1 6 7', c, 3) + O(0, 6, 2, c),
    (c) => PA('M0 -12L8 -3L0 7L-8 -3Z', c) + S('M0 -12V7M-8 -3H8', D, 1) + S('M0 7Q4 9 1 11', c, 1.4),
    (c) => PA('M-11 10V-8H-7V-5H-4V-8H-2V-2H2V-8H4V-5H7V-8H11V10Z', c) + PA('M-3 10V5A3 3 0 0 1 3 5V10Z', D),
    (c) => PA('M-12 -6Q-4 -9 0 0Q4 -9 12 -6Q6 -3 5 3Q2 2 0 9Q-2 2 -5 3Q-6 -3 -12 -6Z', c),
  ],
  [ // black hole: saturn, atom, void eye, cross star
    (c) => O(0, 0, 6, c) + `<ellipse rx="12" ry="3.5" fill="none" stroke="${c}" stroke-width="2" transform="rotate(20)"/>`,
    (c) => O(0, 0, 3, c) + [0, 60, 120].map((a) => `<ellipse rx="11" ry="4" fill="none" stroke="${c}" stroke-width="1.8" transform="rotate(${a})"/>`).join(''),
    (c) => ring(0, 0, 10, c, 3) + O(0, 0, 5, c) + O(1.5, -1.5, 2, D),
    (c) => PA('M0 -12Q1 -1 12 0Q1 1 0 12Q-1 1 -12 0Q-1 -1 0 -12Z', c) + O(0, 0, 2.5, D),
  ],
];
MORE.forEach((extra, w) => PICS[w].push(...extra));
