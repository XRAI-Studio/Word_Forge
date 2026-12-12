import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// The game's data lives inline in public/index.html (one classic script, never split).
// Pull each data block out by its declaration and evaluate just those blocks.
const html = await readFile(new URL('../public/index.html', import.meta.url), 'utf8');
const audit = await readFile(new URL('../docs/vocab-audit.md', import.meta.url), 'utf8');

function block(start, end) {
  const i = html.indexOf(start);
  assert.ok(i >= 0, `missing ${start}`);
  const j = html.indexOf(end, i);
  assert.ok(j >= 0, `missing end of ${start}`);
  return html.slice(i, j + end.length);
}
const source = [
  block('const PREFIXES = [', '\n];'),
  block('const SUFFIXES = [', '\n];'),
  block('const STEMS = [', '\n];'),
  block('const WORDS = [', '\n];'),
  block('const TEACH_WORDS', ';'),
  block('const STORIES=[', '\n];'),
  block('const AHA={', '\n};'),
  block('const FAMILY_NOTES={', '\n};'),
  block('function decodeSenses(m){', '\n}'),
].join('\n');
const D = new Function(`${source}\nreturn { PREFIXES, SUFFIXES, STEMS, WORDS, TEACH_WORDS, STORIES, AHA, FAMILY_NOTES, decodeSenses };`)();

const wordsByKey = new Map(D.WORDS.map((w) => [w[0], w]));
const keys = (list) => new Set(list.map((x) => x[0]));
const reviewedInAudit = new Set([...audit.matchAll(/^## ([a-z]+)$/gm)].map((m) => m[1]));
const quarantined = audit.slice(audit.indexOf('## Quarantined'));
const quarantinedInAudit = new Set([...quarantined.matchAll(/^- ([a-z]+) —/gm)].map((m) => m[1]));

test('counts match the reviewed data set', () => {
  assert.equal(D.PREFIXES.length, 25);
  assert.equal(D.SUFFIXES.length, 25);
  assert.equal(D.STEMS.length, 132);
  assert.equal(D.WORDS.length, 500);
  assert.equal(D.STORIES.length, 18); // saved progress counts stories, so this must not move
  assert.equal(D.TEACH_WORDS.length, 475);
});

test('every word has the 7-field schema and only known parts', () => {
  const [prefixes, stems, suffixes] = [keys(D.PREFIXES), keys(D.STEMS), keys(D.SUFFIXES)];
  for (const w of D.WORDS) {
    assert.equal(w.length, 7, `${w[0]} schema`);
    assert.equal(typeof w[6], 'boolean', `${w[0]} reviewed flag`);
    if (w[1] !== null) assert.ok(prefixes.has(w[1]), `${w[0]} prefix ${w[1]}`);
    assert.ok(stems.has(w[2]), `${w[0]} stem ${w[2]}`);
    if (w[3] !== null) assert.ok(suffixes.has(w[3]), `${w[0]} suffix ${w[3]}`);
    for (const i of [4, 5]) assert.ok(w[i] && !w[i].endsWith('…'), `${w[0]} field ${i} is empty or truncated`);
  }
});

test('the reviewed flag matches docs/vocab-audit.md', () => {
  assert.equal(quarantinedInAudit.size, 25);
  assert.equal(reviewedInAudit.size, 475);
  for (const w of D.WORDS) {
    if (w[6]) assert.ok(reviewedInAudit.has(w[0]), `${w[0]} is marked reviewed but has no audit entry`);
    else assert.ok(quarantinedInAudit.has(w[0]), `${w[0]} is held back but not listed as quarantined`);
  }
});

test('teaching modes draw only reviewed words', () => {
  assert.ok(D.TEACH_WORDS.every((w) => w[6] === true));
  // Outside its own declaration, WORDS may be named only where TEACH_WORDS is built.
  const words = block('const WORDS = [', '\n];');
  const uses = html.replace(words, '').match(/(?<![\w.])WORDS\b/g) ?? [];
  const comments = html.replace(words, '').match(/stay in WORDS for reference/g) ?? [];
  assert.equal(uses.length - comments.length, 1, 'WORDS is used outside the TEACH_WORDS line');
  assert.match(html, /const TEACH_WORDS = WORDS\.filter\(w=>w\[6\]===true\);/);
});

test('held-back words keep kid-safe text', () => {
  assert.equal(wordsByKey.get('seduce')[5], 'to lead aside');
  assert.ok(!D.TEACH_WORDS.some((w) => w[0] === 'seduce'));
});

test('part meanings are safe inside the Decode onclick handler and the inline script', () => {
  for (const part of [...D.PREFIXES, ...D.STEMS, ...D.SUFFIXES]) {
    assert.doesNotMatch(part[1], /["'\\<>&`]/, `${part[0]} meaning has a character the handler does not escape`);
  }
  assert.doesNotMatch(source, /<\/script|<!--/i);
  assert.doesNotMatch(source, /\?\w|[,;]\?/, 'a lost character shows as ?');
});

test('every Aha! fact belongs to a word', () => {
  for (const key of Object.keys(D.AHA)) assert.ok(wordsByKey.has(key), `orphan fact: ${key}`);
});

test('the old false etymologies are gone', () => {
  assert.deepEqual(wordsByKey.get('accurate').slice(1, 4), ['ad-', 'cur', '-ate']);
  assert.deepEqual(wordsByKey.get('version').slice(1, 4), [null, 'vert', '-ion']);
  const text = JSON.stringify([D.WORDS, D.STORIES, D.AHA, D.FAMILY_NOTES]);
  assert.doesNotMatch(text, /run to/);
});

test('Decode always has three distinct wrong answers that share no sense with the right one', () => {
  const lists = { 1: D.PREFIXES, 2: D.STEMS, 3: D.SUFFIXES };
  for (const w of D.TEACH_WORDS) {
    for (const i of [1, 2, 3]) {
      if (!w[i]) continue;
      const list = lists[i];
      const right = list.find((x) => x[0] === w[i])[1];
      const rightSenses = new Set(D.decodeSenses(right));
      const wrong = new Set(list.filter((x) => x[0] !== w[i] && !D.decodeSenses(x[1]).some((t) => rightSenses.has(t))).map((x) => x[1]));
      assert.ok(wrong.size >= 3, `${w[i]} has only ${wrong.size} wrong answers`);
    }
  }
  assert.deepEqual(D.decodeSenses('state or quality of'), ['state', 'quality']);
  assert.deepEqual(D.decodeSenses('action or result of'), ['act', 'result']);
  assert.deepEqual(D.decodeSenses('backward'), ['back']);
});
