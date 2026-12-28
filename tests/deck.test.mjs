import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// The deck lives inline in public/index.html; evaluate just that block with a small word list.
const html = await readFile(new URL('../public/index.html', import.meta.url), 'utf8');
const start = html.indexOf('const seenWords=');
const source = html.slice(start, html.indexOf('/* ============ HOW A WORD IS BUILT', start));
assert.ok(start >= 0 && source.includes('function dealWord('), 'deck block found');

function deck({ store = {}, learner = 'kid', pick = (list) => list[0], broken = false } = {}) {
  const localStorage = {
    getItem: (k) => { if (broken) throw new Error('blocked'); return store[k] ?? null; },
    setItem: (k, v) => { if (broken) throw new Error('blocked'); store[k] = v; },
  };
  const words = ['a', 'b', 'c', 'd'].map((w) => [w]);
  const api = new Function('TEACH_WORDS', 'LEARNER', 'localStorage', 'pick', `${source}\nreturn { dealWord, markSeen };`)(words, learner, localStorage, pick);
  return (mode, n) => Array.from({ length: n }, () => { const w = api.dealWord(mode)[0]; api.markSeen(mode, w); return w; });
}

test('every pass deals each word once, and a new pass never opens on the word just graded', () => {
  for (const pick of [(l) => l[0], (l) => l[l.length - 1], (l) => l[Math.floor(Math.random() * l.length)]]) {
    const dealt = deck({ pick })('forge', 40);
    for (let i = 0; i < 40; i += 4) assert.deepEqual([...dealt.slice(i, i + 4)].sort(), ['a', 'b', 'c', 'd'], `pass ${i / 4 + 1}`);
    for (let i = 1; i < 40; i++) assert.notEqual(dealt[i], dealt[i - 1]);
  }
});

test('Forge and Decode keep separate decks, and a reload carries on where the learner stopped', () => {
  const store = {};
  const first = deck({ store });
  assert.deepEqual(first('forge', 2), ['a', 'b']);
  assert.deepEqual(first('decode', 1), ['a']);
  assert.deepEqual(deck({ store })('forge', 2), ['c', 'd']);
  assert.deepEqual(deck({ store, learner: 'other' })('forge', 1), ['a'], 'another learner has their own deck');
});

test('blocked or damaged storage only means an earlier repeat', () => {
  assert.deepEqual([...deck({ broken: true })('forge', 4)].sort(), ['a', 'b', 'c', 'd']);
  for (const bad of ['{', '5', '{"a":1}']) assert.equal(deck({ store: { 'wordforge:seen:forge:kid': bad } })('forge', 1)[0], 'a');
});
