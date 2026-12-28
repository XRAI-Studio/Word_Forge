# A clearer Forge and 1,000 words

Asked for on 2026-12-27: show the idea of forging better, group things so a lesson is not
crowded by things that belong elsewhere, and grow the shared Forge/Decode word list from 475
taught words to 500, then toward 1,000. Prefixes, suffixes and stems may grow to support it.

## What stays the same

One classic script in `public/index.html`; the three `__wfAward` calls and the two
`__wfAnswer` calls (one graded attempt per word); progress, stories (18) and the portal kit;
service worker and script versions (no page script changes, so no `CACHE` bump); no change to
the portal or its database. `TEACH_WORDS` stays the only list Forge, Decode and the word
flashcards draw from.

## 1. Data

- **Lexicon row** `[key, meaning, example, shapes]`. `shapes` lists every spelling the part
  takes inside our words (`ad-`: `ad ac af ap as at a`; `cap`: `cap cept ceiv ceit cip`).
- **Word row** gains two fields after `reviewed`:
  `[7] split`: the word cut into the shapes actually used, one per part, joined with `|`
  (`ac|cept|able`); `[8] picture`: one short plain sentence or phrase that leads from the
  parts to today's meaning.
- `literal` ([4]) becomes one gloss per part joined with ` + ` (`to + take + able to be`), so
  the game can line each gloss up with its part.
- Held-back words stay `reviewed:false` and are not taught.
- New combining forms such as `tele-`, `photo-`, `bio-`, `geo-` sit with the prefixes, which
  is where dictionaries list them.

Growing the list later means adding a word row plus its entry in `docs/vocab-audit.md`.

### Checking

Each new word is checked against Webster's Revised Unabridged Dictionary (1913, public
domain, with etymologies), and where that is silent or the word is modern, the Etymological
Wordnet (mined from Wiktionary) or MorphoLex. The audit file names the source and quotes it.
A word whose parts do not honestly lead to its meaning is left out.

### Tests (`tests/vocab-data.test.mjs`)

At least 500 taught words, no duplicates, every part in the lexicon, `split` joins to the
exact word, has one piece per part and every piece is a listed shape, every listed shape is
used, `literal` has one gloss per part and it is a sense of that part, every taught word has a picture
and an audit entry, every lexicon part is used by a taught word (or is a known exception),
text is safe for the inline handlers, and a blocklist keeps unsuitable words out.

## 2. Layout: one thing at a time

- **Menu screen** first: "Play" (Forge, Decode) and "Look things up" (Lexicon, Flashcards, Stories)
  as two separate groups.
- **Inside a mode** only a slim bar (Menu, mode name, round, score, streak) and the lesson.
  The five tabs and the tagline are gone from lessons. Return to Home Room stays reachable
  on every screen, below the lesson and apart from it.

## 3. Forge

1. **The order**: the definition, alone in its own panel.
2. **The anvil**: one to three moulds in reading order (a word such as `estate` or `order` is
   a stem alone and gets one mould). Each says what it needs in plain words (`to`), and is
   empty until filled.
3. **One choice at a time**: only the active mould's three tiles are shown ("Step 1 of 3 ·
   Pick the prefix that means *to*"). Picking moves on to the next empty mould; tapping a
   mould goes back to it. A tile's own meaning shows after it is placed, so the learner can
   compare it with what the mould needs and swap it before striking.
4. **Strike**: the parts slide together, a part that changes shape visibly changes
   (`ad-` to `ac`), and the finished word shows with each piece coloured and its meaning under it.
5. **How it works panel** after the strike: Parts, then Shape change (only if there is one),
   then Picture, then Today it means. A wrong strike marks which piece was wrong and what it means, then
   shows the right word forged.

**Grading boundary.** The first strike with every mould filled copies the learner's picks,
grades them once and reports that one answer before anything is animated or corrected. The
corrected word is drawn from the word row, never written back into the picks, so it cannot
earn an award, count as progress or change the reported answer; later strikes do nothing.
The browser test strikes a wrong word several times and checks one logged answer with the
learner's own parts, no award and an unchanged total.

Distractors never share a sense with the right part (the rule Decode already has).
Reduced motion skips the animation and shows the end state. Sound as today.

## 4. Decode

Highlights the piece as it is really spelled in the word (`ac` in `accept`, with "a shape of
ad-"), for every word, instead of falling back to the key in brackets. Same words as Forge.

## 5. No early repeats

Each mode deals words from a shuffled deck of all taught words and starts over only when the
deck runs out. The words already dealt are remembered per learner on the device
(`wordforge:seen:<mode>:<learner>`), guarded like the other storage; losing it only means a repeat.

## 6. Tests and release

Update `scripts/e2e.ts` for the menu, the steps and the new Forge at 375 x 667 in both
themes, for every taught word. `npm run verify`, `npm run e2e`. Preview as a private page with the mock
kit. A merge to `main` deploys the live site, so it waits for the owner's yes.
