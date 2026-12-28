# Read Words

Formerly called Word Forge (the repository, hostname and game slug keep that name).

An educational browser game that teaches kids to read English by its Latin building blocks:
**prefix + stem + suffix**. A Travel Schooling class: game slug `wordforge`, hostname
`https://wordforge.travelschooling.com` (sign in at the portal first).

The game is one file, `public/index.html` (markup, styles and logic), plus its installable
and offline layer (`manifest.webmanifest`, `sw.js`, `sw-policy.js`, `icons/`, `fonts/`). A
minimal Next.js shell around it provides what the class standard requires
(`travelschooling-portal/docs/class-standard.md`): the page-level login gate
(`src/proxy.ts`), the security headers (`next.config.ts`), and one deploy path.

## Play

Open `https://wordforge.travelschooling.com` signed in to the school portal. It was
previously published on GitHub Pages; that address now redirects here and releases
installed copies from their old service worker.

## Install it

Read Words is a Progressive Web App, so it can be installed like a normal app:

- **iPhone / iPad**: open it in Safari, then Share → *Add to Home Screen*
- **Android / Chromebook**: Chrome offers *Install* in the address bar or ⋮ menu
- **Desktop**: Chrome and Edge show an install icon in the address bar

Installed, it launches full-screen with no browser chrome, and **works with no internet
connection**: everything, fonts included, is served from the device. Offline, the last
cached copy of the game opens without the portal gate (nothing leaves the device, and XP
cannot be awarded offline); the worker only ever caches a real 200 copy of the page, never
the portal's login page.

A copy installed before the rename may keep the launcher label "Word Forge" until the
browser applies the updated manifest: Chrome asks the learner to accept the name change,
and other browsers may keep the old label until the app is reinstalled. Reinstalling shows
Read Words.

## Modes

The game opens on a **menu** with two groups, Play (Forge, Decode) and Look things up
(Lexicon, Flashcards, Stories). A lesson shows only its own controls: a Menu button, the
round and the score.

- **🔨 Forge**: build the word that matches a definition, one part at a time. Each mould says
  what it needs, its three tiles are the only choice on screen, and the strike joins the
  parts into the word as it is really spelled (`ad-` + `cap` + `-able` = ac·cept·able)
- **🔍 Decode**: pick the meaning of a highlighted word part
- **📚 Lexicon**: searchable reference of all 331 parts, with tappable prefix "family story" journeys
- **⚡ Flashcards**: flip-cards for prefixes, stems, suffixes, or the 1,000 taught words
- **📖 Stories**: word-history stories unlock every 3 correct answers

## Content
- 52 prefixes, 38 suffixes, 241 stems
- 1,000 taught words, shared by Forge, Decode and the word flashcards, and 21 held back
  because their breakdown is not sound or the word doesn't suit the class. Each taught word
  is checked against a dictionary with etymologies; sources and reasons are in
  `docs/vocab-audit.md`. `docs/word-reserve.json` holds 415 spare words that passed the
  source check but not yet the second reading

### How the pieces fit together

`PREFIXES`, `STEMS` and `SUFFIXES` (the lexicon) hold each part once: `[key, meaning,
example, spellings]`. `WORDS` holds one row per word and names its parts by key:

```
["acceptable","ad-","cap","-able","to + take + able to be","good enough to be accepted; satisfactory",true,"ac|cept|able","good enough to take to yourself"]
 word         prefix stem  suffix  one meaning per part     definition                                reviewed split          the step from parts to meaning
```

Every mode reads those lists, so **to add a word**, add its row (and any new part or
spelling to the lexicon) and its entry in `docs/vocab-audit.md`; Forge, Decode, the
flashcards and the counts pick it up. `tests/vocab-data.test.mjs` checks that the split
spells the word, that every part and spelling is in the lexicon, and that wrong choices
never share a meaning with the right one.

Forge and Decode each deal every taught word once before any repeats. The words already
graded are kept per learner on the device (`wordforge:seen:<mode>:<userId>`); losing that
list only means an earlier repeat.
- 107 "Aha!" etymology facts + 18 unlockable history stories

## Progress and XP

Unlocked stories are saved on the device and survive closing the game. Score and streak
are per-round and reset each time you start a mode, which is intended. Progress is stored
per browser, so it does not follow a child between devices.

XP goes through the portal kit (`public/kit.js`; all awards are fire-and-forget and the
portal caps them per event and per day):

| Event | When |
|---|---|
| `word_forged` | a correct forge, or a correct decode answer (a decode counts as a forged word; the seed has no separate event) |
| `story_unlocked` | a story unlocks (every third correct answer) |

Launcher tile: saved progress (`{ storiesUnlocked, correctTotal }`) stays in `localStorage`
as the working store, under `wordforge:progress:<userId>` (the session cookie's `sub`, `dev`
on localhost; an old unscoped `wordforge:progress` is claimed once by the first learner to
open the game on that browser, then removed). Each save is also published with
`kit.save()` through one serialized publisher (`public/kit.js`), with
`rev = correctTotal`, so the tile reads "N words forged · S of 18 stories" and a device with
fewer answers never lowers it. At start-up (one tracked operation with kit init, so Return
to Home Room waits for it) the server copy is max-merged into the game's counts and
published once, so existing progress reaches the tile with no play.

## Run it locally

```
npm install
npx playwright install chromium   # once, for npm run e2e
npm run dev                       # http://localhost:3000, mock kit, no portal session needed
npm run verify                    # typecheck, lint, Node tests, vitest
npm run e2e                       # production-mode gate check + development-mode game run
npm run build
```

On `localhost` the page gate lets everything through and `public/kit.js` returns a mock kit
that records awards on `window.__kitAwards` and saves on `window.__kitSaves` (keeping one
stored state in memory); the e2e reads them.

## Deploy

- **A push to `main` deploys production.** There is no staging; `*.vercel.app` preview
  URLs sit behind Vercel's deployment protection and cannot sign a learner in.
- **Vercel project `wordforge`** (team `scottmacscott-8212s-projects`): Root Directory `.`,
  Production Branch `main`; `vercel.json` sets `framework: nextjs`.
- **Environment:** `NEXT_PUBLIC_SUPABASE_URL` is required (the page gate verifies the
  portal session against its JWKS; without it the site answers 500 rather than looping to
  the login). `NEXT_PUBLIC_TS_KIT` is never set on Vercel.
- **DNS:** one record in Hostinger's DNS Zone Editor, `A wordforge 76.76.21.21`, already in
  place. Never create the subdomain through hPanel's Websites screen and never enable
  Hostinger CDN. `npm run dns:check` in the portal repo verifies all seven hosts.
- **CI:** `.github/workflows/verify.yml` runs the same steps as the shared `class-verify`
  workflow on every push and pull request, inlined: this repository is public and the
  portal is private, and GitHub does not let a public repository call a private
  repository's reusable workflow. Keep the steps in step with `class-verify.yml`.
- **GitHub Pages:** the `gh-pages` branch holds only a redirect stub (and a worker that
  unregisters itself); the Pages source points at it. `tools/pages-stub/cleanup.js` is the
  tested selection logic the stub inlines: it touches only Word Forge's own registration
  and caches on the shared `xrai-studio.github.io` origin.

## Files
- `public/index.html`: the complete game
- `public/manifest.webmanifest`, `public/sw.js`, `public/sw-policy.js`, `public/icons/`,
  `public/fonts/`: the installable/offline layer
- `public/kit.js`: the portal kit wrapper (mock on localhost)
- `word-forge-500-words.md`: the original word list with breakdowns (not served; superseded
  by the reviewed data in `public/index.html`)
- `docs/word-reserve.json`: spare words with their breakdown, not in the game yet (not served)
- `docs/vocab-audit.md`: which words are reviewed, their sources, and which are held back
- `Interesting Word Etymology Stories for Educational Games.md`: source research for the
  story content (not served)
- `macscott.json`: manifest that publishes the game to the MacScott showcase

## Notes for maintainers

The service worker fetches the page **network-first**, so a new deploy reaches installed
users on their next online load. Fonts and icons are cache-first. If you rename or add a
shell file, add it to `SHELL` in `sw.js` and bump `CACHE`.
