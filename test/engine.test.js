'use strict';
const test = require('node:test');
const assert = require('node:assert');
const E = require('../engine.js');

const levels = Array.from({ length: 100 }, (_, i) => i + 1);

test('every dealt board can be cleared and has no twin tiles', () => {
  for (const level of levels) {
    for (let round = 0; round < 20; round++) {
      const tiles = E.deal(level);
      assert.strictEqual(tiles.length, E.cfg(level).n);
      assert.strictEqual(new Set(tiles.map(String)).size, tiles.length, `twins on ${level}`);
      for (let l = 0; l < E.LAYERS; l++) {
        const count = {};
        for (const t of tiles) if (t[l] >= 0) count[t[l]] = (count[t[l]] || 0) + 1;
        assert.ok(
          Object.values(count).every((n) => n % 2 === 0),
          `odd count on ${level}`,
        );
      }
    }
  }
});

test('match clears only what two tiles share', () => {
  const a = [1, 2, 3, -1];
  const b = [1, 5, 3, -1];
  assert.deepStrictEqual(E.match(a, b), [0, 2]);
  assert.deepStrictEqual(a, [-1, 2, -1, -1]);
  assert.deepStrictEqual(b, [-1, 5, -1, -1]);
});

test('a missing or damaged save starts a fresh game', () => {
  for (const saved of [null, 'junk', 7, {}, { level: -3, tiles: [] }, { play: 1e9 }]) {
    const s = E.restore(saved);
    assert.strictEqual(s.level, 1);
    assert.strictEqual(s.tiles.length, 30);
    assert.ok(s.play < E.SKIP_EVERY);
  }
});

test('a good save comes back as it was', () => {
  const tiles = E.deal(7);
  const saved = { level: 7, combo: 3, best: 9, skips: 2, play: 100, sel: 4, tiles };
  assert.deepStrictEqual(E.restore(saved), saved);
});

test('closing right after clearing a level moves on to the next', () => {
  const tiles = E.deal(3).map(() => [-1, -1, -1, -1]);
  assert.strictEqual(E.restore({ level: 3, tiles }).level, 4);
});
