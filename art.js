'use strict';
// small SVG drawing helpers shared by the tile designs and the map
const rect = (x, y, w, h, f, r = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const circ = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const poly = (p, f, extra = '') => `<polygon points="${p}" fill="${f}" ${extra}/>`;
const line = (d, c, w) =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
const rot = (n, v, off = 0) =>
  range(n)
    .map((i) => `<g transform="rotate(${(i * 360) / n + off} 50 50)">${v}</g>`)
    .join('');
const ring = (x, y, r, c, w, more = '') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" ${more}/>`;
