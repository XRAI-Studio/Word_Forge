import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// The game's data lives inline in public/index.html (one classic script, never split).
// Pull each data block out by its declaration and evaluate just those blocks.
const html = await readFile(new URL('../public/index.html', import.meta.url), 'utf8');
const reserve = JSON.parse(await readFile(new URL('../docs/word-reserve.json', import.meta.url), 'utf8'));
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
  block('const SAME_SENSE={', '};'),
  block('function decodeSenses(m){', '\n}'),
  block('const LISTS={', '};'),
  block('function rivals(', '\n}'),
  block('const bare=', ';'),
  'function meaningOf(list,key){ return list.find((x)=>x[0]===key)[1]; }',
  block('function partsOf(w){', '\n}'),
].join('\n');
const D = new Function(`${source}\nreturn { PREFIXES, SUFFIXES, STEMS, WORDS, TEACH_WORDS, STORIES, AHA, FAMILY_NOTES, decodeSenses, rivals, bare, partsOf };`)();

const wordsByKey = new Map(D.WORDS.map((w) => [w[0], w]));
const keys = (list) => new Set(list.map((x) => x[0]));
const reviewedInAudit = new Set([...audit.matchAll(/^## ([a-z]+)$/gm)].map((m) => m[1]));
const quarantined = audit.slice(audit.indexOf('## Quarantined'));
const quarantinedInAudit = new Set([...quarantined.matchAll(/^- ([a-z]+) —/gm)].map((m) => m[1]));

test('counts match the reviewed data set', () => {
  assert.equal(D.PREFIXES.length, 52);
  assert.equal(D.SUFFIXES.length, 38);
  assert.equal(D.STEMS.length, 241);
  assert.equal(D.WORDS.length, 1021);
  assert.equal(D.STORIES.length, 18); // saved progress counts stories, so this must not move
  assert.equal(D.TEACH_WORDS.length, 1000);
});

test('no word and no part is listed twice', () => {
  for (const list of [D.WORDS, D.PREFIXES, D.STEMS, D.SUFFIXES]) assert.equal(keys(list).size, list.length);
});

test('taught words have 9 fields, held-back words 7, and all use only known parts', () => {
  const [prefixes, stems, suffixes] = [keys(D.PREFIXES), keys(D.STEMS), keys(D.SUFFIXES)];
  for (const w of D.WORDS) {
    assert.match(w[0], /^[a-z]+$/, `${w[0]} is one lowercase word`);
    assert.equal(typeof w[6], 'boolean', `${w[0]} reviewed flag`);
    assert.equal(w.length, w[6] ? 9 : 7, `${w[0]} schema`);
    if (w[1] !== null) assert.ok(prefixes.has(w[1]), `${w[0]} prefix ${w[1]}`);
    assert.ok(stems.has(w[2]), `${w[0]} stem ${w[2]}`);
    if (w[3] !== null) assert.ok(suffixes.has(w[3]), `${w[0]} suffix ${w[3]}`);
    for (const i of [4, 5, ...(w[6] ? [7, 8] : [])]) {
      assert.ok(w[i] && w[i] === w[i].trim() && !w[i].endsWith('…'), `${w[0]} field ${i} is empty or truncated`);
    }
  }
});

test('the split of every taught word spells the word, one piece and one meaning per part', () => {
  for (const w of D.TEACH_WORDS) {
    const count = [w[1], w[2], w[3]].filter(Boolean).length;
    assert.equal(w[7].replaceAll('|', ''), w[0], `${w[0]} split`);
    assert.equal(w[7].split('|').length, count, `${w[0]} pieces`);
    assert.ok(w[7].split('|').every(Boolean), `${w[0]} has an empty piece`);
    assert.equal(w[4].split(' + ').length, count, `${w[0]} meanings`);
  }
});

test('the lexicon lists every spelling a part takes in the taught words, and no others', () => {
  const used = new Map();
  for (const w of D.TEACH_WORDS) {
    for (const p of D.partsOf(w)) {
      const id = `${p.type} ${p.key}`;
      used.set(id, (used.get(id) ?? new Set()).add(p.piece));
    }
  }
  const unused = [];
  for (const [type, list] of [['prefix', D.PREFIXES], ['stem', D.STEMS], ['suffix', D.SUFFIXES]]) {
    for (const x of list) {
      const real = used.get(`${type} ${x[0]}`);
      if (!real) { unused.push(x[0]); continue; }
      assert.deepEqual(new Set(x[3].split(' ')), real, `${x[0]} spellings`);
    }
  }
  assert.deepEqual(unused.sort(), ['bene', 'intra-', 'vol'], 'parts no taught word uses');
});

test('what a part means in a word comes from its lexicon meaning', () => {
  // "able to (be)" may read "able to" or "able to be"; "act of" and "act" are the same sense.
  const loose = [];
  for (const w of D.TEACH_WORDS) {
    for (const p of D.partsOf(w)) {
      const senses = p.meaning.split(/[;,]|\bor\b/).flatMap((x) => [x.trim().replace(/[()]/g, ''), x.replace(/\(.*?\)/g, '').trim()]);
      if (!senses.some((x) => x === p.gloss || x.replace(/ of$/, '') === p.gloss || `${x} of` === p.gloss)) loose.push(`${w[0]}: ${p.key} "${p.gloss}" (${p.meaning})`);
    }
  }
  assert.deepEqual(loose, []);
});

test('the reviewed flag matches docs/vocab-audit.md', () => {
  assert.equal(quarantinedInAudit.size, 21);
  assert.equal(reviewedInAudit.size, 1000);
  for (const w of D.WORDS) {
    if (w[6]) assert.ok(reviewedInAudit.has(w[0]), `${w[0]} is marked reviewed but has no audit entry`);
    else assert.ok(quarantinedInAudit.has(w[0]), `${w[0]} is held back but not listed as quarantined`);
  }
});

test('the spare words are not in the game yet', () => {
  assert.ok(reserve.length > 0);
  assert.equal(new Set(reserve.map((x) => x.word)).size, reserve.length);
  for (const x of reserve) assert.ok(!wordsByKey.has(x.word), `${x.word} is already in WORDS`);
});

test('teaching modes draw only reviewed words', () => {
  assert.ok(D.TEACH_WORDS.every((w) => w[6] === true));
  // Outside its own declaration, WORDS may be named only where TEACH_WORDS is built.
  const words = block('const WORDS = [', '\n];');
  const code = html.replace(words, '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  const uses = code.match(/(?<![\w.])WORDS\b/g) ?? [];
  assert.equal(uses.length, 1, 'WORDS is used outside the TEACH_WORDS line');
  assert.match(html, /const TEACH_WORDS = WORDS\.filter\(w=>w\[6\]===true\);/);
});

test('held-back words keep kid-safe text', () => {
  assert.equal(wordsByKey.get('seduce')[5], 'to lead aside');
  const heldBack = ['seduce', 'intercourse', 'pervert', 'torture', 'revolver', 'corporal'];
  for (const word of heldBack) assert.ok(!D.TEACH_WORDS.some((w) => w[0] === word), word);
});

test('part meanings are safe inside the Decode onclick handler and the inline script', () => {
  for (const part of [...D.PREFIXES, ...D.STEMS, ...D.SUFFIXES]) {
    assert.doesNotMatch(part[1], /["'\\<>&`]/, `${part[0]} meaning has a character the handler does not escape`);
  }
  for (const w of D.WORDS) {
    for (const x of w) if (typeof x === 'string') assert.doesNotMatch(x, /[\\<>&`]/, `${w[0]} has a character that is not safe in the page`);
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

test('wrong choices never share a sense with the right one: three in Decode, two in Forge', () => {
  for (const w of D.TEACH_WORDS) {
    for (const p of D.partsOf(w)) {
      const decode = D.rivals(p.type, p.key);
      const right = new Set(D.decodeSenses(p.meaning));
      assert.ok(decode.every((x) => !D.decodeSenses(x[1]).some((t) => right.has(t))), `${w[0]}: ${p.key}`);
      assert.ok(new Set(decode.map((x) => x[1])).size >= 3, `${p.key} has too few wrong answers in Decode`);
      const forge = D.rivals(p.type, p.key, p.gloss);
      const needed = new Set([...right, ...D.decodeSenses(p.gloss)]);
      assert.ok(forge.every((x) => !D.decodeSenses(x[1]).some((t) => needed.has(t))), `${w[0]}: ${p.key} in Forge`);
      assert.ok(forge.length >= 2, `${p.key} has too few wrong tiles in Forge`);
    }
  }
  assert.deepEqual(D.decodeSenses('state or quality of'), ['quality', 'quality'] /* near twins count as one sense */);
  assert.deepEqual(D.decodeSenses('action or result of'), ['act', 'result']);
  assert.deepEqual(D.decodeSenses('backward'), ['back']);
});
