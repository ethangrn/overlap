'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

// the drawing files are plain browser scripts, so run them together the way the page does
const source = [
  'engine.js',
  'art.js',
  'themes.js',
  'motion.js',
  'pictures.js',
  'levels.js',
  'map.js',
]
  .map((f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8'))
  .join('\n');
const { levelSet, mapSvg, tileShape, boardStyle, PICS } = new Function(
  'module',
  `${source}\nreturn { levelSet, mapSvg, tileShape, boardStyle, PICS };`,
)(undefined);

test('all 100 levels have their own complete design', () => {
  const seen = new Set();
  for (let level = 1; level <= 100; level++) {
    const set = levelSet(level);
    assert.strictEqual(set.length, 4);
    for (const layer of set) {
      assert.strictEqual(new Set(layer).size, 6, `repeated picture on ${level}`);
      assert.ok(!/undefined|NaN/.test(layer.join('')), `broken picture on ${level}`);
    }
    seen.add(JSON.stringify(set));
  }
  assert.strictEqual(seen.size, 100);
});

test('every other level moves', () => {
  for (let level = 1; level <= 100; level++) {
    const moves = levelSet(level).flat().join('').includes('<animate');
    assert.strictEqual(moves, level % 2 === 0, `level ${level}`);
  }
});

test('no two moving levels move the same way', () => {
  const seen = new Map();
  for (let level = 2; level <= 100; level += 2) {
    const tags = levelSet(level)
      .flat()
      .join('')
      .match(/<animate[^>]*>/g);
    const how = [...new Set(tags.map((t) => t.replace(/ begin="[^"]*"/, '')))].sort().join('');
    assert.ok(!seen.has(how), `level ${level} moves like ${seen.get(how)}`);
    seen.set(how, level);
  }
});

test('no two levels share a background and border', () => {
  const seen = new Map();
  for (let level = 1; level <= 100; level++) {
    const set = levelSet(level);
    const shape = (set[0][0] + set[1][0]).replace(/#[0-9a-f]+/gi, '#');
    assert.ok(!seen.has(shape), `level ${level} looks like ${seen.get(shape)}`);
    seen.set(shape, level);
  }
});

test('each world has ten different pictures and ten tile shapes', () => {
  for (const world of PICS) assert.strictEqual(new Set(world.map((p) => p('#fff'))).size, 10);
  for (let w = 0; w < 10; w++) {
    const shapes = Array.from({ length: 10 }, (_, l) => tileShape(w * 10 + l + 1));
    assert.ok(new Set(shapes).size >= 8, `world ${w + 1} repeats tile shapes`);
  }
});

test('tiles only dance on moving levels', () => {
  for (let level = 1; level <= 100; level++) {
    if (level % 2) assert.strictEqual(boardStyle(level).dance, 0, `level ${level}`);
  }
});

test('the map draws cleanly and its scenery moves', () => {
  const map = mapSvg(37);
  assert.ok(!/undefined|NaN/.test(map));
  assert.ok(map.match(/<animate/g).length > 100);
});

test('the offline cache lists every file the page loads', () => {
  const read = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
  const cached = read('sw.js');
  const page = read('index.html') + read('game.js');
  for (const [, file] of page.matchAll(/(?:src="|href="|Audio\(')([\w-]+\.(?:js|css|mp3|png))/g)) {
    assert.ok(cached.includes(`'${file}'`), `${file} is not cached`);
  }
});
