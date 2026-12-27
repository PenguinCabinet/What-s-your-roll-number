import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { calculateRanks, parseWeights } from '../lib/rank.js';

const last = parseWeights('阿部,あべ,1\n佐藤,さとう,2\n渡辺,わたなべ,1');
const first = parseWeights('葵,あおい,1\n花子,はなこ,1');

test('sorts by the combined reading; identical readings share a rank', () => {
  assert.deepEqual(calculateRanks('さとうはなこ', 3, last, first), [
    { rank: 1, mass: 0.25, cumulative: 0.25 },
    { rank: 2, mass: 0.5, cumulative: 0.75 },
    { rank: 3, mass: 0.25, cumulative: 1 },
  ]);
  const prefixLast = parseWeights('伊藤,いとう,1\n伊東田,いとうだ,1');
  const onlyFirst = parseWeights('花子,はなこ,1');
  assert.equal(calculateRanks('いとうはなこ', 2, prefixLast, onlyFirst)[1].mass, 0.5);
});

test('handles endpoints, a class of one, and large classes', () => {
  assert.equal(calculateRanks('あべあおい', 3, last, first)[0].mass, 1);
  assert.equal(calculateRanks('んはなこ', 3, last, first)[2].mass, 1);
  assert.equal(calculateRanks('さとうはなこ', 1, last, first)[0].mass, 1);
  const rows = calculateRanks('さとうはなこ', 1000, last, first);
  assert.ok(rows[499].mass > 0);
  assert.equal(rows.at(-1).cumulative, 1);
  assert.throws(() => calculateRanks('さとうはなこ', 2.5, last, first), RangeError);
});

test('bundled CSV files contain normalized weights for all source entries', async () => {
  for (const [name, expectedCount] of [['last_name.csv', 1998], ['first_name.csv', 184]]) {
    const rows = parseWeights(await readFile(new URL(`../data/${name}`, import.meta.url), 'utf8'));
    assert.equal(rows.length, expectedCount);
    assert.ok(Math.abs(rows.reduce((sum, row) => sum + row.weight, 0) - 1) < 1e-12);
  }
});

test('given-name weights preserve the aggregated observed counts', async () => {
  const rows = parseWeights(await readFile(new URL('../data/first_name.csv', import.meta.url), 'utf8'));
  assert.equal(rows.length, 184);
  assert.equal(new Set(rows.map(({ reading }) => reading)).size, rows.length);
  assert.ok(Math.abs(rows.find(({ reading }) => reading === 'さくら').weight - 417 / 7779) < 1e-12);
  assert.ok(Math.abs(rows.find(({ reading }) => reading === 'れん').weight - 398 / 7779) < 1e-12);
});
