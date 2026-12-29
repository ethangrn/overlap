'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

// the drawing files are plain browser scripts, so run them together the way the page does
const source = ['engine.js', 'art.js', 'themes.js', 'levels.js']
  .map((f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8'))
  .join('\n');
const levelSet = new Function('module', `${source}\nreturn levelSet;`)(undefined);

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

test('the offline cache lists every file the page loads', () => {
  const read = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
  const cached = read('sw.js');
  const page = read('index.html') + read('game.js');
  for (const [, file] of page.matchAll(/(?:src="|href="|Audio\(')([\w-]+\.(?:js|css|mp3|png))/g)) {
    assert.ok(cached.includes(`'${file}'`), `${file} is not cached`);
  }
});
