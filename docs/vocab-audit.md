# Word Forge vocabulary audit

> Copied from the Neology repository (Word Forge v3), where the review was done. In this
> repository the flag is the seventh field of each `WORDS` record in `public/index.html`, and
> `tests/vocab-data.test.mjs` checks it. The `scripts/review-status.mjs` mentioned below lives
> in Neology.

Since 2026-12-27 each taught word also carries its real pieces (`ac|cept`) and a short picture line in
`public/index.html`, and the `literal` there has one meaning per part; the `literal` quoted in the older
records below is the wording at review time.

Only the entries with a `## word` section below are marked `reviewed:true`. Words listed under **Quarantined** are held back on purpose, with a reason. All other records stay in the runtime lexicon data for preservation, but Forge, Decode, and the word Flashcards deck do not teach them. `node scripts/review-status.mjs` shows current progress.

The first six entries were reviewed on 2026-07-20 against the Online Etymology Dictionary. From 2026-10-07, words are reviewed in stem-family batches against Wiktionary, because Etymonline blocks automated lookups. Each English entry is cited, plus the Latin entry where the English page stops before the root. The quoted phrases come from the fetched page text.

## accurate

- Record: `{prefix:"ad-", stem:"cur", suffix:"-ate", literal:"to care for + having", definition:"correct in all details; exact"}`
- Review: corrected the source's false `curr`/“run” decomposition and completed its truncated definition.
- Reference: Online Etymology Dictionary, [accurate](https://www.etymonline.com/word/accurate) — Latin *accurare* “take care of,” from *ad* + *curare*.
- Reference (re-verified 2026-10-07): Wiktionary (Latin), [accuro](https://en.wiktionary.org/wiki/accuro#Latin) — *accūrō* = *ad-* "to, towards, at" + *cūrō* "care for": "to take care of, do something with care"; [accuratus](https://en.wiktionary.org/wiki/accuratus#Latin) — "prepared with care".

## container

- Record: `{prefix:"con-", stem:"ten", suffix:"-er", literal:"with hold + that which", definition:"an object used to hold or transport things"}`
- Review: completed the truncated definition and confirmed the `con-` + `ten` family. The shared `-er` gloss was widened to "one who; that which; more" because this word names a thing (Wiktionary [-er](https://en.wiktionary.org/wiki/-er#English): "a person or thing that does an action").
- Reference: Online Etymology Dictionary, [container](https://www.etymonline.com/word/container) and its linked *contain* entry — Latin *continere*, “hold together, enclose.”
- Reference (re-verified 2026-10-07): Wiktionary, [container](https://en.wiktionary.org/wiki/container#English) — equivalent to *contain* + *-er*; [contain](https://en.wiktionary.org/wiki/contain#English) — from Latin *continēre* "to hold or keep together, comprise, contain", *con-* + *teneō* "to hold".

## evolution

- Record: `{prefix:"ex-", stem:"volv", suffix:"-ion", literal:"out of roll + act of", definition:"the gradual development of something, especially from a simpler to a more complex form"}`
- Review: completed the truncated definition and confirmed the “unrolling” origin.
- Reference: Online Etymology Dictionary, [evolution](https://www.etymonline.com/word/evolution) — Latin *evolutio*, “unrolling,” from *evolvere*.
- Reference (re-verified 2026-10-07): Wiktionary, [evolution](https://en.wiktionary.org/wiki/evolution#English) — from Latin *ēvolūtiō* "the act of unrolling, unfolding or opening", from *ēvolvō* "unroll, unfold", from *ex* + *volvō* "roll".

## sensor

- Record: `{prefix:null, stem:"sens", suffix:"-or", literal:"feel + that which", definition:"a device that detects or measures a physical property and records, indicates, or responds to it"}`
- Review: completed the truncated device definition and confirmed the sense/perception family.
- Reference: Online Etymology Dictionary, [sensor](https://www.etymonline.com/word/sensor) — a device giving a signal about physical activity, related to *sensory* and *sense*.
- Reference (re-verified 2026-10-07): Wiktionary, [sensor](https://en.wiktionary.org/wiki/sensor#English) — formed (1925–30) from Latin *sentiō* "to feel" + *-tor*; surface analysis *sense* + *-or*.

## infection

- Record: `{prefix:"in-", stem:"fac", suffix:"-ion", literal:"into make + act of", definition:"the invasion and growth of harmful microorganisms in the body"}`
- Review: replaced the irrelevant phonetics gloss with the common disease sense; confirmed the Latin *inficere* family.
- Reference: Online Etymology Dictionary, [infection](https://www.etymonline.com/word/infection) — “infectious disease; contaminated condition,” from Latin *infectio*/*inficere*.
- Reference (re-verified 2026-10-07): Wiktionary, [infection](https://en.wiktionary.org/wiki/infection#English) — from Late Latin *īnfectiō*; [inficio](https://en.wiktionary.org/wiki/inficio#Latin) — *īnficiō* = *in-* "in, at, on" + *faciō* "to perform, do".

## version

- Record: `{prefix:null, stem:"vert", suffix:"-ion", literal:"turn + act of", definition:"a particular form of something that differs from other forms"}`
- Review: corrected the source's false `ver`/“true” mapping to the `vers`/`vert` “turn” family and clarified the definition.
- Reference: Online Etymology Dictionary, [version](https://www.etymonline.com/word/version) — Medieval Latin *versio*, “a turning; a translation,” from Latin *vertere*, “to turn.”
- Reference (re-verified 2026-10-07): Wiktionary, [version](https://en.wiktionary.org/wiki/version#English) — from Medieval Latin *versiō*, from *vertō* "to turn"; [versio](https://en.wiktionary.org/wiki/versio#Latin) — "a turning, change, version; translation".

## accept

- Record: `{prefix:"ad-", stem:"cap", suffix:null, literal:"to take", definition:"to receive something offered, or agree to it"}`
- Review: Confirmed `ad-` + `cap`; replaced the narrow "hold as true" gloss with the main sense.
- Reference: Wiktionary, [accept](https://en.wiktionary.org/wiki/accept#English) — from Latin *acceptāre* "receive", frequentative of *accipiō*, formed from *ad-* + *capiō* "to take".

## acceptable

- Record: `{prefix:"ad-", stem:"cap", suffix:"-able", literal:"to take + able to be", definition:"good enough to be accepted; satisfactory"}`
- Review: Confirmed as *accept* + *-able*; clarified the definition.
- Reference: Wiktionary, [acceptable](https://en.wiktionary.org/wiki/acceptable#English) — from Late Latin *acceptābilis* "worthy of acceptance"; morphologically *accept* + *-able*.

## capable

- Record: `{prefix:null, stem:"cap", suffix:"-able", literal:"take + able to", definition:"having the ability to do something"}`
- Review: Confirmed `cap` + `-able`; replaced the obscure "possibly accepting or permitting" gloss.
- Reference: Wiktionary, [capable](https://en.wiktionary.org/wiki/capable#English) — from Late Latin *capābilis*.
- Reference: Wiktionary (Latin), [capabilis](https://en.wiktionary.org/wiki/capabilis#Latin) — *capābilis* = *capiō* "to hold, to contain, to take" + *-ābilis* "-able".

## capture

- Record: `{prefix:null, stem:"cap", suffix:"-ure", literal:"take + process of", definition:"the act of taking or seizing something by force"}`
- Review: Confirmed `cap` + `-ure`; replaced the legal "dispossessing an owner" gloss.
- Reference: Wiktionary, [capture](https://en.wiktionary.org/wiki/capture#English) — from Latin *captūra*.
- Reference: Wiktionary (Latin), [captura](https://en.wiktionary.org/wiki/captura#Latin) — *captūra* = *capiō* "capture, seize, take" + *-tūra*.

## concept

- Record: `{prefix:"con-", stem:"cap", suffix:null, literal:"with take", definition:"an abstract or general idea"}`
- Review: Confirmed `con-` + `cap` and shortened the definition.
- Reference: Wiktionary, [concept](https://en.wiktionary.org/wiki/concept#English) — from Latin *conceptus* "a thought, purpose, also a conceiving", from *concipiō* "to take in, conceive".
- Reference: Wiktionary (Latin), [concipio](https://en.wiktionary.org/wiki/concipio#Latin) — *concipiō* = *con-* + *capiō* "take".

## deception

- Record: `{prefix:"de-", stem:"cap", suffix:"-ion", literal:"down take + act of", definition:"the act of tricking someone into believing something untrue"}`
- Review: Confirmed `de-` + `cap` + `-ion`; replaced the stage-magic "illusory feat" gloss.
- Reference: Wiktionary, [deception](https://en.wiktionary.org/wiki/deception#English) — from Latin *dēcipiō* "to deceive".
- Reference: Wiktionary (Latin), [decipio](https://en.wiktionary.org/wiki/decipio#Latin) — *dēcipiō* = *dē-* + *capiō* "capture, take".

## except

- Record: `{prefix:"ex-", stem:"cap", suffix:null, literal:"out of take", definition:"not including; other than"}`
- Review: Confirmed `ex-` + `cap`; replaced the rare "take exception to" sense with the everyday one.
- Reference: Wiktionary, [except](https://en.wiktionary.org/wiki/except#English) — from Middle French *excepter*, from Latin *exceptus*.
- Reference: Wiktionary (Latin), [excipio](https://en.wiktionary.org/wiki/excipio#Latin) — *excipiō* = *ex-* + *capiō* "take".

## exception

- Record: `{prefix:"ex-", stem:"cap", suffix:"-ion", literal:"out of take + act of", definition:"something that is left out of a general rule or group"}`
- Review: Confirmed `ex-` + `cap` + `-ion`; replaced "a deliberate act of omission".
- Reference: Wiktionary, [exception](https://en.wiktionary.org/wiki/exception#English) — ultimately from Latin *exceptiō*; equivalent to *except* + *-ion*.
- Reference: Wiktionary (Latin), [excipio](https://en.wiktionary.org/wiki/excipio#Latin) — *excipiō* = *ex-* + *capiō* "take".

## incapable

- Record: `{prefix:"in-", stem:"cap", suffix:"-able", literal:"not take + able to", definition:"not able to do something"}`
- Review: Confirmed `in-` (not) + *capable*; removed the dictionary usage note from the definition.
- Reference: Wiktionary, [incapable](https://en.wiktionary.org/wiki/incapable#English) — from Middle French *incapable*, equivalent to *in-* (not) + *capable*.

## intercept

- Record: `{prefix:"inter-", stem:"cap", suffix:null, literal:"between take", definition:"to stop or catch something on its way to somewhere else"}`
- Review: Confirmed `inter-` + `cap`; expanded the terse definition.
- Reference: Wiktionary, [intercept](https://en.wiktionary.org/wiki/intercept#English) — from Latin *interceptum*, past participle of *intercipiō*.
- Reference: Wiktionary (Latin), [intercipio](https://en.wiktionary.org/wiki/intercipio#Latin) — *intercipiō* = *inter-* + *capiō*.

## occupation

- Record: `{prefix:"ob-", stem:"cap", suffix:"-ion", literal:"against take + act of", definition:"a person's job or profession"}`
- Review: Confirmed `ob-` + `cap` + `-ion`. Latin *occupō* is built on the root of *capiō* rather than being a direct compound, which still fits the `cap` family. Chose the job sense, which learners meet first.
- Reference: Wiktionary, [occupation](https://en.wiktionary.org/wiki/occupation#English) — from Latin *occupātiō*, from *occupō* "occupy, seize".
- Reference: Wiktionary (Latin), [occupo](https://en.wiktionary.org/wiki/occupo#Latin) — from *ob-* and the root of *capiō* "capture, seize".

## perception

- Record: `{prefix:"per-", stem:"cap", suffix:"-ion", literal:"through take + act of", definition:"the ability to notice and understand things through the senses"}`
- Review: Confirmed `per-` + `cap` + `-ion`; replaced the circular "process of perceiving".
- Reference: Wiktionary, [perception](https://en.wiktionary.org/wiki/perception#English) — from Latin *perceptiō* "a receiving or collecting, perception, comprehension", from *percipiō* "to perceive, observe".
- Reference: Wiktionary (Latin), [percipio](https://en.wiktionary.org/wiki/percipio#Latin) — *percipiō* = *per-* "through" + *capiō* "capture, seize; understand".

## receipt

- Record: `{prefix:"re-", stem:"cap", suffix:null, literal:"back take", definition:"a written record showing that something was received or paid for"}`
- Review: Confirmed `re-` + `cap`; chose the everyday paper-receipt sense.
- Reference: Wiktionary, [receipt](https://en.wiktionary.org/wiki/receipt#English) — from Latin *receptus*, perfect passive participle of *recipiō*, itself from *re-* "back" + *capiō* "to take".

## receiver

- Record: `{prefix:"re-", stem:"cap", suffix:"-er", literal:"back take + one who", definition:"a person or device that receives something"}`
- Review: Confirmed as *receive* + *-er*; widened the TV-only definition.
- Reference: Wiktionary, [receiver](https://en.wiktionary.org/wiki/receiver#English) — later also reformed as *receive* + *-er*.
- Reference: Wiktionary, [receive](https://en.wiktionary.org/wiki/receive#English) — from Latin *recipiō* "take back, accept", from *re-* "back" + *capiō* "to take".

## reception

- Record: `{prefix:"re-", stem:"cap", suffix:"-ion", literal:"back take + act of", definition:"the act of receiving, or a formal party to welcome guests"}`
- Review: Confirmed `re-` + `cap` + `-ion`; combined the core and party senses.
- Reference: Wiktionary, [reception](https://en.wiktionary.org/wiki/reception#English) — from Latin *receptiō* "the act of receiving", from *recipiō*, from *re-* "back" + *capiō*.

## abduction

- Record: `{prefix:"ab-", stem:"duc", suffix:"-ion", literal:"away from lead + act of", definition:"the act of illegally taking someone away, usually by force"}`
- Review: Confirmed `ab-` + `duc` + `-ion`; removed the odd "a family member" ending.
- Reference: Wiktionary, [abduction](https://en.wiktionary.org/wiki/abduction#English) — from Latin *abductiō* "a robbing; an abduction", from *abdūcō* "to take or lead away", from *ab* "away" + *dūcō* "to lead".

## conduct

- Record: `{prefix:"con-", stem:"duc", suffix:null, literal:"with lead", definition:"to lead or direct something"}`
- Review: Confirmed `con-` + `duc`; simplified the definition.
- Reference: Wiktionary, [conduct](https://en.wiktionary.org/wiki/conduct#English) — from Latin *conductus*, perfect passive participle of *condūcō* "bring together".
- Reference: Wiktionary (Latin), [conduco](https://en.wiktionary.org/wiki/conduco#Latin) — *condūcō* = *con-* + *dūcō* "lead".

## conductor

- Record: `{prefix:"con-", stem:"duc", suffix:"-or", literal:"with lead + one who", definition:"a person who leads a musical group"}`
- Review: Confirmed the `con-` + `duc` family via Latin *conductor*.
- Reference: Wiktionary, [conductor](https://en.wiktionary.org/wiki/conductor#English) — from Old French *conduitor*, from Latin *conductor*.
- Reference: Wiktionary (Latin), [conduco](https://en.wiktionary.org/wiki/conduco#Latin) — *condūcō* = *con-* + *dūcō* "lead".

## educate

- Record: `{prefix:"ex-", stem:"duc", suffix:"-ate", literal:"out of lead + to make", definition:"to teach or train someone"}`
- Review: Confirmed `ex-` + `duc` + `-ate`, with a caveat for reviewers: Latin *ēducō* "bring up" is formed from *ex-* + *dux* (leader, itself from *dūcō*), and Wiktionary's *education* entry links it to *ēdūcō* "to lead forth". Both paths stay in the `duc` family.
- Reference: Wiktionary, [educate](https://en.wiktionary.org/wiki/educate#English) — from Latin *ēducātus*, perfect passive participle of *ēducō* "to bring up, train, nourish".
- Reference: Wiktionary, [education](https://en.wiktionary.org/wiki/education#English) — from *ēducō* "to educate, train", from *ēdūcō* "to lead forth, to take out".
- Reference: Wiktionary (Latin), [educo](https://en.wiktionary.org/wiki/educo#Latin) — *ēdūcō* = *ex-* + *dūcō* "to lead"; *ēducō* = *ex-* + *dux* + *-ō*.

## education

- Record: `{prefix:"ex-", stem:"duc", suffix:"-ion", literal:"out of lead + act of", definition:"the process of teaching and learning, especially at school"}`
- Review: Confirmed; see the *educate* caveat.
- Reference: Wiktionary, [education](https://en.wiktionary.org/wiki/education#English) — from Latin *ēducātiō* "a breeding, bringing up, rearing", from *ēducō* "to educate, train", from *ēdūcō* "to lead forth, to take out".

## produce

- Record: `{prefix:"pro-", stem:"duc", suffix:null, literal:"forward lead", definition:"to make, grow, or bring something into being"}`
- Review: Confirmed `pro-` + `duc`; widened the definition.
- Reference: Wiktionary, [produce](https://en.wiktionary.org/wiki/produce#English) — from Latin *prōdūcō* "to lead forth", from *prō-* "forth, forward" + *dūcō* "to lead, bring".

## producer

- Record: `{prefix:"pro-", stem:"duc", suffix:"-er", literal:"forward lead + one who", definition:"a person, company, or living thing that produces something"}`
- Review: Confirmed as *produce* + *-er*.
- Reference: Wiktionary, [producer](https://en.wiktionary.org/wiki/producer#English) — *produce* + *-er* (agent noun).

## product

- Record: `{prefix:"pro-", stem:"duc", suffix:null, literal:"forward lead", definition:"something that is made or grown, especially to be sold"}`
- Review: Confirmed `pro-` + `duc`; replaced the plural "commodities" gloss.
- Reference: Wiktionary, [product](https://en.wiktionary.org/wiki/product#English) — from Latin *prōductus*, perfect participle of *prōdūcō*.

## production

- Record: `{prefix:"pro-", stem:"duc", suffix:"-ion", literal:"forward lead + act of", definition:"the act or process of producing something"}`
- Review: Confirmed `pro-` + `duc` + `-ion`; definition unchanged.
- Reference: Wiktionary, [production](https://en.wiktionary.org/wiki/production#English) — from Latin *prōductiō*; equivalent to *produce* + *-tion*.

## productive

- Record: `{prefix:"pro-", stem:"duc", suffix:"-ive", literal:"forward lead + tending to", definition:"producing a lot, or giving useful results"}`
- Review: Confirmed `pro-` + `duc` + `-ive`.
- Reference: Wiktionary, [productive](https://en.wiktionary.org/wiki/productive#English) — from Late Latin *prōductīvus*, equivalent to *product* + *-ive*.

## reduce

- Record: `{prefix:"re-", stem:"duc", suffix:null, literal:"back lead", definition:"to make something smaller or less"}`
- Review: Confirmed `re-` + `duc`; replaced "cut down on" with a full definition.
- Reference: Wiktionary, [reduce](https://en.wiktionary.org/wiki/reduce#English) — from Latin *redūcō*, from *re-* "back" + *dūcō* "lead".

## admission

- Record: `{prefix:"ad-", stem:"mit", suffix:"-ion", literal:"to send + act of", definition:"permission to enter a place"}`
- Review: Confirmed `ad-` + `mit` + `-ion`; replaced the circular "fee charged for admission".
- Reference: Wiktionary, [admission](https://en.wiktionary.org/wiki/admission#English) — borrowed from Latin *admissio*; see *admit*.
- Reference: Wiktionary (Latin), [admissio](https://en.wiktionary.org/wiki/admissio#Latin) — *admissiō* = *admittō* + *-tiō*.

## admit

- Record: `{prefix:"ad-", stem:"mit", suffix:null, literal:"to send", definition:"to let someone in, or to agree that something is true"}`
- Review: Confirmed `ad-` + `mit`; added the common "agree it's true" sense.
- Reference: Wiktionary, [admit](https://en.wiktionary.org/wiki/admit#English) — from Latin *admittō* "to allow entrance" (literally "to send to"), from *ad-* + *mittere* "to send".

## commission

- Record: `{prefix:"con-", stem:"mit", suffix:"-ion", literal:"with send + act of", definition:"a group of people officially given a particular job to do"}`
- Review: Confirmed `con-` + `mit` + `-ion`; simplified the definition.
- Reference: Wiktionary, [commission](https://en.wiktionary.org/wiki/commission#English) — from Latin *commissiō* "sending together; commission", from *committō* + *-tiō*, from *com-* "with" + *mittō* "to send".

## commit

- Record: `{prefix:"con-", stem:"mit", suffix:null, literal:"with send", definition:"to promise yourself to something, or to carry out an act (often a wrong one)"}`
- Review: Confirmed `con-` + `mit`; replaced the obscure "cause to be admitted".
- Reference: Wiktionary, [commit](https://en.wiktionary.org/wiki/commit#English) — from Latin *committō* "to bring together, join, … commit (a wrong), … give in charge", from *com-* "together" + *mittō* "to send".

## commitment

- Record: `{prefix:"con-", stem:"mit", suffix:"-ment", literal:"with send + act of", definition:"a promise to do something, or strong dedication to a cause"}`
- Review: Confirmed as *commit* + *-ment*; simplified the definition.
- Reference: Wiktionary, [commitment](https://en.wiktionary.org/wiki/commitment#English) — from *commit* + *-ment*.
- Reference: Wiktionary (Latin), [committo](https://en.wiktionary.org/wiki/committo#Latin) — *committō* = *con-* + *mittō* "to send".

## dismiss

- Record: `{prefix:"dis-", stem:"mit", suffix:null, literal:"apart send", definition:"to send someone away, or to refuse to take an idea seriously"}`
- Review: Confirmed `dis-` + `mit` (Latin *dī-* is a form of *dis-*); widened the definition.
- Reference: Wiktionary, [dismiss](https://en.wiktionary.org/wiki/dismiss#English) — from Latin *dimissus* "sent away, dismissed", perfect passive participle of *dīmittō* "send away, dismiss", from *dis-* + *mittere* "to send".

## missile

- Record: `{prefix:null, stem:"mit", suffix:"-ile", literal:"send + capable of being", definition:"an object used as a weapon by being thrown or fired through the air"}`
- Review: Confirmed `mit` + `-ile`; replaced the warhead-specific gloss with the general sense.
- Reference: Wiktionary, [missile](https://en.wiktionary.org/wiki/missile#English) — from Latin *missile* "thrown weapon, projectile", neuter of *missilis* "throwable", from *mittere* "to send".

## mission

- Record: `{prefix:null, stem:"mit", suffix:"-ion", literal:"send + act of", definition:"an important task that someone is sent to do"}`
- Review: Confirmed `mit` + `-ion`; replaced the military-only gloss.
- Reference: Wiktionary, [mission](https://en.wiktionary.org/wiki/mission#English) — from Latin *missiō* "a sending, sending away, dispatching".
- Reference: Wiktionary (Latin), [missio](https://en.wiktionary.org/wiki/missio#Latin) — *missiō* = *mittō* + *-tiō*.

## permission

- Record: `{prefix:"per-", stem:"mit", suffix:"-ion", literal:"through send + act of", definition:"approval to do something"}`
- Review: Confirmed `per-` + `mit` + `-ion`; definition unchanged.
- Reference: Wiktionary, [permission](https://en.wiktionary.org/wiki/permission#English) — from Latin *permissiō*; equivalent to *permit* + *-ion*.
- Reference: Wiktionary (Latin), [permitto](https://en.wiktionary.org/wiki/permitto#Latin) — *permittō* = *per-* + *mittō* "let go, release; send out".

## permit

- Record: `{prefix:"per-", stem:"mit", suffix:null, literal:"through send", definition:"to allow something to happen"}`
- Review: Confirmed `per-` + `mit`. The source definition "large game fish" belonged to an unrelated homonym borrowed from Spanish; replaced it with the verb sense.
- Reference: Wiktionary, [permit](https://en.wiktionary.org/wiki/permit#English) — from Latin *permittō* "give up, allow", from *per* "through" + *mittō* "send".

## promise

- Record: `{prefix:"pro-", stem:"mit", suffix:null, literal:"forward send", definition:"to say that you will definitely do something"}`
- Review: Confirmed `pro-` + `mit`; replaced the circular "make a promise".
- Reference: Wiktionary, [promise](https://en.wiktionary.org/wiki/promise#English) — from Latin *prōmissum* "a promise", past participle of *prōmittō* "to send forth, to say beforehand, to promise", from *pro* "forth" + *mittere* "to send".

## submit

- Record: `{prefix:"sub-", stem:"mit", suffix:null, literal:"under send", definition:"to give in to someone, or to hand in work for approval"}`
- Review: Confirmed `sub-` + `mit`; replaced the terse "put before".
- Reference: Wiktionary, [submit](https://en.wiktionary.org/wiki/submit#English) — from Latin *submittō* "place under, yield", from *sub* "under" + *mitto* "to send".

## transmission

- Record: `{prefix:"trans-", stem:"mit", suffix:"-ion", literal:"across send + act of", definition:"the act of sending something, such as a signal or message, from one place to another"}`
- Review: Confirmed `trans-` + `mit` + `-ion`; widened the definition.
- Reference: Wiktionary, [transmission](https://en.wiktionary.org/wiki/transmission#English) — borrowed from Latin *transmissionem*, from *transmittere*.
- Reference: Wiktionary (Latin), [transmitto](https://en.wiktionary.org/wiki/transmitto#Latin) — *trānsmittō* = *trāns-* + *mittō*.

## transmit

- Record: `{prefix:"trans-", stem:"mit", suffix:null, literal:"across send", definition:"to send or pass something from one person or place to another"}`
- Review: Confirmed `trans-` + `mit`.
- Reference: Wiktionary, [transmit](https://en.wiktionary.org/wiki/transmit#English) — from Latin *trānsmittō* "transmit" (literally "across-send").

## transmitter

- Record: `{prefix:"trans-", stem:"mit", suffix:"-er", literal:"across send + that which", definition:"a device or person that sends out signals or messages"}`
- Review: Confirmed as *transmit* + *-er*.
- Reference: Wiktionary, [transmitter](https://en.wiktionary.org/wiki/transmitter#English) — *transmit* + *-er* (agent noun).

## deposit

- Record: `{prefix:"de-", stem:"pon", suffix:null, literal:"down place", definition:"money put into a bank account, or a layer of material left behind"}`
- Review: Confirmed `de-` + `pon`; replaced the geology-only gloss with the common senses.
- Reference: Wiktionary, [deposit](https://en.wiktionary.org/wiki/deposit#English) — from Latin *depositus*, past participle of *depono* "put down".
- Reference: Wiktionary (Latin), [depono](https://en.wiktionary.org/wiki/depono#Latin) — *dēpōnō* = *dē-* + *pōnō* "place, put".

## disposal

- Record: `{prefix:"dis-", stem:"pon", suffix:"-al", literal:"apart place + act of", definition:"the act of getting rid of something"}`
- Review: Confirmed as *dispose* + *-al*; chose the everyday sense. See the *dispose* caveat.
- Reference: Wiktionary, [disposal](https://en.wiktionary.org/wiki/disposal#English) — *dispose* + *-al*.

## dispose

- Record: `{prefix:"dis-", stem:"pon", suffix:null, literal:"apart place", definition:"to get rid of something (used as “dispose of”)"}`
- Review: Confirmed `dis-` + `pon` with a caveat: the English word came through French *disposer*, whose form was influenced by *poser* (which goes back to Latin *pausāre*), but the French entry gives the source as Latin *dispōnō*.
- Reference: Wiktionary, [dispose](https://en.wiktionary.org/wiki/dispose#English) — borrowed from French *disposer*.
- Reference: Wiktionary (French), [disposer](https://en.wiktionary.org/wiki/disposer#French) — borrowed from Latin *dispōnō*, and influenced by French *poser*.
- Reference: Wiktionary (Latin), [dispono](https://en.wiktionary.org/wiki/dispono#Latin) — *dispōnō* = *dis-* + *pōnō* "place, put".

## expose

- Record: `{prefix:"ex-", stem:"pon", suffix:null, literal:"out of place", definition:"to uncover something or make it visible"}`
- Review: Confirmed `ex-` + `pon` with the *poser* caveat. The source definition described the noun *exposé*; replaced with the verb sense.
- Reference: Wiktionary, [expose](https://en.wiktionary.org/wiki/expose#English) — from Old French *exposer* "to lay open, set forth", from Latin *expōnō* "set forth", with contamination from Old French *poser*.
- Reference: Wiktionary (Latin), [expono](https://en.wiktionary.org/wiki/expono#Latin) — *expōnō* = *ex-* + *pōnō* "to place, put".

## exposure

- Record: `{prefix:"ex-", stem:"pon", suffix:"-ure", literal:"out of place + result of", definition:"the state of being uncovered or unprotected, especially from bad weather"}`
- Review: Confirmed as *expose* + *-ure*.
- Reference: Wiktionary, [exposure](https://en.wiktionary.org/wiki/exposure#English) — *expose* + *-ure* (action noun).

## opponent

- Record: `{prefix:"ob-", stem:"pon", suffix:"-ent", literal:"against place + one who", definition:"a person who competes or argues against another"}`
- Review: Confirmed `ob-` + `pon` + `-ent`.
- Reference: Wiktionary, [opponent](https://en.wiktionary.org/wiki/opponent#English) — from Latin *oppōnēns* "opposing", present active participle of *oppōnō* "to oppose".
- Reference: Wiktionary (Latin), [oppono](https://en.wiktionary.org/wiki/oppono#Latin) — *oppōnō* = *ob-* "against" + *pōnō* "put".

## oppose

- Record: `{prefix:"ob-", stem:"pon", suffix:null, literal:"against place", definition:"to be against something and try to stop it"}`
- Review: Confirmed `ob-` + `pon` with the *poser* caveat; expanded "be against".
- Reference: Wiktionary, [oppose](https://en.wiktionary.org/wiki/oppose#English) — from Old French *opposer*, from Latin *ob* "before, against" + Medieval Latin *pono* "to put", taking the place of *oppono*.

## opposition

- Record: `{prefix:"ob-", stem:"pon", suffix:"-ion", literal:"against place + act of", definition:"the act of being against something; resistance"}`
- Review: Confirmed `ob-` + `pon` + `-ion`.
- Reference: Wiktionary, [opposition](https://en.wiktionary.org/wiki/opposition#English) — from Late Latin *oppositiō*, from the past participle stem of classical *oppōnō* "to set against".

## position

- Record: `{prefix:null, stem:"pon", suffix:"-ion", literal:"place + act of", definition:"the place where someone or something is"}`
- Review: Confirmed `pon` + `-ion`; chose the core "place" sense.
- Reference: Wiktionary, [position](https://en.wiktionary.org/wiki/position#English) — from Latin *positiō* "a putting, position", from *positus* "placed", past participle of *pōnō* "to place".

## positive

- Record: `{prefix:null, stem:"pon", suffix:"-ive", literal:"place + relating to", definition:"hopeful and confident, or greater than zero"}`
- Review: Confirmed `pon` + `-ive`; replaced the grammar-only gloss.
- Reference: Wiktionary, [positive](https://en.wiktionary.org/wiki/positive#English) — from Latin *positivus*, from the past participle stem of *ponere* "to place".

## postpone

- Record: `{prefix:"post-", stem:"pon", suffix:null, literal:"after place", definition:"to move an event to a later time"}`
- Review: Confirmed `post-` + `pon`.
- Reference: Wiktionary, [postpone](https://en.wiktionary.org/wiki/postpone#English) — from Latin *postpōnō* "to put after; to postpone", from *post* "after" + *pōnō* "to put; to place".

## proposal

- Record: `{prefix:"pro-", stem:"pon", suffix:"-al", literal:"forward place + act of", definition:"a plan or idea offered for others to consider"}`
- Review: Confirmed as *propose* + *-al*; replaced the marriage-only sense.
- Reference: Wiktionary, [proposal](https://en.wiktionary.org/wiki/proposal#English) — *propose* + *-al*.

## propose

- Record: `{prefix:"pro-", stem:"pon", suffix:null, literal:"forward place", definition:"to suggest a plan or idea"}`
- Review: Confirmed `pro-` + `pon` with the *poser* caveat; replaced the circular definition.
- Reference: Wiktionary, [propose](https://en.wiktionary.org/wiki/propose#English) — from Latin *prōpōnō*, with conjugation altered based on Old French *poser*.
- Reference: Wiktionary (Latin), [propono](https://en.wiktionary.org/wiki/propono#Latin) — *prōpōnō* = *prō-* + *pōnō* "put, place".

## proposition

- Record: `{prefix:"pro-", stem:"pon", suffix:"-ion", literal:"forward place + act of", definition:"an idea or plan offered for consideration"}`
- Review: Confirmed `pro-` + `pon` + `-ion`.
- Reference: Wiktionary, [proposition](https://en.wiktionary.org/wiki/proposition#English) — from Latin *prōpositiō*, from the verb *prōponō*.

## suppose

- Record: `{prefix:"sub-", stem:"pon", suffix:null, literal:"under place", definition:"to think that something is probably true"}`
- Review: Confirmed `sub-` + `pon` with a caveat for reviewers: the English entry describes Old French *supposer* as *sub-* + *poser* "to place", corresponding in meaning to Latin *supponere*; the French entry says *supposer* was borrowed from Latin *suppōnō* and altered based on *poser*.
- Reference: Wiktionary, [suppose](https://en.wiktionary.org/wiki/suppose#English) — from Old French *supposer*, equivalent to *sub-* "under" + *poser* "to place"; corresponding in meaning to Latin *supponere* "to put under".
- Reference: Wiktionary (French), [supposer](https://en.wiktionary.org/wiki/supposer#French) — borrowed from Latin *suppōnō*, altered based on French *poser*.
- Reference: Wiktionary (Latin), [suppono](https://en.wiktionary.org/wiki/suppono#Latin) — *suppōnō* = *sub-* "under" + *pōnō* "put, place".

## attention

- Record: `{prefix:"ad-", stem:"tend", suffix:"-ion", literal:"to stretch + act of", definition:"the act of focusing your mind on something"}`
- Review: Corrected the stem from `ten` (hold) to `tend` (stretch): *attention* comes from *attendō* = *ad-* + *tendō*. Literal changed from "hold to" to "stretch to".
- Reference: Wiktionary, [attention](https://en.wiktionary.org/wiki/attention#English) — from Latin *attentio*, from *attendo* "to attend, give heed to"; equivalent to *attend* + *-tion*.
- Reference: Wiktionary (Latin), [attendo](https://en.wiktionary.org/wiki/attendo#Latin) — *attendō* = *ad-* + *tendō* "stretch, extend".

## contain

- Record: `{prefix:"con-", stem:"ten", suffix:null, literal:"with hold", definition:"to hold something inside"}`
- Review: Confirmed `con-` + `ten`; replaced the circular "contain or hold".
- Reference: Wiktionary, [contain](https://en.wiktionary.org/wiki/contain#English) — from Latin *continēre* "to hold or keep together, comprise, contain", combined form of *con-* "together" + *teneō* "to hold".

## content

- Record: `{prefix:"con-", stem:"ten", suffix:null, literal:"with hold", definition:"satisfied and happy with what you have"}`
- Review: Confirmed `con-` + `ten`. Chose the adjective sense ("satisfied"), the first sense in the source; replaced the garbled gloss.
- Reference: Wiktionary, [content](https://en.wiktionary.org/wiki/content#English) — from Latin *contentus* "contained; satisfied", past participle of *continēre* "to contain".

## continent

- Record: `{prefix:"con-", stem:"ten", suffix:"-ent", literal:"with hold + being", definition:"one of the large landmasses of the Earth, such as Africa or Asia"}`
- Review: Confirmed `con-` + `ten` + `-ent`; replaced "the European mainland" with the general sense.
- Reference: Wiktionary, [continent](https://en.wiktionary.org/wiki/continent#English) — from Latin *continens*, noun use of present participle of *contineo* "to contain"; also *continentem* "continuous; holding together".
- Reference: Wiktionary (Latin), [contineo](https://en.wiktionary.org/wiki/contineo#Latin) — *contineō* = *con-* "together" + *teneō* "to hold".

## detention

- Record: `{prefix:"de-", stem:"ten", suffix:"-ion", literal:"down hold + state of", definition:"the state of being kept somewhere and not allowed to leave"}`
- Review: Confirmed `de-` + `ten` + `-ion`.
- Reference: Wiktionary, [detention](https://en.wiktionary.org/wiki/detention#English) — from Latin *detentio*; equivalent to *detain* + *-tion*.
- Reference: Wiktionary (Latin), [detentio](https://en.wiktionary.org/wiki/detentio#Latin) — *dētentiō* = *dētineō* + *-tiō*.
- Reference: Wiktionary (Latin), [detineo](https://en.wiktionary.org/wiki/detineo#Latin) — *dētineō* = *dē-* + *teneō* "hold; restrain".

## extension

- Record: `{prefix:"ex-", stem:"tend", suffix:"-ion", literal:"out of stretch + act of", definition:"the act of making something longer or larger, or an added part"}`
- Review: Corrected the stem from `ten` to `tend`: Latin *extēnsiō* comes from *extendō* = *ex-* + *tendō* "stretch".
- Reference: Wiktionary, [extension](https://en.wiktionary.org/wiki/extension#English) — from Latin *extensiō*; the act of extending, a stretching out.
- Reference: Wiktionary (Latin), [extensio](https://en.wiktionary.org/wiki/extensio#Latin) — *extēnsiō* = *extendō* + *-tiō*.

## extensive

- Record: `{prefix:"ex-", stem:"tend", suffix:"-ive", literal:"out of stretch + tending to", definition:"covering a large area or amount"}`
- Review: Corrected the stem from `ten` to `tend` (via *extēnsus*, "stretched out"); replaced the agriculture-only gloss.
- Reference: Wiktionary, [extensive](https://en.wiktionary.org/wiki/extensive#English) — from Late Latin *extensīvus*, from Latin *extensus*.
- Reference: Wiktionary (Latin), [extensivus](https://en.wiktionary.org/wiki/extensivus#Latin) — *extēnsīvus* = *extēnsus* "stretched out; extended" + *-īvus*.

## extent

- Record: `{prefix:"ex-", stem:"tend", suffix:null, literal:"out of stretch", definition:"how far something reaches, or how large or important it is"}`
- Review: Corrected the stem from `ten` to `tend`: *extent* comes from *extendere*, "extend".
- Reference: Wiktionary, [extent](https://en.wiktionary.org/wiki/extent#English) — from Old French *estente* "stretch of land", from *estendre*/*extendre* "extend" (or from Latin *extentus*), from Latin *extendere*.
- Reference: Wiktionary (Latin), [extendo](https://en.wiktionary.org/wiki/extendo#Latin) — *extendō* = *ex-* + *tendō* "stretch".

## intent

- Record: `{prefix:"in-", stem:"tend", suffix:null, literal:"into stretch", definition:"what someone means or plans to do"}`
- Review: Corrected the stem from `ten` to `tend`: Latin *intentus* is the perfect passive participle of *intendō* = *in-* + *tendō*.
- Reference: Wiktionary, [intent](https://en.wiktionary.org/wiki/intent#English) — ultimately from Latin *intentus*; spelling later modified to align with the Latin word.
- Reference: Wiktionary (Latin), [intentus](https://en.wiktionary.org/wiki/intentus#Latin) — perfect passive participle of *intendō*.

## intention

- Record: `{prefix:"in-", stem:"tend", suffix:"-ion", literal:"into stretch + act of", definition:"something you plan or mean to do"}`
- Review: Corrected the stem from `ten` to `tend`; replaced the circular "an act of intending".
- Reference: Wiktionary, [intention](https://en.wiktionary.org/wiki/intention#English) — from Latin *intentio*; equivalent to *intent* + *-ion*.
- Reference: Wiktionary (Latin), [intendo](https://en.wiktionary.org/wiki/intendo#Latin) — *intendō* = *in-* + *tendō*.

## obtain

- Record: `{prefix:"ob-", stem:"ten", suffix:null, literal:"against hold", definition:"to get something, often with effort"}`
- Review: Confirmed `ob-` + `ten`.
- Reference: Wiktionary, [obtain](https://en.wiktionary.org/wiki/obtain#English) — from Latin *obtinēre* "to gain, achieve, succeed, possess", from *ob-* + *tenēre* "to hold".

## sustain

- Record: `{prefix:"sub-", stem:"ten", suffix:null, literal:"under hold", definition:"to keep something going over time"}`
- Review: Confirmed `sub-` + `ten`; chose the core "keep in existence" sense over "provide with nourishment".
- Reference: Wiktionary, [sustain](https://en.wiktionary.org/wiki/sustain#English) — from Latin *sustineō* "to uphold", from *sub-* "from below, up" + *teneō* "hold".

## tenant

- Record: `{prefix:null, stem:"ten", suffix:"-ant", literal:"hold + one who", definition:"a person who rents a home or building from its owner"}`
- Review: Confirmed `ten` + `-ant`; replaced the vague "any occupant".
- Reference: Wiktionary, [tenant](https://en.wiktionary.org/wiki/tenant#English) — from Old French *tenant*, present participle of *tenir* "to hold", from Latin *teneō* "hold, keep".

## tension

- Record: `{prefix:null, stem:"tend", suffix:"-ion", literal:"stretch + state of", definition:"the state of being stretched tight, or a nervous, uneasy feeling"}`
- Review: Corrected the stem from `ten` to `tend`: Latin *tēnsiō* comes from *tendō* "to stretch".
- Reference: Wiktionary, [tension](https://en.wiktionary.org/wiki/tension#English) — borrowed from Middle French *tension*, from Latin *tēnsiō*.
- Reference: Wiktionary (Latin), [tensio](https://en.wiktionary.org/wiki/tensio#Latin) — *tēnsiō* = *tendō* "to stretch, stretch out, distend, extend" + *-tiō*.

## access

- Record: `{prefix:"ad-", stem:"ced", suffix:null, literal:"to go", definition:"a way of getting into a place, or the right to use something"}`
- Review: Confirmed `ad-` + `ced`; widened the definition.
- Reference: Wiktionary, [access](https://en.wiktionary.org/wiki/access#English) — from Latin *accessus*, perfect passive participle of *accēdō* "approach", from *ad* "to, toward" + *cēdō* "move, yield".

## accessory

- Record: `{prefix:"ad-", stem:"ced", suffix:"-ory", literal:"to go + relating to", definition:"an extra item that goes with something, such as a belt or a phone case"}`
- Review: Confirmed `ad-` + `ced` + `-ory`. Chose the everyday "additional item" sense over the crime-helper sense, which is less suited to young learners.
- Reference: Wiktionary, [accessory](https://en.wiktionary.org/wiki/accessory#English) — from Medieval Latin *accessōrius*, from Latin *accessor* "helper, subordinate", from *accessus*.
- Reference: Wiktionary (Latin), [accessor](https://en.wiktionary.org/wiki/accessor#Latin) — *accessor* = *accēdō* + *-tor*.

## excess

- Record: `{prefix:"ex-", stem:"ced", suffix:null, literal:"out of go", definition:"more than is needed or allowed"}`
- Review: Confirmed `ex-` + `ced`; simplified the definition.
- Reference: Wiktionary, [excess](https://en.wiktionary.org/wiki/excess#English) — from Latin *excessus* "a going out", from *excedere* "to go out, go beyond".
- Reference: Wiktionary (Latin), [excedo](https://en.wiktionary.org/wiki/excedo#Latin) — *excēdō* = *ex-* "out of, from" + *cēdō* "withdraw; yield".

## excessive

- Record: `{prefix:"ex-", stem:"ced", suffix:"-ive", literal:"out of go + tending to", definition:"more than is normal, necessary, or reasonable"}`
- Review: Confirmed as *excess* + *-ive*.
- Reference: Wiktionary, [excessive](https://en.wiktionary.org/wiki/excessive#English) — from Medieval Latin *excessivus*, equivalent to *excess* + *-ive*.

## procedure

- Record: `{prefix:"pro-", stem:"ced", suffix:"-ure", literal:"forward go + result of", definition:"a set of steps for doing something"}`
- Review: Confirmed `pro-` + `ced` + `-ure`; replaced the computer-programming gloss.
- Reference: Wiktionary, [procedure](https://en.wiktionary.org/wiki/procedure#English) — from French *procédure*, from Latin *procedere* "to go forward, proceed".

## proceed

- Record: `{prefix:"pro-", stem:"ced", suffix:null, literal:"forward go", definition:"to go forward or continue"}`
- Review: Confirmed `pro-` + `ced`.
- Reference: Wiktionary, [proceed](https://en.wiktionary.org/wiki/proceed#English) — from Latin *prōcēdō* "to go forth, go forward, advance", from *prō* "forth" + *cēdō* "to go".

## process

- Record: `{prefix:"pro-", stem:"ced", suffix:null, literal:"forward go", definition:"a series of steps or events that lead to a result"}`
- Review: Confirmed `pro-` + `ced`; replaced the legal "writ" sense.
- Reference: Wiktionary, [process](https://en.wiktionary.org/wiki/process#English) — from Latin *prōcessus* "course, progression", nominalization of *prōcēdō* "proceed, advance".

## procession

- Record: `{prefix:"pro-", stem:"ced", suffix:"-ion", literal:"forward go + act of", definition:"a line of people or vehicles moving forward in an orderly way"}`
- Review: Confirmed `pro-` + `ced` + `-ion`; chose the parade sense learners know.
- Reference: Wiktionary, [procession](https://en.wiktionary.org/wiki/procession#English) — from Latin *prōcessiō* "a marching forward, an advance", from *prōcēdere* "to move forward, advance, proceed".

## recess

- Record: `{prefix:"re-", stem:"ced", suffix:null, literal:"back go", definition:"a short break from work or school"}`
- Review: Confirmed `re-` + `ced`; chose the school-break sense over "a small concavity".
- Reference: Wiktionary, [recess](https://en.wiktionary.org/wiki/recess#English) — from Latin *recessus* "act of going back, … retreat, withdrawal", from *recēdō* "to go back, recede, retire, withdraw".
- Reference: Wiktionary (Latin), [recedo](https://en.wiktionary.org/wiki/recedo#Latin) — *recēdō* = *re-* "back" + *cēdō* "to be in motion, go, move".

## succeed

- Record: `{prefix:"sub-", stem:"ced", suffix:null, literal:"under go", definition:"to manage to do what you were trying to do"}`
- Review: Confirmed `sub-` + `ced`; chose the common "achieve" sense (the source gloss was "be the successor of").
- Reference: Wiktionary, [succeed](https://en.wiktionary.org/wiki/succeed#English) — from Latin *succedo* "to go under, … follow, take the place of, … prosper, be successful".
- Reference: Wiktionary (Latin), [succedo](https://en.wiktionary.org/wiki/succedo#Latin) — *succēdō* = *sub-* + *cēdō* "go".

## success

- Record: `{prefix:"sub-", stem:"ced", suffix:null, literal:"under go", definition:"reaching a goal or getting the result you wanted"}`
- Review: Confirmed `sub-` + `ced`.
- Reference: Wiktionary, [success](https://en.wiktionary.org/wiki/success#English) — from Latin *successus*, from *succēdō* "succeed", from *sub-* "next to" + *cēdō* "go, move".

## successor

- Record: `{prefix:"sub-", stem:"ced", suffix:"-or", literal:"under go + one who", definition:"a person or thing that comes next and takes another's place"}`
- Review: Confirmed `sub-` + `ced` + `-or`.
- Reference: Wiktionary, [successor](https://en.wiktionary.org/wiki/successor#English) — from Anglo-Norman *successour*, from Latin *successor*.
- Reference: Wiktionary (Latin), [successor](https://en.wiktionary.org/wiki/successor#Latin) — *successor* = *succēdō* + *-tor*.

## commotion

- Record: `{prefix:"con-", stem:"mot", suffix:"-ion", literal:"with move + act of", definition:"a noisy, confused disturbance"}`
- Review: Confirmed `con-` + `mot` + `-ion`.
- Reference: Wiktionary, [commotion](https://en.wiktionary.org/wiki/commotion#English) — from Latin *commōtiō*, from *commoveō* + *-tiō*.
- Reference: Wiktionary (Latin), [commoveo](https://en.wiktionary.org/wiki/commoveo#Latin) — *commoveō* = *con-* + *moveō*.

## emotion

- Record: `{prefix:"ex-", stem:"mot", suffix:"-ion", literal:"out of move + state of", definition:"a strong feeling, such as joy, anger, or fear"}`
- Review: Confirmed `ex-` + `mot` + `-ion` (Latin *ē-* is a variant of *ex-*).
- Reference: Wiktionary, [emotion](https://en.wiktionary.org/wiki/emotion#English) — from French *émouvoir* "excite", based on Latin *ēmōtus*, past participle of *ēmoveō* "to move out, move away, remove, stir up", from *ē-* "out" (variant of *ex-*) and *moveō* "move".

## motion

- Record: `{prefix:null, stem:"mot", suffix:"-ion", literal:"move + act of", definition:"the act or process of moving"}`
- Review: Confirmed `mot` + `-ion`; replaced the philosophy-style gloss.
- Reference: Wiktionary, [motion](https://en.wiktionary.org/wiki/motion#English) — from Latin *mōtiō* "movement, motion", related to *movēre*.
- Reference: Wiktionary (Latin), [motio](https://en.wiktionary.org/wiki/motio#Latin) — *mōtiō* = *moveō* + *-tiō*.

## motive

- Record: `{prefix:null, stem:"mot", suffix:"-ive", literal:"move + tending to", definition:"a reason for doing something"}`
- Review: Confirmed `mot` + `-ive`; replaced the specialized musical sense with the common reason-for-action sense.
- Reference: Wiktionary, [motive](https://en.wiktionary.org/wiki/motive#English) — from Late Latin *motivum* "motive, moving cause", neuter of *motivus*.
- Reference: Wiktionary (Latin), [motus](https://en.wiktionary.org/wiki/motus#Latin) — *mōtus*: perfect passive participle of *moveō* "to move".
- Reference: Wiktionary (Latin), [motivus](https://en.wiktionary.org/wiki/motivus#Latin) — *mōtīvus* = *mōtus* (participle) + *-īvus*.

## motor

- Record: `{prefix:null, stem:"mot", suffix:"-or", literal:"move + that which", definition:"a machine that makes something move or run"}`
- Review: Confirmed `mot` + `-or`; replaced the verb gloss "travel in a vehicle" with the noun sense.
- Reference: Wiktionary, [motor](https://en.wiktionary.org/wiki/motor#English) — from Latin *mōtor* "mover; that which moves something".
- Reference: Wiktionary (Latin), [motor](https://en.wiktionary.org/wiki/motor#Latin) — *mōtor* = *moveō* "to move" + *-tor* "-er".

## movement

- Record: `{prefix:null, stem:"mot", suffix:"-ment", literal:"move + act of", definition:"the act of moving from one place or position to another"}`
- Review: Confirmed as the *moveō* family (`mot`) + `-ment`, via Old French *movoir*.
- Reference: Wiktionary, [movement](https://en.wiktionary.org/wiki/movement#English) — from Old French *movement*, from *movoir* + *-ment*; compare Medieval Latin *movimentum*, from Latin *movere* "move"; morphologically *move* + *-ment*.

## promote

- Record: `{prefix:"pro-", stem:"mot", suffix:null, literal:"forward move", definition:"to move someone up to a higher rank, or to help something become popular"}`
- Review: Confirmed `pro-` + `mot`; widened the definition.
- Reference: Wiktionary, [promote](https://en.wiktionary.org/wiki/promote#English) — from Latin *prōmōtus*, perfect passive participle of *prōmoveō* "move forward, advance".
- Reference: Wiktionary (Latin), [promoveo](https://en.wiktionary.org/wiki/promoveo#Latin) — *prōmoveō* = *prō-* + *moveō* "move".

## promotion

- Record: `{prefix:"pro-", stem:"mot", suffix:"-ion", literal:"forward move + act of", definition:"a move up to a higher rank or job"}`
- Review: Confirmed `pro-` + `mot` + `-ion`.
- Reference: Wiktionary, [promotion](https://en.wiktionary.org/wiki/promotion#English) — from Late Latin *prōmotiō*, from *prōmoveō* "to move forward"; equivalent to *promote* + *-ion*.

## remote

- Record: `{prefix:"re-", stem:"mot", suffix:null, literal:"back move", definition:"far away or hard to reach"}`
- Review: Confirmed `re-` + `mot`; replaced "very unlikely" with the core sense.
- Reference: Wiktionary, [remote](https://en.wiktionary.org/wiki/remote#English) — from Latin *remotus*, past participle of *removere* "to remove", from *re-* + *movere* "to move".

## removal

- Record: `{prefix:"re-", stem:"mot", suffix:"-al", literal:"back move + act of", definition:"the act of taking something away"}`
- Review: Confirmed as *remove* + *-al*.
- Reference: Wiktionary, [removal](https://en.wiktionary.org/wiki/removal#English) — *remove* + *-al*.

## remove

- Record: `{prefix:"re-", stem:"mot", suffix:null, literal:"back move", definition:"to take something away from a place"}`
- Review: Confirmed `re-` + `mot`; replaced the office-specific gloss.
- Reference: Wiktionary, [remove](https://en.wiktionary.org/wiki/remove#English) — from Latin *removeo*, from *re-* + *moveo* "to move", equivalent to *re-* + *move*.

## formal

- Record: `{prefix:null, stem:"form", suffix:"-al", literal:"shape + relating to", definition:"following official rules or customs; not casual"}`
- Review: Confirmed `form` + `-al`; replaced the "evening gown" noun sense.
- Reference: Wiktionary, [formal](https://en.wiktionary.org/wiki/formal#English) — from Latin *fōrmālis*, from *fōrma* "form"; equivalent to *form* + *-al*.

## formation

- Record: `{prefix:null, stem:"form", suffix:"-ion", literal:"shape + act of", definition:"the act of forming or establishing something"}`
- Review: Confirmed `form` + `-ion`; definition unchanged.
- Reference: Wiktionary, [formation](https://en.wiktionary.org/wiki/formation#English) — from Latin *fōrmātiō*, from *fōrmō* "form".
- Reference: Wiktionary (Latin), [formo](https://en.wiktionary.org/wiki/formo#Latin) — *fōrmō*: from *fōrma* "form".

## inform

- Record: `{prefix:"in-", stem:"form", suffix:null, literal:"into shape", definition:"to give someone facts or information"}`
- Review: Confirmed `in-` + `form`; replaced "act as an informer".
- Reference: Wiktionary, [inform](https://en.wiktionary.org/wiki/inform#English) — from Latin *īnfōrmō* "to shape, form, train, instruct, educate", from *in-* "into" + *fōrma* "form, shape".

## informant

- Record: `{prefix:"in-", stem:"form", suffix:"-ant", literal:"into shape + one who", definition:"a person who supplies information"}`
- Review: Confirmed as *inform* + *-ant*; definition unchanged.
- Reference: Wiktionary, [informant](https://en.wiktionary.org/wiki/informant#English) — *inform* + *-ant*.

## information

- Record: `{prefix:"in-", stem:"form", suffix:"-ion", literal:"into shape + act of", definition:"facts or knowledge about something"}`
- Review: Confirmed `in-` + `form` + `-ion`; replaced the legal "accusation" sense.
- Reference: Wiktionary, [information](https://en.wiktionary.org/wiki/information#English) — from Latin *īnfōrmātiō* "formation, conception; education", from the participle stem of *īnformāre* "to inform".

## reform

- Record: `{prefix:"re-", stem:"form", suffix:null, literal:"back shape", definition:"to change something in order to improve it"}`
- Review: Confirmed `re-` + `form`.
- Reference: Wiktionary, [reform](https://en.wiktionary.org/wiki/reform#English) — from Latin *reformo*, *reformare*.
- Reference: Wiktionary (Latin), [reformo](https://en.wiktionary.org/wiki/reformo#Latin) — *refōrmō* = *re-* + *fōrmō*.

## transform

- Record: `{prefix:"trans-", stem:"form", suffix:null, literal:"across shape", definition:"to change something completely in form or appearance"}`
- Review: Confirmed `trans-` + `form`.
- Reference: Wiktionary, [transform](https://en.wiktionary.org/wiki/transform#English) — from Latin *transformo*, from *trans* "across" + *forma* "form".

## transformation

- Record: `{prefix:"trans-", stem:"form", suffix:"-ion", literal:"across shape + act of", definition:"a complete change in form or appearance"}`
- Review: Confirmed `trans-` + `form` + `-ion`.
- Reference: Wiktionary, [transformation](https://en.wiktionary.org/wiki/transformation#English) — from Ecclesiastical Latin *trānsfōrmātiō*; morphologically *transform* + *-ation*.

## importance

- Record: `{prefix:"in-", stem:"port", suffix:"-ance", literal:"into carry + state of", definition:"the quality of mattering a lot"}`
- Review: Confirmed `in-` + `port` + `-ance` (*import* "to be important" + *-ance*).
- Reference: Wiktionary, [importance](https://en.wiktionary.org/wiki/importance#English) — from Medieval Latin *importantia*; *import* "to be important" + *-ance*.
- Reference: Wiktionary (Latin), [importo](https://en.wiktionary.org/wiki/importo#Latin) — *importō* = *in-* "in, into" + *portō* "carry, bear; convey".

## important

- Record: `{prefix:"in-", stem:"port", suffix:"-ant", literal:"into carry + being", definition:"having great value or effect; mattering a lot"}`
- Review: Confirmed `in-` + `port` + `-ant`; replaced the circular "of extreme importance".
- Reference: Wiktionary, [important](https://en.wiktionary.org/wiki/important#English) — from Medieval Latin *importāns*; *import* "to be important" + *-ant*.
- Reference: Wiktionary (Latin), [importo](https://en.wiktionary.org/wiki/importo#Latin) — *importō* = *in-* "in, into" + *portō* "carry, bear; convey".

## portable

- Record: `{prefix:null, stem:"port", suffix:"-able", literal:"carry + able to be", definition:"light and easy to carry"}`
- Review: Confirmed `port` + `-able`; replaced "a small light typewriter".
- Reference: Wiktionary, [portable](https://en.wiktionary.org/wiki/portable#English) — from Latin *portābilis*; *port* "to carry" + *-able*.
- Reference: Wiktionary (Latin), [portabilis](https://en.wiktionary.org/wiki/portabilis#Latin) — *portābilis* = *portō* "to carry, convey" + *-bilis*.

## porter

- Record: `{prefix:null, stem:"port", suffix:"-er", literal:"carry + one who", definition:"a person whose job is to carry bags or luggage"}`
- Review: Confirmed `port` + `-er` for the carrier sense. The source definition ("someone who guards an entrance") belongs to a separate *porter* from Latin *portarius* "gatekeeper", which does not fit the `port` = carry family; replaced it.
- Reference: Wiktionary, [porter](https://en.wiktionary.org/wiki/porter#English) — from Late Latin *portātor*, from the past participle of *portō*, *portāre* "to carry"; *port* "to carry" + *-er*.

## report

- Record: `{prefix:"re-", stem:"port", suffix:null, literal:"back carry", definition:"a spoken or written account of something"}`
- Review: Confirmed `re-` + `port`.
- Reference: Wiktionary, [report](https://en.wiktionary.org/wiki/report#English) — from Latin *reporto*, *reportāre* "to carry back, return, remit, refer", from *re-* + *portāre*.

## reporter

- Record: `{prefix:"re-", stem:"port", suffix:"-er", literal:"back carry + one who", definition:"a person who gathers and reports news"}`
- Review: Confirmed as *report* + *-er*.
- Reference: Wiktionary, [reporter](https://en.wiktionary.org/wiki/reporter#English) — from Old French *reporteur*; equivalent to *report* + *-er*.

## support

- Record: `{prefix:"sub-", stem:"port", suffix:null, literal:"under carry", definition:"to help someone, or to hold something up"}`
- Review: Confirmed `sub-` + `port`.
- Reference: Wiktionary, [support](https://en.wiktionary.org/wiki/support#English) — from Old French *supporter*, from Latin *supportō*.
- Reference: Wiktionary (Latin), [supporto](https://en.wiktionary.org/wiki/supporto#Latin) — *supportō* = *sub-* "under" + *portō* "to carry".

## supportive

- Record: `{prefix:"sub-", stem:"port", suffix:"-ive", literal:"under carry + tending to", definition:"giving help and encouragement"}`
- Review: Confirmed as *support* + *-ive*.
- Reference: Wiktionary, [supportive](https://en.wiktionary.org/wiki/supportive#English) — *support* + *-ive*.

## transport

- Record: `{prefix:"trans-", stem:"port", suffix:null, literal:"across carry", definition:"to carry people or goods from one place to another"}`
- Review: Confirmed `trans-` + `port`; chose the verb sense.
- Reference: Wiktionary, [transport](https://en.wiktionary.org/wiki/transport#English) — from Latin *trānsportō* "to carry over, take across", from *trāns-* "across" + *portō* "to bear, carry, convey".

## transportation

- Record: `{prefix:"trans-", stem:"port", suffix:"-ion", literal:"across carry + act of", definition:"a way of carrying people or goods from place to place"}`
- Review: Confirmed as *transport* + *-ation*; replaced "the sum charged for riding".
- Reference: Wiktionary, [transportation](https://en.wiktionary.org/wiki/transportation#English) — *transport* + *-ation*.

## transporter

- Record: `{prefix:"trans-", stem:"port", suffix:"-er", literal:"across carry + that which", definition:"a vehicle or machine that carries things from place to place"}`
- Review: Confirmed as *transport* + *-er*; generalized the car-truck gloss.
- Reference: Wiktionary, [transporter](https://en.wiktionary.org/wiki/transporter#English) — *transport* + *-er* (agent noun), attested 1535.

## circumstance

- Record: `{prefix:"circum-", stem:"stat", suffix:null, literal:"around stand", definition:"a fact or condition that affects a situation"}`
- Review: Confirmed `circum-` + `stat` via *circumstāns* "surrounding".
- Reference: Wiktionary, [circumstance](https://en.wiktionary.org/wiki/circumstance#English) — from Old French *circonstance*, from Latin *circumstantia*.
- Reference: Wiktionary (Latin), [circumstantia](https://en.wiktionary.org/wiki/circumstantia#Latin) — *circumstantia*: from *circumstāns* "surrounding; encircling".
- Reference: Wiktionary (Latin), [circumsto](https://en.wiktionary.org/wiki/circumsto#Latin) — *circumstō* = *circum-* "round; about" + *stō* "to stand".

## constant

- Record: `{prefix:"con-", stem:"stat", suffix:null, literal:"with stand", definition:"staying the same; not changing"}`
- Review: Confirmed `con-` + `stat`.
- Reference: Wiktionary, [constant](https://en.wiktionary.org/wiki/constant#English) — from Latin *constans*, from *consto*, *cōnstāre* "to stand firm".
- Reference: Wiktionary (Latin), [consto](https://en.wiktionary.org/wiki/consto#Latin) — *cōnstō* = *con-* "together" + *stō* "stand".

## constitution

- Record: `{prefix:"con-", stem:"stat", suffix:"-ion", literal:"with set up + act of", definition:"the basic laws and principles of a country or organization"}`
- Review: Confirmed `con-` + `stat` + `-ion` with a caveat: Latin *cōnstituō* is *con-* + *statuō* "set up, establish", a causative relative of *stāre*, not *stō* itself. Replaced the generic "act of forming" gloss.
- Reference: Wiktionary, [constitution](https://en.wiktionary.org/wiki/constitution#English) — a learned borrowing from Latin *cōnstitūtiō*.
- Reference: Wiktionary (Latin), [constituo](https://en.wiktionary.org/wiki/constituo#Latin) — *cōnstituō* = *con-* "with" + *statuō* "set up; establish".

## estate

- Record: `{prefix:null, stem:"stat", suffix:null, literal:"stand", definition:"a large piece of land with a house on it, or everything a person owns"}`
- Review: Corrected the decomposition: the initial *e-* comes from the French spelling *estat* (from Latin *status*), not from the prefix *ex-*. Changed to `stat` alone with literal "stand".
- Reference: Wiktionary, [estate](https://en.wiktionary.org/wiki/estate#English) — from Old French *estat* (French *état*), from Latin *status*; doublet of *state*, *status*.
- Reference: Wiktionary, [state](https://en.wiktionary.org/wiki/state#English) — from Old French *estat* and Latin *stātus* "manner of standing, attitude, position", from *stō*, *stāre* "to stand".

## instance

- Record: `{prefix:"in-", stem:"stat", suffix:null, literal:"on stand", definition:"an example or single occurrence of something"}`
- Review: Confirmed `in-` + `stat` via *īnstāns*. Literal changed from "stand into" to "stand near", following the English *instant* entry; here *in-* means "on, near" (the Latin *insto* entry glosses it "after", i.e. "stand behind"), not "into" or "not".
- Reference: Wiktionary, [instance](https://en.wiktionary.org/wiki/instance#English) — from Latin *īnstantia* "a being near, presence", from *īnstāns* "urgent"; see *instant*.
- Reference: Wiktionary (Latin), [insto](https://en.wiktionary.org/wiki/insto#Latin) — *īnstō* = *in-* + *stō* "to stand".

## instant

- Record: `{prefix:"in-", stem:"stat", suffix:null, literal:"on stand", definition:"happening right away; also, a very short moment"}`
- Review: Confirmed `in-` + `stat`. Literal changed from "stand into" to "stand near", matching the source's literal gloss "standing near"; here *in-* means "on, near" (the Latin *insto* entry glosses it "after"), not "into" or "not".
- Reference: Wiktionary, [instant](https://en.wiktionary.org/wiki/instant#English) — from Latin *īnstāns* "present, pressing, urgent" (literally "standing near"), present active participle of *īnstō*.
- Reference: Wiktionary (Latin), [insto](https://en.wiktionary.org/wiki/insto#Latin) — *īnstō* = *in-* + *stō* "to stand".

## institution

- Record: `{prefix:"in-", stem:"stat", suffix:"-ion", literal:"in set up + act of", definition:"an established organization, such as a school, bank, or hospital"}`
- Review: Confirmed `in-` + `stat` + `-ion` with the same *statuō* caveat as *constitution*.
- Reference: Wiktionary, [institution](https://en.wiktionary.org/wiki/institution#English) — from Latin *institūtiō*, from *instituō* "to set up", from *in-* "in, on" + *statuō* "to set up, establish".

## statement

- Record: `{prefix:null, stem:"stat", suffix:"-ment", literal:"stand + result of", definition:"something that someone says or writes officially"}`
- Review: Confirmed as *state* + *-ment*; *state* comes from Latin *stātus*, from *stāre*.
- Reference: Wiktionary, [statement](https://en.wiktionary.org/wiki/statement#English) — *state* + *-ment*.
- Reference: Wiktionary, [state](https://en.wiktionary.org/wiki/state#English) — from Latin *stātus* "manner of standing, attitude, position", from *stō*, *stāre* "to stand".

## station

- Record: `{prefix:null, stem:"stat", suffix:"-ion", literal:"stand + act of", definition:"a stopping place for trains or buses, or a building used for a particular service"}`
- Review: Confirmed `stat` + `-ion`; replaced the "social situation" gloss.
- Reference: Wiktionary, [station](https://en.wiktionary.org/wiki/station#English) — from Latin *statiōnem*, accusative of *statiō* "standing, post, job, position".
- Reference: Wiktionary (Latin), [statio](https://en.wiktionary.org/wiki/statio#Latin) — *statiō* = *stō* "to stand" + *-tiō*.

## substance

- Record: `{prefix:"sub-", stem:"stat", suffix:null, literal:"under stand", definition:"a particular kind of matter or material"}`
- Review: Confirmed `sub-` + `stat`; replaced "the idea that is intended".
- Reference: Wiktionary, [substance](https://en.wiktionary.org/wiki/substance#English) — from Latin *substantia* "substance, essence", from *substāns*, present active participle of *substō* "exist" (literally "stand under"), from *sub* + *stō* "stand".

## adventure

- Record: `{prefix:"ad-", stem:"ven", suffix:"-ure", literal:"to come + result of", definition:"an exciting or unusual experience"}`
- Review: Confirmed `ad-` + `ven` + `-ure`; replaced the verb gloss "put at risk".
- Reference: Wiktionary, [adventure](https://en.wiktionary.org/wiki/adventure#English) — from Vulgar Latin *\*adventūra*, from Latin *adventūrus* "about to arrive", future active participle of *adveniō* "to arrive".
- Reference: Wiktionary (Latin), [advenio](https://en.wiktionary.org/wiki/advenio#Latin) — *adveniō* = *ad-* "toward" + *veniō* "come".

## convent

- Record: `{prefix:"con-", stem:"ven", suffix:null, literal:"with come", definition:"a building where nuns live and work together"}`
- Review: Confirmed `con-` + `ven`.
- Reference: Wiktionary, [convent](https://en.wiktionary.org/wiki/convent#English) — from Latin *conventus*, perfect participle of *convenio*; see *con-* + *venio*.

## convention

- Record: `{prefix:"con-", stem:"ven", suffix:"-ion", literal:"with come + act of", definition:"a large formal meeting of people who share an interest"}`
- Review: Confirmed `con-` + `ven` + `-ion`.
- Reference: Wiktionary, [convention](https://en.wiktionary.org/wiki/convention#English) — from Latin *conventiō* "meeting, assembling; agreement", from *conveniō* "come, gather or meet together", from *con-* "with, together" + *veniō* "come".

## event

- Record: `{prefix:"ex-", stem:"ven", suffix:null, literal:"out of come", definition:"something that happens, especially something important"}`
- Review: Confirmed `ex-` + `ven` (Latin *ē-* is a short form of *ex*).
- Reference: Wiktionary, [event](https://en.wiktionary.org/wiki/event#English) — from Latin *ēventus* "an event, occurrence", from *ēveniō* "to happen, … to come out", from *ē* "out of, from", short form of *ex* + *veniō* "come".

## intervene

- Record: `{prefix:"inter-", stem:"ven", suffix:null, literal:"between come", definition:"to step in to change what is happening"}`
- Review: Confirmed `inter-` + `ven`.
- Reference: Wiktionary, [intervene](https://en.wiktionary.org/wiki/intervene#English) — back-formation from *intervention*, and/or from Latin *interveniō* "come between".
- Reference: Wiktionary (Latin), [intervenio](https://en.wiktionary.org/wiki/intervenio#Latin) — *interveniō* = *inter-* "between" + *veniō* "come".

## intervention

- Record: `{prefix:"inter-", stem:"ven", suffix:"-ion", literal:"between come + act of", definition:"the act of stepping in to change what is happening"}`
- Review: Confirmed `inter-` + `ven` + `-ion`.
- Reference: Wiktionary, [intervention](https://en.wiktionary.org/wiki/intervention#English) — from Latin *interventiō*; morphologically *intervene* + *-tion*.

## invent

- Record: `{prefix:"in-", stem:"ven", suffix:null, literal:"into come", definition:"to create something new that did not exist before"}`
- Review: Confirmed `in-` + `ven`; replaced the "make up something untrue" sense.
- Reference: Wiktionary, [invent](https://en.wiktionary.org/wiki/invent#English) — from Latin *inventus*, perfect passive participle of *inveniō* "come upon, meet with, find, discover", from *in* "in, on" + *veniō* "come".

## invention

- Record: `{prefix:"in-", stem:"ven", suffix:"-ion", literal:"into come + act of", definition:"something new that someone has created"}`
- Review: Confirmed `in-` + `ven` + `-ion`; replaced the circular "the act of inventing".
- Reference: Wiktionary, [invention](https://en.wiktionary.org/wiki/invention#English) — from Latin *inventiō*, from *inveniō*, *invenīre* "to discover, find, invent", from *in-* + *veniō* "to come".

## inventory

- Record: `{prefix:"in-", stem:"ven", suffix:"-ory", literal:"into come + relating to", definition:"a complete list of items, such as the goods a store has"}`
- Review: Confirmed `in-` + `ven` + `-ory`.
- Reference: Wiktionary, [inventory](https://en.wiktionary.org/wiki/inventory#English) — from Medieval Latin *inventōrium*, alteration of Late Latin *inventārium*, from *inveniō* "to find out".

## prevent

- Record: `{prefix:"pre-", stem:"ven", suffix:null, literal:"before come", definition:"to stop something from happening"}`
- Review: Confirmed `pre-` + `ven` (Latin *prae-*).
- Reference: Wiktionary, [prevent](https://en.wiktionary.org/wiki/prevent#English) — from Latin *praeventus*, perfect passive participle of *praeveniō* "to anticipate", from *prae* "before" + *veniō* "to come".

## venture

- Record: `{prefix:null, stem:"ven", suffix:"-ure", literal:"come + result of", definition:"a new and risky project or journey"}`
- Review: Confirmed `ven` + `-ure` with a caveat: *venture* is a clipping of *adventure* (from Latin *adveniō*), so it lost the `ad-` prefix in English.
- Reference: Wiktionary, [venture](https://en.wiktionary.org/wiki/venture#English) — clipping of *adventure*.
- Reference: Wiktionary, [adventure](https://en.wiktionary.org/wiki/adventure#English) — from Latin *adventūrus*, future active participle of *adveniō* "to arrive".

## evidence

- Record: `{prefix:"ex-", stem:"vid", suffix:"-ence", literal:"out of see + state of", definition:"facts or signs that show something is true"}`
- Review: Confirmed `ex-` + `vid` + `-ence`.
- Reference: Wiktionary, [evidence](https://en.wiktionary.org/wiki/evidence#English) — from Latin *evidentia* "clearness, in Late Latin a proof", from *evidens* "clear, evident".
- Reference: Wiktionary (Latin), [evidens](https://en.wiktionary.org/wiki/evidens#Latin) — from *ē-* "out-, ex-" + *videō* "see".

## invisible

- Record: `{prefix:"in-", stem:"vid", suffix:"-ible", literal:"not see + able to be", definition:"impossible to see"}`
- Review: Confirmed `in-` (not) + `vid` + `-ible`.
- Reference: Wiktionary, [invisible](https://en.wiktionary.org/wiki/invisible#English) — from Late Latin *invīsibilis*; morphologically *in-* (inverse) + *visible*.
- Reference: Wiktionary (Latin), [invisibilis](https://en.wiktionary.org/wiki/invisibilis#Latin) — *invīsibilis* = *in-* "not" + *vīsibilis*.

## provide

- Record: `{prefix:"pro-", stem:"vid", suffix:null, literal:"forward see", definition:"to give someone something they need"}`
- Review: Confirmed `pro-` + `vid`.
- Reference: Wiktionary, [provide](https://en.wiktionary.org/wiki/provide#English) — from Latin *prōvideō*, *prōvidēre* "to foresee, act with foresight".
- Reference: Wiktionary (Latin), [provideo](https://en.wiktionary.org/wiki/provideo#Latin) — *prōvideō* = *prō-* "prior, fore-" + *videō* "to see".

## providence

- Record: `{prefix:"pro-", stem:"vid", suffix:"-ence", literal:"forward see + state of", definition:"care and guidance believed to come from God or nature"}`
- Review: Confirmed `pro-` + `vid` + `-ence`. The source definition named the city of Providence, Rhode Island; replaced it with the word's sense.
- Reference: Wiktionary, [providence](https://en.wiktionary.org/wiki/providence#English) — from Latin *prōvidentia* "providence, foresight", from the present participle of *prōvidēre* "to provide".

## supervision

- Record: `{prefix:"super-", stem:"vid", suffix:"-ion", literal:"above see + act of", definition:"the act of watching over people or work to make sure it is done right"}`
- Review: Confirmed `super-` + `vid` + `-ion`.
- Reference: Wiktionary, [supervision](https://en.wiktionary.org/wiki/supervision#English) — from Latin *supervisiō*.
- Reference: Wiktionary, [supervisor](https://en.wiktionary.org/wiki/supervisor#English) — from Latin *supervīsor*, from *supervideō*, in turn from *super* + *videō*.

## supervisor

- Record: `{prefix:"super-", stem:"vid", suffix:"-or", literal:"above see + one who", definition:"a person who is in charge of other people's work"}`
- Review: Confirmed `super-` + `vid` + `-or`.
- Reference: Wiktionary, [supervisor](https://en.wiktionary.org/wiki/supervisor#English) — from Latin *supervīsor*, from *supervideō*, in turn from *super* + *videō*.

## visible

- Record: `{prefix:null, stem:"vid", suffix:"-ible", literal:"see + able to be", definition:"able to be seen"}`
- Review: Confirmed `vid` + `-ible`.
- Reference: Wiktionary, [visible](https://en.wiktionary.org/wiki/visible#English) — from Late Latin *visibilis* "that may be seen", from Latin *videre* "to see".
- Reference: Wiktionary (Latin), [visibilis](https://en.wiktionary.org/wiki/visibilis#Latin) — *vīsibilis* = *videō* "see" + *-bilis*.

## vision

- Record: `{prefix:null, stem:"vid", suffix:"-ion", literal:"see + act of", definition:"the ability to see"}`
- Review: Confirmed `vid` + `-ion`; definition unchanged.
- Reference: Wiktionary, [vision](https://en.wiktionary.org/wiki/vision#English) — from Latin *vīsiō* "vision, seeing", from *visus* "that which is seen", from *videō* "to see" + *-iō*.

## conference

- Record: `{prefix:"con-", stem:"fer", suffix:"-ence", literal:"with carry + state of", definition:"a formal meeting where people discuss a topic"}`
- Review: Confirmed `con-` + `fer` + `-ence`.
- Reference: Wiktionary, [conference](https://en.wiktionary.org/wiki/conference#English) — from Medieval Latin *cōnferentia*, from Latin *cōnferēns*, … from *con-* + *ferō*.
- Reference: Wiktionary (Latin), [confero](https://en.wiktionary.org/wiki/confero#Latin) — *cōnferō* = *con-* "together" + *ferō* "to bear".

## difference

- Record: `{prefix:"dis-", stem:"fer", suffix:"-ence", literal:"apart carry + state of", definition:"the way in which two things are not alike"}`
- Review: Confirmed `dis-` + `fer` + `-ence`.
- Reference: Wiktionary, [difference](https://en.wiktionary.org/wiki/difference#English) — from Latin *differentia* "difference", from *differēns* "different", present participle of *differo*.
- Reference: Wiktionary (Latin), [differo](https://en.wiktionary.org/wiki/differo#Latin) — *differō* = *dis-* "apart" + *ferō* "carry, bear".

## different

- Record: `{prefix:"dis-", stem:"fer", suffix:"-ent", literal:"apart carry + being", definition:"not the same as another or each other"}`
- Review: Confirmed `dis-` + `fer` + `-ent`; replaced "differing from all others".
- Reference: Wiktionary, [different](https://en.wiktionary.org/wiki/different#English) — from Latin *differēns*, present active participle of *differō* "to differ".
- Reference: Wiktionary (Latin), [differo](https://en.wiktionary.org/wiki/differo#Latin) — *differō* = *dis-* "apart" + *ferō* "carry, bear".

## offer

- Record: `{prefix:"ob-", stem:"fer", suffix:null, literal:"toward carry", definition:"to hold out something for someone to take or accept"}`
- Review: Confirmed `ob-` + `fer`. The verb came into English by two routes, Old English *offrian* (religious senses) and Old French *ofrir* (other senses), both from Latin *offerō*. Replaced "a usually brief attempt". Literal changed from "carry against" to "carry toward", matching the source's literal gloss "to bring to".
- Reference: Wiktionary, [offer](https://en.wiktionary.org/wiki/offer#English) — (verb) "In the religious senses inherited from Old English *offrian* … otherwise from Old French *ofrir*. Both ultimately from Latin *offerō* 'to present, bestow, bring before' (literally 'to bring to'), from *ob* + *ferō* 'bring, carry'".
- Reference: Wiktionary (Latin), [offero](https://en.wiktionary.org/wiki/offero#Latin) — *offerō* = *ob-* "towards" + *ferō* "to bear, carry".

## prefer

- Record: `{prefix:"pre-", stem:"fer", suffix:null, literal:"before carry", definition:"to like one thing better than another"}`
- Review: Confirmed `pre-` + `fer` (Latin *prae-*).
- Reference: Wiktionary, [prefer](https://en.wiktionary.org/wiki/prefer#English) — from Anglo-Norman *preferer*, from Latin *praeferō*.
- Reference: Wiktionary (Latin), [praefero](https://en.wiktionary.org/wiki/praefero#Latin) — *praeferō* = *prae-* "before, in front" + *ferō* "to carry, to bear".

## refer

- Record: `{prefix:"re-", stem:"fer", suffix:null, literal:"back carry", definition:"to mention something, or to send someone to another person or place for help"}`
- Review: Confirmed `re-` + `fer`; replaced "be relevant to".
- Reference: Wiktionary, [refer](https://en.wiktionary.org/wiki/refer#English) — from Old French *referer*, from Latin *referre*.
- Reference: Wiktionary (Latin), [refero](https://en.wiktionary.org/wiki/refero#Latin) — *referō* = *re-* + *ferō* "bear, carry".

## reference

- Record: `{prefix:"re-", stem:"fer", suffix:"-ence", literal:"back carry + state of", definition:"a mention of something, or a source you look at for information"}`
- Review: Confirmed `re-` + `fer` + `-ence`.
- Reference: Wiktionary, [reference](https://en.wiktionary.org/wiki/reference#English) — from Medieval Latin *referentia*, … of *referēns*, present participle of *referō* "return, reply" (literally "carry back").

## suffer

- Record: `{prefix:"sub-", stem:"fer", suffix:null, literal:"under carry", definition:"to feel pain or go through something bad"}`
- Review: Confirmed `sub-` + `fer`.
- Reference: Wiktionary, [suffer](https://en.wiktionary.org/wiki/suffer#English) — from Latin *sufferō* "to offer, hold up, bear, suffer", from *sub-* "up, under" + *ferō* "to carry".

## transfer

- Record: `{prefix:"trans-", stem:"fer", suffix:null, literal:"across carry", definition:"the act of moving something or someone from one place to another"}`
- Review: Confirmed `trans-` + `fer`; definition kept close to the source.
- Reference: Wiktionary, [transfer](https://en.wiktionary.org/wiki/transfer#English) — from Latin *trānsferō* "to bear across".
- Reference: Wiktionary (Latin), [transfero](https://en.wiktionary.org/wiki/transfero#Latin) — *trānsferō* = *trāns-* "beyond" + *ferō* "to bear, carry".

## affect

- Record: `{prefix:"ad-", stem:"fac", suffix:null, literal:"to make", definition:"to have an influence on someone or something"}`
- Review: Confirmed `ad-` + `fac` (Latin *afficere*).
- Reference: Wiktionary, [affect](https://en.wiktionary.org/wiki/affect#English) — from Latin *affectāre*, from *affectus*, the participle stem of *afficere* "to act upon, influence, affect", from *ad-* + *facere* "to make, do".

## affection

- Record: `{prefix:"ad-", stem:"fac", suffix:"-ion", literal:"to make + state of", definition:"a feeling of fondness or love"}`
- Review: Confirmed `ad-` + `fac` + `-ion`.
- Reference: Wiktionary, [affection](https://en.wiktionary.org/wiki/affection#English) — from Latin *affectiōnem*, from *affectiō*; equivalent to *affect* + *-ion*.
- Reference: Wiktionary (Latin), [affectio](https://en.wiktionary.org/wiki/affectio#Latin) — *affectiō* = *afficiō* "to exert an influence on the body or mind" + *-tiō*.

## defect

- Record: `{prefix:"de-", stem:"fac", suffix:null, literal:"reverse do", definition:"a fault or flaw in something"}`
- Review: Confirmed `de-` + `fac`. Literal changed from "make down" to "undo", the source's literal gloss of *deficere*.
- Reference: Wiktionary, [defect](https://en.wiktionary.org/wiki/defect#English) — from Latin *defectus* "a failure, lack", from *deficere* "to fail, lack, literally 'undo'", from *de-* "of, from" + *facere* "to do".

## effect

- Record: `{prefix:"ex-", stem:"fac", suffix:null, literal:"out of make", definition:"a change that is caused by something"}`
- Review: Confirmed `ex-` + `fac`; replaced "an outward appearance".
- Reference: Wiktionary, [effect](https://en.wiktionary.org/wiki/effect#English) — from Latin *effectus* "an effect, tendency, purpose", from *efficiō* "accomplish, complete, effect".
- Reference: Wiktionary (Latin), [efficio](https://en.wiktionary.org/wiki/efficio#Latin) — *efficiō* = *ex-* "out of" + *faciō* "to do, to make".

## effective

- Record: `{prefix:"ex-", stem:"fac", suffix:"-ive", literal:"out of make + tending to", definition:"working well and producing the result you want"}`
- Review: Confirmed `ex-` + `fac` + `-ive`.
- Reference: Wiktionary, [effective](https://en.wiktionary.org/wiki/effective#English) — from Latin *effectīvus* "productive; effective", from *efficiō* "to make; to bring about", equivalent to *effect* + *-ive*.

## factor

- Record: `{prefix:null, stem:"fac", suffix:"-or", literal:"make + that which", definition:"one of the things that helps cause a result"}`
- Review: Confirmed `fac` + `-or`; replaced "an abstract part of something".
- Reference: Wiktionary, [factor](https://en.wiktionary.org/wiki/factor#English) — from Latin *factor* "a doer, maker, performer", from *factus* "done or made", perfect passive participle of *faciō* "do, make".

## perfect

- Record: `{prefix:"per-", stem:"fac", suffix:null, literal:"through make", definition:"having no mistakes or flaws"}`
- Review: Confirmed `per-` + `fac`; replaced the verb gloss with the common adjective sense.
- Reference: Wiktionary, [perfect](https://en.wiktionary.org/wiki/perfect#English) — from Latin *perfectus*, perfect passive participle of *perficere* "to finish", from *per-* "through, thorough" + *facere* "to do, to make".

## perfection

- Record: `{prefix:"per-", stem:"fac", suffix:"-ion", literal:"through make + state of", definition:"the state of being perfect"}`
- Review: Confirmed `per-` + `fac` + `-ion`.
- Reference: Wiktionary, [perfection](https://en.wiktionary.org/wiki/perfection#English) — from Latin *perfectiō*; *perfect* + *-ion*.
- Reference: Wiktionary (Latin), [perfectio](https://en.wiktionary.org/wiki/perfectio#Latin) — *perfectiō* = *perficiō* + *-tiō*.

## inject

- Record: `{prefix:"in-", stem:"ject", suffix:null, literal:"into throw", definition:"to put a liquid such as medicine into the body with a needle"}`
- Review: Confirmed `in-` + `ject`.
- Reference: Wiktionary, [inject](https://en.wiktionary.org/wiki/inject#English) — from Latin *iniectus*, participle of *iniciō* "to throw in", from *in-* + *iaciō* "I throw".

## injection

- Record: `{prefix:"in-", stem:"ject", suffix:"-ion", literal:"into throw + act of", definition:"the act of putting medicine into the body with a needle"}`
- Review: Confirmed `in-` + `ject` + `-ion`.
- Reference: Wiktionary, [injection](https://en.wiktionary.org/wiki/injection#English) — from Latin *iniectio*; equivalent to *inject* + *-ion*.
- Reference: Wiktionary (Latin), [inicio](https://en.wiktionary.org/wiki/inicio#Latin) — *iniciō* = *in-* "into" + *iaciō* "throw, hurl".

## object

- Record: `{prefix:"ob-", stem:"ject", suffix:null, literal:"against throw", definition:"a thing that you can see and touch"}`
- Review: Confirmed `ob-` + `ject`.
- Reference: Wiktionary, [object](https://en.wiktionary.org/wiki/object#English) — from Medieval Latin *obiectum* "object" (literally "thrown against"), from *obiectus*, perfect passive participle of *obiciō* "to throw against", from *ob* "against" + *iaciō* "to throw".

## objection

- Record: `{prefix:"ob-", stem:"ject", suffix:"-ion", literal:"against throw + act of", definition:"a reason or statement against something"}`
- Review: Confirmed `ob-` + `ject` + `-ion`.
- Reference: Wiktionary, [objection](https://en.wiktionary.org/wiki/objection#English) — from Latin *obiectio*; equivalent to *object* + *-ion*.
- Reference: Wiktionary (Latin), [obicio](https://en.wiktionary.org/wiki/obicio#Latin) — *obiciō* = *ob-* "towards, against" + *iaciō* "to throw, hurl".

## objective

- Record: `{prefix:"ob-", stem:"ject", suffix:"-ive", literal:"against throw + relating to", definition:"a goal you are trying to reach; also, fair and not influenced by personal feelings"}`
- Review: Confirmed `ob-` + `ject` + `-ive`.
- Reference: Wiktionary, [objective](https://en.wiktionary.org/wiki/objective#English) — from Medieval Latin *obiectīvus*; *object* + *-ive*.
- Reference: Wiktionary (Latin), [obiectivus](https://en.wiktionary.org/wiki/obiectivus#Latin) — *obiectīvus* = *obiciō* "to present, expose" + *-īvus*.

## project

- Record: `{prefix:"pro-", stem:"ject", suffix:null, literal:"forward throw", definition:"a planned piece of work with a goal"}`
- Review: Confirmed `pro-` + `ject`; replaced "communicate vividly".
- Reference: Wiktionary, [project](https://en.wiktionary.org/wiki/project#English) — from Latin *prōiectus*, perfect passive participle of *prōiciō* "throw forth, extend; expel".
- Reference: Wiktionary (Latin), [proicio](https://en.wiktionary.org/wiki/proicio#Latin) — *prōiciō* = *prō-* + *iaciō* "throw, hurl".

## reject

- Record: `{prefix:"re-", stem:"ject", suffix:null, literal:"back throw", definition:"to refuse to accept something"}`
- Review: Confirmed `re-` + `ject`.
- Reference: Wiktionary, [reject](https://en.wiktionary.org/wiki/reject#English) — from Latin *reiectus*, past participle of *reicere* "to throw back", from *re-* "back" + *iacere* "to throw".

## rejection

- Record: `{prefix:"re-", stem:"ject", suffix:"-ion", literal:"back throw + act of", definition:"the act of refusing to accept something"}`
- Review: Confirmed `re-` + `ject` + `-ion`.
- Reference: Wiktionary, [rejection](https://en.wiktionary.org/wiki/rejection#English) — from French *réjection* or directly from Latin *reiectiōnem*, accusative of *reiectiō*.
- Reference: Wiktionary (Latin), [reicio](https://en.wiktionary.org/wiki/reicio#Latin) — *reiciō* = *re-* + *iaciō* "throw, hurl".

## subject

- Record: `{prefix:"sub-", stem:"ject", suffix:null, literal:"under throw", definition:"a topic you study or talk about"}`
- Review: Confirmed `sub-` + `ject`.
- Reference: Wiktionary, [subject](https://en.wiktionary.org/wiki/subject#English) — from Latin *subiectus* "lying under or near", … past participle of *subiciō* "throw, lay, place", from *sub* "under" + *iaciō* "throw, hurl".

## conservative

- Record: `{prefix:"con-", stem:"serv", suffix:"-ive", literal:"completely keep + tending to", definition:"preferring to keep things the way they are, and careful about change"}`
- Review: Confirmed `con-` + `serv` + `-ive` (via *conserve* + *-ative*). Literal changed from "keep with" to "preserve": here *com-* is intensive, and Latin *cōnservāre* means "to keep, preserve".
- Reference: Wiktionary, [conservative](https://en.wiktionary.org/wiki/conservative#English) — from Middle French *conservatif*, from Latin *cōnservō* "to preserve"; equivalent to *conserve* + *-ative*.
- Reference: Wiktionary, [conserve](https://en.wiktionary.org/wiki/conserve#English) — from Latin *conservare* "to keep, preserve", from *com-* (intensive prefix) + *servo* "keep watch, maintain".

## deserve

- Record: `{prefix:"de-", stem:"serv", suffix:null, literal:"completely serve", definition:"to have earned something because of what you have done"}`
- Review: Confirmed `de-` + `serv`, but from *serviō* "serve", not *servō* "keep". Literal changed from "keep down" to "serve zealously", the Latin entry's sense of *dēserviō*.
- Reference: Wiktionary, [deserve](https://en.wiktionary.org/wiki/deserve#English) — from Old French *deservir*, from Latin *dēserviō*, from *dē-* + *serviō*.
- Reference: Wiktionary (Latin), [deservio](https://en.wiktionary.org/wiki/deservio#Latin) — *dēserviō* = *de-* + *serviō*: "to serve zealously; to devote (oneself) to".

## observation

- Record: `{prefix:"ob-", stem:"serv", suffix:"-ion", literal:"toward watch + act of", definition:"the act of watching something carefully"}`
- Review: Confirmed as *observe* + *-ation*. Literal changed from "keep against" to "watch over" (see *observe*).
- Reference: Wiktionary, [observation](https://en.wiktionary.org/wiki/observation#English) — from Middle French *observacion*, and a learned borrowing from Latin *observātiō*; morphologically *observe* + *-ation*.

## observe

- Record: `{prefix:"ob-", stem:"serv", suffix:null, literal:"toward watch", definition:"to watch something carefully, or to notice it"}`
- Review: Confirmed `ob-` + `serv`. Literal changed from "keep against" to "watch over": the source glosses *ob-* here as "before", and Latin *observō* means "to watch, keep watch over".
- Reference: Wiktionary, [observe](https://en.wiktionary.org/wiki/observe#English) — from Latin *observō* "to watch", from *ob-* "before" + *servō* "to keep".
- Reference: Wiktionary (Latin), [observo](https://en.wiktionary.org/wiki/observo#Latin) — *observō* = *ob-* + *servō* "watch, keep safe"; "to observe, watch, pay attention to; to guard, keep watch over".

## preserve

- Record: `{prefix:"pre-", stem:"serv", suffix:null, literal:"before keep", definition:"to keep something safe or in good condition"}`
- Review: Confirmed `pre-` + `serv` (Latin *prae-*); replaced the jam sense with the verb.
- Reference: Wiktionary, [preserve](https://en.wiktionary.org/wiki/preserve#English) — from Late Latin *praeservāre* "guard beforehand", from *prae* "before" + *servāre* "maintain, keep".

## reservation

- Record: `{prefix:"re-", stem:"serv", suffix:"-ion", literal:"back keep + act of", definition:"an arrangement to save a seat, room, or table for someone"}`
- Review: Confirmed as *reserve* + *-ation*; chose the everyday booking sense.
- Reference: Wiktionary, [reservation](https://en.wiktionary.org/wiki/reservation#English) — from Middle French *reservation*, equivalent to *reserve* + *-ation*.
- Reference: Wiktionary (Latin), [reservo](https://en.wiktionary.org/wiki/reservo#Latin) — *reservō* = *re-* "again, back" + *servō* "save; preserve".

## reserve

- Record: `{prefix:"re-", stem:"serv", suffix:null, literal:"back keep", definition:"to save something for later or for a particular person"}`
- Review: Confirmed `re-` + `serv`; replaced the "formality of manner" noun sense.
- Reference: Wiktionary, [reserve](https://en.wiktionary.org/wiki/reserve#English) — from Old French *reserver*, from Latin *reservō* "to reserve, retain".
- Reference: Wiktionary (Latin), [reservo](https://en.wiktionary.org/wiki/reservo#Latin) — *reservō* = *re-* "again, back" + *servō* "save; preserve"; "to keep or hold back".

## servant

- Record: `{prefix:null, stem:"serv", suffix:"-ant", literal:"serve + one who", definition:"a person whose job is to serve others, especially in a home"}`
- Review: Confirmed `serv` + `-ant`, from *serviō* "serve". Literal changed from "keep" to "serve".
- Reference: Wiktionary, [servant](https://en.wiktionary.org/wiki/servant#English) — from Old French *servant*, from the present participle of the verb *servir*; morphologically *serve* + *-ant*.
- Reference: Wiktionary, [serve](https://en.wiktionary.org/wiki/serve#English) — from Old French *servir*, from Latin *serviō* "be a slave; serve".

## server

- Record: `{prefix:null, stem:"serv", suffix:"-er", literal:"serve + one who", definition:"a person who serves food, or a computer that provides data to other computers"}`
- Review: Confirmed as *serve* + *-er*. Literal changed from "keep" to "serve"; replaced the tennis-only gloss.
- Reference: Wiktionary, [server](https://en.wiktionary.org/wiki/server#English) — from Middle English *servere*, equivalent to *serve* + *-er*.
- Reference: Wiktionary, [serve](https://en.wiktionary.org/wiki/serve#English) — from Old French *servir*, from Latin *serviō* "be a slave; serve".

## attend

- Record: `{prefix:"ad-", stem:"tend", suffix:null, literal:"to stretch", definition:"to be present at an event, or to pay attention to something"}`
- Review: Confirmed `ad-` + `tend` (Latin *attendō*); replaced "take charge of".
- Reference: Wiktionary, [attend](https://en.wiktionary.org/wiki/attend#English) — from Middle English *attenden* "to devote oneself (to a task); to pay attention to …".
- Reference: Wiktionary (Latin), [attendo](https://en.wiktionary.org/wiki/attendo#Latin) — *attendō* = *ad-* + *tendō* "stretch, extend".

## attendance

- Record: `{prefix:"ad-", stem:"tend", suffix:"-ance", literal:"to stretch + state of", definition:"the act of being present, or the number of people who are present"}`
- Review: Confirmed `ad-` + `tend` + `-ance`.
- Reference: Wiktionary, [attendance](https://en.wiktionary.org/wiki/attendance#English) — from Old French *atendance*, from *atendre* "to attend, listen".
- Reference: Wiktionary (Latin), [attendo](https://en.wiktionary.org/wiki/attendo#Latin) — *attendō* = *ad-* + *tendō* "stretch, extend".

## attendant

- Record: `{prefix:"ad-", stem:"tend", suffix:"-ant", literal:"to stretch + one who", definition:"a person whose job is to help or serve people"}`
- Review: Confirmed as *attend* + *-ant*; chose the common job sense.
- Reference: Wiktionary, [attendant](https://en.wiktionary.org/wiki/attendant#English) — from Old French *attendant*; *attend* + *-ant*.

## extend

- Record: `{prefix:"ex-", stem:"tend", suffix:null, literal:"out of stretch", definition:"to make something longer or larger, or to reach out"}`
- Review: Confirmed `ex-` + `tend`; replaced the circular definition.
- Reference: Wiktionary, [extend](https://en.wiktionary.org/wiki/extend#English) — from Old French *estendre*, from Latin *extendō* "to stretch out".
- Reference: Wiktionary (Latin), [extendo](https://en.wiktionary.org/wiki/extendo#Latin) — *extendō* = *ex-* + *tendō* "stretch".

## intend

- Record: `{prefix:"in-", stem:"tend", suffix:null, literal:"into stretch", definition:"to plan or mean to do something"}`
- Review: Confirmed `in-` + `tend`; replaced "design or destine".
- Reference: Wiktionary, [intend](https://en.wiktionary.org/wiki/intend#English) — from Old French *entendre*, from Latin *intendō*, *intendere*.
- Reference: Wiktionary (Latin), [intendo](https://en.wiktionary.org/wiki/intendo#Latin) — *intendō* = *in-* + *tendō*.

## intense

- Record: `{prefix:"in-", stem:"tend", suffix:null, literal:"into stretch", definition:"very strong or extreme"}`
- Review: Confirmed `in-` + `tend` (Latin *intēnsus*, "stretched tight"); replaced the circular definition.
- Reference: Wiktionary, [intense](https://en.wiktionary.org/wiki/intense#English) — from Old French *intense*, or directly from Latin *intēnsus* "strained, stretched tight; intense".
- Reference: Wiktionary (Latin), [intensus](https://en.wiktionary.org/wiki/intensus#Latin) — *intēnsus*: perfect passive participle of *intendō*.

## intensity

- Record: `{prefix:"in-", stem:"tend", suffix:"-ity", literal:"into stretch + quality of", definition:"how strong or extreme something is"}`
- Review: Confirmed as *intense* + *-ity*.
- Reference: Wiktionary, [intensity](https://en.wiktionary.org/wiki/intensity#English) — *intense* + *-ity*; compare Medieval Latin *intensitas*.

## pretend

- Record: `{prefix:"pre-", stem:"tend", suffix:null, literal:"before stretch", definition:"to act as if something is true when it is not, especially in play"}`
- Review: Confirmed `pre-` + `tend` (Latin *prae-*); replaced the noun gloss with the verb.
- Reference: Wiktionary, [pretend](https://en.wiktionary.org/wiki/pretend#English) — from Latin *praetendo*, *praetendere* "to put forward, hold out, pretend", from *prae-* + *tendō* "stretch".

## attract

- Record: `{prefix:"ad-", stem:"tract", suffix:null, literal:"to pull", definition:"to pull something or someone toward you"}`
- Review: Confirmed `ad-` + `tract`; replaced the circular "be attractive to".
- Reference: Wiktionary, [attract](https://en.wiktionary.org/wiki/attract#English) — from Latin *attractus*, past participle of *attrahere* "to draw to, attract", from *ad* "to" + *trahere* "to draw".

## attraction

- Record: `{prefix:"ad-", stem:"tract", suffix:"-ion", literal:"to pull + act of", definition:"the power to pull or draw things toward it, or something people enjoy visiting"}`
- Review: Confirmed `ad-` + `tract` + `-ion`.
- Reference: Wiktionary, [attraction](https://en.wiktionary.org/wiki/attraction#English) — from Latin *attractio*, from past participle of *attrahō* (= *ad* + *trahō*); equivalent to *attract* + *-ion*.

## attractive

- Record: `{prefix:"ad-", stem:"tract", suffix:"-ive", literal:"to pull + tending to", definition:"pleasing or interesting to look at or think about"}`
- Review: Confirmed `ad-` + `tract` + `-ive`.
- Reference: Wiktionary, [attractive](https://en.wiktionary.org/wiki/attractive#English) — from Late Latin *attractīvus*, equivalent to *attract* + *-ive*.
- Reference: Wiktionary (Latin), [attraho](https://en.wiktionary.org/wiki/attraho#Latin) — *attrahō* = *ad-* + *trahō* "drag".

## contract

- Record: `{prefix:"con-", stem:"tract", suffix:null, literal:"together pull", definition:"a written agreement that people must follow by law"}`
- Review: Confirmed `con-` + `tract`; simplified the definition. Literal changed from "pull with" to "pull together", matching *contrahō* "bring together".
- Reference: Wiktionary, [contract](https://en.wiktionary.org/wiki/contract#English) — from Latin *contractus*, from *contrahere* "to bring together, … to conclude a bargain", from *con-* "with, together" + *trahere* "to draw, to pull".

## contractor

- Record: `{prefix:"con-", stem:"tract", suffix:"-or", literal:"together pull + one who", definition:"a person or company hired to do a job, such as building"}`
- Review: Confirmed `con-` + `tract` + `-or`; chose the everyday builder sense. Literal changed from "pull with" to "pull together", matching *contrahō* "bring together".
- Reference: Wiktionary, [contractor](https://en.wiktionary.org/wiki/contractor#English) — from Late Latin *contractor*, from *contract-*, stem of *contractus* + *-tor*.
- Reference: Wiktionary (Latin), [contraho](https://en.wiktionary.org/wiki/contraho#Latin) — *contrahō* = *con-* + *trahō* "drag".

## distract

- Record: `{prefix:"dis-", stem:"tract", suffix:null, literal:"apart pull", definition:"to pull someone's attention away from something"}`
- Review: Confirmed `dis-` + `tract`.
- Reference: Wiktionary, [distract](https://en.wiktionary.org/wiki/distract#English) — from Latin *distractus*, from *distrahō* "to pull apart", from *dis-* + *trahō* "to pull".

## distraction

- Record: `{prefix:"dis-", stem:"tract", suffix:"-ion", literal:"apart pull + act of", definition:"something that takes your attention away from what you are doing"}`
- Review: Confirmed `dis-` + `tract` + `-ion`; replaced "mental turmoil".
- Reference: Wiktionary, [distraction](https://en.wiktionary.org/wiki/distraction#English) — from Middle French *distraction*, from Latin *distractio*; equivalent to *distract* + *-ion*.
- Reference: Wiktionary (Latin), [distraho](https://en.wiktionary.org/wiki/distraho#Latin) — *distrahō* = *dis-* + *trahō* "to drag".

## extract

- Record: `{prefix:"ex-", stem:"tract", suffix:null, literal:"out of pull", definition:"to pull or take something out"}`
- Review: Confirmed `ex-` + `tract`; replaced the noun "passage" sense with the verb.
- Reference: Wiktionary, [extract](https://en.wiktionary.org/wiki/extract#English) — from Latin *extractum*, neuter perfect passive participle of *extrahō*, from *ex-* "out of" + *trahō* "to drag".

## tractor

- Record: `{prefix:null, stem:"tract", suffix:"-or", literal:"pull + that which", definition:"a powerful vehicle used for pulling farm machinery"}`
- Review: Confirmed `tract` + `-or`; replaced the truck-cab gloss with the common farm sense.
- Reference: Wiktionary, [tractor](https://en.wiktionary.org/wiki/tractor#English) — formed from Latin *tractus*, perfect passive participle of *trahō*, *trahere* "to pull", + agent noun suffix *-or*.

## addict

- Record: `{prefix:"ad-", stem:"dict", suffix:null, literal:"to say", definition:"a person who cannot stop using a harmful substance or repeating a harmful habit"}`
- Review: Confirmed `ad-` + `dict` (Latin *addīcō*, *ad-* + *dīcō* "say"). Definition simplified.
- Reference: Wiktionary, [addict](https://en.wiktionary.org/wiki/addict#English) — from Latin *addictus*, past participle of *addīcō* "deliver; devote; surrender", from *ad-* "to, towards, at" + *dīcō* "say; declare".
- Reference: Wiktionary (Latin), [addictus](https://en.wiktionary.org/wiki/addictus#Latin) — "handed over, having been handed over"; as a noun, "a debt slave; a person who has been bound as a slave to his creditor".

## addiction

- Record: `{prefix:"ad-", stem:"dict", suffix:"-ion", literal:"to say + state of", definition:"a strong need to keep using something harmful or doing something harmful"}`
- Review: Confirmed as *addict* + *-ion*.
- Reference: Wiktionary, [addiction](https://en.wiktionary.org/wiki/addiction#English) — *addict* + *-ion*; compare Latin *addictio* "an adjudging, an award".
- Reference: Wiktionary (Latin), [addico](https://en.wiktionary.org/wiki/addico#Latin) — *addīcō* = *ad-* "to, towards, at" + *dīcō* "say, affirm, tell".

## dedicate

- Record: `{prefix:"de-", stem:"dict", suffix:"-ate", literal:"completely proclaim + to make", definition:"to give your time and effort to something, or to honor someone with a work such as a book"}`
- Review: Confirmed `de-` + `dict` + `-ate` with a caveat: Latin *dēdicō* is *dē-* + *dicō* (first conjugation, "dedicate"), which the Latin *dicō* entry, citing de Vaan, lists as a derivative of *dīcō* "say". Literal changed from "say down" to "proclaim", a sense of *dēdicō*.
- Reference: Wiktionary, [dedicate](https://en.wiktionary.org/wiki/dedicate#English) — from Latin *dēdicātus*, the perfect passive participle of *dēdicō*.
- Reference: Wiktionary (Latin), [dico](https://en.wiktionary.org/wiki/dico#Latin) — (*dicō*, *dicāre*) per de Vaan, a derivative of *dīcō*: "*dicāre* 'to assign, dedicate; indicate'".
- Reference: Wiktionary (Latin), [dedico](https://en.wiktionary.org/wiki/dedico#Latin) — *dēdicō* = *dē-* + *dicō*: "to dedicate, consecrate; to proclaim".

## dedication

- Record: `{prefix:"de-", stem:"dict", suffix:"-ion", literal:"completely proclaim + act of", definition:"hard work and loyalty given to a task or purpose"}`
- Review: Confirmed `de-` + `dict` + `-ion`; see the *dedicate* caveat. Literal changed from "say down" to "proclaim".
- Reference: Wiktionary, [dedication](https://en.wiktionary.org/wiki/dedication#English) — from Latin *dēdicātiō*, equivalent to *dēdicātus* + *-iōn*.

## indicate

- Record: `{prefix:"in-", stem:"dict", suffix:"-ate", literal:"into say + to make", definition:"to point out or show something"}`
- Review: Confirmed `in-` + `dict` + `-ate`. The English entry gives *in-* + *dicō* "to declare, (originally) to point"; the Latin entry derives *indicō* from *index*, which is itself *in* + *dīcō*. Literal changed from "say into" to "point out", the sense of *indicō*.
- Reference: Wiktionary, [indicate](https://en.wiktionary.org/wiki/indicate#English) — from Latin *indicātus*, perfect passive participle of *indicō* "to point out, indicate", from *in-* "in, to" + *dicō* "to declare, (originally) to point".
- Reference: Wiktionary (Latin), [index](https://en.wiktionary.org/wiki/index#Latin) — *index* = *in* + *dīcō* "to say, indicate" + *-s*.

## indication

- Record: `{prefix:"in-", stem:"dict", suffix:"-ion", literal:"into say + act of", definition:"a sign that shows something is true or likely"}`
- Review: Confirmed `in-` + `dict` + `-ion`; see *indicate*.
- Reference: Wiktionary, [indication](https://en.wiktionary.org/wiki/indication#English) — from Latin *indicātiō* "a showing, indicating", from *indicō* "point out, indicate, show"; *indicate* + *-ion*.

## predict

- Record: `{prefix:"pre-", stem:"dict", suffix:null, literal:"before say", definition:"to say what will happen in the future"}`
- Review: Confirmed `pre-` + `dict` (Latin *prae-*).
- Reference: Wiktionary, [predict](https://en.wiktionary.org/wiki/predict#English) — from Latin *praedicō* "to mention beforehand" (perfect passive participle *praedictus*), from *prae-* "before" + *dīcō* "to say".
- Reference: Wiktionary (Latin), [praedico](https://en.wiktionary.org/wiki/praedico#Latin) — (Etymology 2) *praedīcō* = *prae-* "before, in front" + *dīcō* "say, tell".

## predictable

- Record: `{prefix:"pre-", stem:"dict", suffix:"-able", literal:"before say + able to be", definition:"easy to know about before it happens"}`
- Review: Confirmed as *predict* + *-able*.
- Reference: Wiktionary, [predictable](https://en.wiktionary.org/wiki/predictable#English) — *predict* + *-able*.

## collect

- Record: `{prefix:"con-", stem:"lect", suffix:null, literal:"together gather", definition:"to gather things together"}`
- Review: Confirmed `con-` + `lect`. Literal changed from "read with" to "gather together": Latin *legō* here means "gather".
- Reference: Wiktionary, [collect](https://en.wiktionary.org/wiki/collect#English) — from Latin *collecta*, feminine of *collectus*.
- Reference: Wiktionary (Latin), [colligo](https://en.wiktionary.org/wiki/colligo#Latin) — *colligō* = *con-* + *legō* "bring together, gather, collect".

## collection

- Record: `{prefix:"con-", stem:"lect", suffix:"-ion", literal:"together gather + act of", definition:"a group of things gathered together"}`
- Review: Confirmed `con-` + `lect` + `-ion`. Literal changed from "read with" to "gather together"; replaced "request for a sum of money".
- Reference: Wiktionary, [collection](https://en.wiktionary.org/wiki/collection#English) — from Latin *collēctiō*, from *collēctus*, from *colligō* "collect together", composed of *con* + *legō* "bring together, gather, collect".

## collective

- Record: `{prefix:"con-", stem:"lect", suffix:"-ive", literal:"together gather + relating to", definition:"shared or done by a group of people"}`
- Review: Confirmed `con-` + `lect` + `-ive`. Literal changed from "read with" to "gather together".
- Reference: Wiktionary, [collective](https://en.wiktionary.org/wiki/collective#English) — from Latin *collēctīvus*, from *collēctus*, past participle of *colligō* "to collect", from *com-* "together" + *legō* "to gather".

## collector

- Record: `{prefix:"con-", stem:"lect", suffix:"-or", literal:"together gather + one who", definition:"a person who collects things"}`
- Review: Confirmed `con-` + `lect` + `-or`. Literal changed from "read with" to "gather together"; definition unchanged.
- Reference: Wiktionary, [collector](https://en.wiktionary.org/wiki/collector#English) — from Late Latin *collēctor*, from *colligō* "to gather together".

## election

- Record: `{prefix:"ex-", stem:"lect", suffix:"-ion", literal:"out choose + act of", definition:"the process of choosing someone by voting"}`
- Review: Confirmed `ex-` + `lect` + `-ion`. Literal changed from "read out of" to "choose out".
- Reference: Wiktionary, [election](https://en.wiktionary.org/wiki/election#English) — from Latin *ēlectiō* "choice, selection", from *ēligō* "to pluck out, to choose".
- Reference: Wiktionary (Latin), [eligo](https://en.wiktionary.org/wiki/eligo#Latin) — *ēligō* = *ex-* "out of, from" + *legō* "to choose, select".

## lecture

- Record: `{prefix:null, stem:"lect", suffix:"-ure", literal:"read + result of", definition:"a talk given to teach people about a subject"}`
- Review: Confirmed `lect` + `-ure` (literal "read" kept: *lectūra* means "reading"). Replaced "a lengthy rebuke".
- Reference: Wiktionary, [lecture](https://en.wiktionary.org/wiki/lecture#English) — from Late Latin *lectura* "reading", from Latin *lectus*, past participle of *legō* "to read, recite".

## select

- Record: `{prefix:"se-", stem:"lect", suffix:null, literal:"apart choose", definition:"to choose something carefully from a group"}`
- Review: Confirmed `se-` + `lect`. Literal changed from "read apart" to "choose apart"; replaced the adjective "of superior grade" with the verb.
- Reference: Wiktionary, [select](https://en.wiktionary.org/wiki/select#English) — from Latin *sēlēctus*, perfect passive participle of *sēligō* "choose out, select", from *sē-* "without; apart" + *legō* "gather, select".

## selection

- Record: `{prefix:"se-", stem:"lect", suffix:"-ion", literal:"apart choose + act of", definition:"the act of choosing, or a group of things chosen"}`
- Review: Confirmed `se-` + `lect` + `-ion`. Literal changed from "read apart" to "choose apart".
- Reference: Wiktionary, [selection](https://en.wiktionary.org/wiki/selection#English) — from Latin *sēlēctiō* "the act of choosing out, selection", from *sēligō*, from *sē-* "apart" + *legō* "gather, select".

## compensate

- Record: `{prefix:"con-", stem:"pend", suffix:"-ate", literal:"together weigh + to make", definition:"to make up for something, such as a loss or a lack"}`
- Review: Confirmed `con-` + `pend` + `-ate` via *pēnsō*, the frequentative of *pendō* "weigh". Literal changed from "hang with" to "weigh together".
- Reference: Wiktionary, [compensate](https://en.wiktionary.org/wiki/compensate#English) — from Latin *compēnsātus*, perfect passive participle of *compensō* "to weigh together one thing against another, balance, make good".
- Reference: Wiktionary (Latin), [compenso](https://en.wiktionary.org/wiki/compenso#Latin) — *compēnsō* = *con-* + *pēnsō*; *pēnsō*: frequentative of *pendō*.

## compensation

- Record: `{prefix:"con-", stem:"pend", suffix:"-ion", literal:"together weigh + act of", definition:"something given to make up for a loss or to pay for work"}`
- Review: Confirmed `con-` + `pend` + `-ion`; see *compensate*. Literal changed from "hang with" to "weigh together".
- Reference: Wiktionary, [compensation](https://en.wiktionary.org/wiki/compensation#English) — from Latin *compensātiō*; equivalent to *compensate* + *-ion*.

## depend

- Record: `{prefix:"de-", stem:"pend", suffix:null, literal:"down hang", definition:"to need or rely on someone or something"}`
- Review: Confirmed `de-` + `pend` (Latin *dēpendeō*, "hang down").
- Reference: Wiktionary, [depend](https://en.wiktionary.org/wiki/depend#English) — from Middle English *dependen*, from Old French *dependre*, from Latin *dependeō*.
- Reference: Wiktionary (Latin), [dependeo](https://en.wiktionary.org/wiki/dependeo#Latin) — *dēpendeō* = *dē-* + *pendeō* "to be suspended, hang".

## dependent

- Record: `{prefix:"de-", stem:"pend", suffix:"-ent", literal:"down hang + being", definition:"needing someone or something for support"}`
- Review: Confirmed `de-` + `pend` + `-ent`.
- Reference: Wiktionary, [dependent](https://en.wiktionary.org/wiki/dependent#English) — from Middle French *dependant* and Latin *dēpendēns* (present participle of *dēpendeō* "to depend"); *depend* + *-ent*.

## expense

- Record: `{prefix:"ex-", stem:"pend", suffix:null, literal:"out weigh", definition:"the money spent on something"}`
- Review: Confirmed `ex-` + `pend`. Literal changed from "hang out of" to "weigh out": Latin *expendō* is *ex-* + *pendō* "weigh".
- Reference: Wiktionary, [expense](https://en.wiktionary.org/wiki/expense#English) — from Late Latin *expēnsa*, from Latin *expendō*.
- Reference: Wiktionary (Latin), [expendo](https://en.wiktionary.org/wiki/expendo#Latin) — *expendō* = *ex-* + *pendō* "weigh, weigh out".

## expensive

- Record: `{prefix:"ex-", stem:"pend", suffix:"-ive", literal:"out weigh + tending to", definition:"costing a lot of money"}`
- Review: Confirmed `ex-` + `pend` + `-ive`. Literal changed from "hang out of" to "weigh out".
- Reference: Wiktionary, [expensive](https://en.wiktionary.org/wiki/expensive#English) — from Latin *\*expēnsīvus*, from *expendō* "to weigh out (money), to pay out"; *expense* + *-ive*.

## pension

- Record: `{prefix:null, stem:"pend", suffix:"-ion", literal:"weigh + act of", definition:"money paid regularly to someone after they retire"}`
- Review: Confirmed `pend` + `-ion`. Literal changed from "hang" to "weigh": Latin *pēnsiō* comes from *pendō* "to weigh". Replaced the verb gloss.
- Reference: Wiktionary, [pension](https://en.wiktionary.org/wiki/pension#English) — from Latin *pēnsiō* "payment, weight, rent, compensation", from the participle stem of *pendō* "to weigh".

## suspension

- Record: `{prefix:"sub-", stem:"pend", suffix:"-ion", literal:"under hang + act of", definition:"the act of hanging something, or a short stop or pause"}`
- Review: Confirmed `sub-` + `pend` + `-ion`; replaced the circular definition.
- Reference: Wiktionary, [suspension](https://en.wiktionary.org/wiki/suspension#English) — from Late Latin *suspensiō*, from *suspendo* "to hang up, to suspend", from *sub-* "under" + *pendo* "to hang, to suspend".

## consent

- Record: `{prefix:"con-", stem:"sens", suffix:null, literal:"with feel", definition:"permission or agreement to let something happen"}`
- Review: Confirmed `con-` + `sens`.
- Reference: Wiktionary, [consent](https://en.wiktionary.org/wiki/consent#English) — from Latin *cōnsentiō* "to agree; to assent, consent", itself from *com-* "with" + *sentiō* "to feel".

## insensitive

- Record: `{prefix:"in-", stem:"sens", suffix:"-ive", literal:"not feel + tending to", definition:"not caring about other people's feelings"}`
- Review: Confirmed *in-* (not) + *sensitive*. Literal changed from "feel into" to "not feel".
- Reference: Wiktionary, [insensitive](https://en.wiktionary.org/wiki/insensitive#English) — *in-* (not) + *sensitive*.
- Reference: Wiktionary, [sensitive](https://en.wiktionary.org/wiki/sensitive#English) — from Middle French *sensitif*, from Medieval Latin *sensitivus*.
- Reference: Wiktionary (Latin), [sensitivus](https://en.wiktionary.org/wiki/sensitivus#Latin) — Medieval Latin irregular formation from *sentiō* "to feel".

## nonsense

- Record: `{prefix:"non-", stem:"sens", suffix:null, literal:"no sense", definition:"words or ideas that make no sense"}`
- Review: Confirmed *non-* + *sense* with a caveat: English *sense* is partly from Latin *sēnsus* (from *sentiō*) and partly of Germanic origin. Literal changed from "feel not" to "no sense"; replaced the adjective gloss with the noun.
- Reference: Wiktionary, [nonsense](https://en.wiktionary.org/wiki/nonsense#English) — from *non-* "no, none, lack of" + *sense*, from c. 1610.
- Reference: Wiktionary, [sense](https://en.wiktionary.org/wiki/sense#English) — partly from Latin *sēnsus* "sensation, feeling, meaning", from *sentiō* "feel, perceive"; partly of Germanic origin.

## resent

- Record: `{prefix:"re-", stem:"sens", suffix:null, literal:"back feel", definition:"to feel angry about something you think is unfair"}`
- Review: Confirmed `re-` + `sens` via Old French *re-* + *sentir* "to feel".
- Reference: Wiktionary, [resent](https://en.wiktionary.org/wiki/resent#English) — from Old French *resentir*, from *re-* + *sentir* "to feel".

## sensation

- Record: `{prefix:null, stem:"sens", suffix:"-ion", literal:"feel + act of", definition:"a feeling in the body, such as warmth or pain"}`
- Review: Confirmed `sens` + `-ion`; replaced the "dazzlingly skilled person" sense.
- Reference: Wiktionary, [sensation](https://en.wiktionary.org/wiki/sensation#English) — from Medieval Latin *sensatio*, from Latin *sensus*.
- Reference: Wiktionary (Latin), [sensatio](https://en.wiktionary.org/wiki/sensatio#Latin) — *sēnsus* + *-ātiō*.

## sensible

- Record: `{prefix:null, stem:"sens", suffix:"-ible", literal:"feel + able to", definition:"showing good judgment"}`
- Review: Confirmed `sens` + `-ible`; chose the common modern sense.
- Reference: Wiktionary, [sensible](https://en.wiktionary.org/wiki/sensible#English) — from Latin *sēnsibilis* "perceptible by the senses, having feeling, sensible", from *sentiō* "to feel, perceive".

## sensitive

- Record: `{prefix:null, stem:"sens", suffix:"-ive", literal:"feel + tending to", definition:"quick to notice or react to things, including other people's feelings"}`
- Review: Confirmed `sens` + `-ive`.
- Reference: Wiktionary, [sensitive](https://en.wiktionary.org/wiki/sensitive#English) — from Middle French *sensitif*, from Medieval Latin *sensitivus*; *sense* + *-ite* + *-ive*.
- Reference: Wiktionary (Latin), [sensitivus](https://en.wiktionary.org/wiki/sensitivus#Latin) — Medieval Latin irregular formation from *sentiō* "to feel".

## sentence

- Record: `{prefix:null, stem:"sens", suffix:"-ence", literal:"feel + state of", definition:"a group of words that expresses a complete thought"}`
- Review: Confirmed `sens` + `-ence` (Latin *sententia*, from *sentiō*). Chose the grammar sense over the prison-term sense.
- Reference: Wiktionary, [sentence](https://en.wiktionary.org/wiki/sentence#English) — from Latin *sententia* "way of thinking, opinion, sentiment", from *sentiēns*, present participle of *sentiō* "to feel, think".

## assign

- Record: `{prefix:"ad-", stem:"sign", suffix:null, literal:"to mark", definition:"to give someone a task or a share of something"}`
- Review: Confirmed `ad-` + `sign`; replaced "give out".
- Reference: Wiktionary, [assign](https://en.wiktionary.org/wiki/assign#English) — from Old French *assigner*, from Latin *assignō*, from *ad-* + *signō* "mark, sign".
- Reference: Wiktionary (Latin), [assigno](https://en.wiktionary.org/wiki/assigno#Latin) — *assignō* = *ad-* + *signō* "to mark, designate".

## assignment

- Record: `{prefix:"ad-", stem:"sign", suffix:"-ment", literal:"to mark + result of", definition:"a task that someone is given to do"}`
- Review: Confirmed as *assign* + *-ment*; chose the everyday homework/task sense.
- Reference: Wiktionary, [assignment](https://en.wiktionary.org/wiki/assignment#English) — from Old French *assignement*; *assign* + *-ment*.

## design

- Record: `{prefix:"de-", stem:"sign", suffix:null, literal:"down mark", definition:"a plan or drawing that shows how something will look or work"}`
- Review: Confirmed `de-` + `sign`. Literal changed from "mark down" to "mark out", the source's gloss of *designō*.
- Reference: Wiktionary, [design](https://en.wiktionary.org/wiki/design#English) — from Latin *designō* "to mark out, point out, describe, design, contrive", from *de-* (or *dis-*) + *signō* "to mark", from *signum* "mark".
- Reference: Wiktionary (Latin), [designo](https://en.wiktionary.org/wiki/designo#Latin) — *dēsignō* = *dē-* + *signō* "mark".

## designer

- Record: `{prefix:"de-", stem:"sign", suffix:"-er", literal:"down mark + one who", definition:"a person who plans how things will look or work"}`
- Review: Confirmed as *design* + *-er*. Literal changed from "mark down" to "mark out".
- Reference: Wiktionary, [designer](https://en.wiktionary.org/wiki/designer#English) — *design* + *-er* (agent noun).

## resign

- Record: `{prefix:"re-", stem:"sign", suffix:null, literal:"back sign", definition:"to give up a job or position"}`
- Review: Confirmed `re-` + `sign`. Literal changed from "mark back" to "unseal", the source's gloss of Latin *resignāre*.
- Reference: Wiktionary, [resign](https://en.wiktionary.org/wiki/resign#English) — from Latin *resignāre* "to unseal, annul, assign, resign", from *re-* + *signāre* "to seal, stamp".
- Reference: Wiktionary (Latin), [resigno](https://en.wiktionary.org/wiki/resigno#Latin) — *resignō* = *re-* + *signō* "mark": "to resign, give up; to unseal, open".

## resignation

- Record: `{prefix:"re-", stem:"sign", suffix:"-ion", literal:"back sign + act of", definition:"the act of giving up a job or position"}`
- Review: Confirmed as *resign* + *-ation*. Literal changed from "mark back" to "unseal"; replaced "acceptance of despair".
- Reference: Wiktionary, [resignation](https://en.wiktionary.org/wiki/resignation#English) — from Medieval Latin *resignātiōnem*, accusative of *resignātio*; *resign* + *-ation*.

## signal

- Record: `{prefix:null, stem:"sign", suffix:"-al", literal:"mark + relating to", definition:"a sound, light, or movement that gives a message or warning"}`
- Review: Confirmed `sign` + `-al`; replaced "any incitement to action".
- Reference: Wiktionary, [signal](https://en.wiktionary.org/wiki/signal#English) — from Medieval Latin *signāle*, noun use of the neuter of Late Latin *signālis*, from Latin *signum*.

## signature

- Record: `{prefix:null, stem:"sign", suffix:"-ure", literal:"mark + result of", definition:"your name written in your own special way"}`
- Review: Confirmed `sign` + `-ure` (Latin *-tūra*); replaced "a distinguishing style".
- Reference: Wiktionary, [signature](https://en.wiktionary.org/wiki/signature#English) — from Medieval Latin *signātūra*, … of verb *signāre* from *signum* "sign", + *-tūra*.

## assist

- Record: `{prefix:"ad-", stem:"sist", suffix:null, literal:"at stand", definition:"to help someone"}`
- Review: Confirmed `ad-` + `sist`. Literal changed from "stand to" to "stand at", the source's gloss of *assistō*.
- Reference: Wiktionary, [assist](https://en.wiktionary.org/wiki/assist#English) — from Old French *assister* "to assist, to attend", from Latin *assistō* "stand at".
- Reference: Wiktionary (Latin), [assisto](https://en.wiktionary.org/wiki/assisto#Latin) — *assistō* = *ad-* "to, towards, at" + *sistō* "stand, be placed".

## assistance

- Record: `{prefix:"ad-", stem:"sist", suffix:"-ance", literal:"at stand + state of", definition:"help given to someone"}`
- Review: Confirmed `ad-` + `sist` + `-ance`. Literal changed to "stand at"; replaced "a resource".
- Reference: Wiktionary, [assistance](https://en.wiktionary.org/wiki/assistance#English) — from Medieval Latin *assistentia*, from Latin *assistō* "to stand at"; *assist* + *-ance*.

## assistant

- Record: `{prefix:"ad-", stem:"sist", suffix:"-ant", literal:"at stand + one who", definition:"a person whose job is to help someone else"}`
- Review: Confirmed as *assist* + *-ant*. Literal changed to "stand at"; replaced the adjective gloss.
- Reference: Wiktionary, [assistant](https://en.wiktionary.org/wiki/assistant#English) — from Middle French *assistant*, from *assister*; *assist* + *-ant*.

## consistent

- Record: `{prefix:"con-", stem:"sist", suffix:"-ent", literal:"with stand + being", definition:"always behaving or happening in the same way"}`
- Review: Confirmed `con-` + `sist` + `-ent`; replaced "capable of being reproduced".
- Reference: Wiktionary, [consistent](https://en.wiktionary.org/wiki/consistent#English) — from Latin *cōnsistēns*, present participle of *cōnsistō* "to agree with; to continue", from *con-* + *sistō*.
- Reference: Wiktionary (Latin), [consisto](https://en.wiktionary.org/wiki/consisto#Latin) — *cōnsistō* = *con-* + *sistō* "to cause to stand; to stand".

## insist

- Record: `{prefix:"in-", stem:"sist", suffix:null, literal:"on stand", definition:"to say firmly that something must happen or is true"}`
- Review: Confirmed `in-` + `sist`. Literal changed from "stand into" to "stand on", the Latin sense of *īnsistō*.
- Reference: Wiktionary, [insist](https://en.wiktionary.org/wiki/insist#English) — partly from Middle French *insister*, from Latin *īnsistō*; partly a back-formation from *insistence*.
- Reference: Wiktionary (Latin), [insisto](https://en.wiktionary.org/wiki/insisto#Latin) — *īnsistō* = *in-* + *sistō* "stand, set, place": "to set foot, stand, tread or press on or upon".

## persistent

- Record: `{prefix:"per-", stem:"sist", suffix:"-ent", literal:"through stand + being", definition:"continuing to try even when something is difficult"}`
- Review: Confirmed `per-` + `sist` + `-ent`; replaced "retained".
- Reference: Wiktionary, [persistent](https://en.wiktionary.org/wiki/persistent#English) — from Latin *persistēns*, present participle of *persistō* "continue steadfastly"; *persist* + *-ent*.
- Reference: Wiktionary (Latin), [persisto](https://en.wiktionary.org/wiki/persisto#Latin) — *persistō* = *per-* + *sistō*.

## resist

- Record: `{prefix:"re-", stem:"sist", suffix:null, literal:"back stand", definition:"to fight against something or refuse to accept it"}`
- Review: Confirmed `re-` + `sist`; replaced "elude, especially in a baffling way".
- Reference: Wiktionary, [resist](https://en.wiktionary.org/wiki/resist#English) — from Latin *resisto*, from *re-* + *sisto* "cause to stand".

## resistance

- Record: `{prefix:"re-", stem:"sist", suffix:"-ance", literal:"back stand + state of", definition:"the act of fighting against something or refusing to accept it"}`
- Review: Confirmed `re-` + `sist` + `-ance`; replaced the electrical-only gloss.
- Reference: Wiktionary, [resistance](https://en.wiktionary.org/wiki/resistance#English) — from Old French *resistence*, from Latin *resistentia*; morphologically *resist* + *-ance*.
- Reference: Wiktionary (Latin), [resisto](https://en.wiktionary.org/wiki/resisto#Latin) — *resistō* = *re-* "back, again" + *sistō* "to stop; to stand".

## despicable

- Record: `{prefix:"de-", stem:"spec", suffix:"-able", literal:"down look + able to be", definition:"very unpleasant or bad, deserving to be looked down on"}`
- Review: Confirmed `de-` + `spec` + `-able` (Latin *-ābilis*).
- Reference: Wiktionary, [despicable](https://en.wiktionary.org/wiki/despicable#English) — from Late Latin *dēspicābilis*, from *dēspicor*, a variant of *dēspiciō* "to despise", from *de* "down" + *speciō* "to look at, behold".

## inspect

- Record: `{prefix:"in-", stem:"spec", suffix:null, literal:"into look", definition:"to look at something closely to check it"}`
- Review: Confirmed `in-` + `spec`.
- Reference: Wiktionary, [inspect](https://en.wiktionary.org/wiki/inspect#English) — from Latin *inspectum*, past participle of *inspicere* "to look into", from *in* "in" + *specere* "to look at".

## inspection

- Record: `{prefix:"in-", stem:"spec", suffix:"-ion", literal:"into look + act of", definition:"a careful look to check something"}`
- Review: Confirmed `in-` + `spec` + `-ion`.
- Reference: Wiktionary, [inspection](https://en.wiktionary.org/wiki/inspection#English) — from Latin *īnspectiō* "examination, inspection", from *īnspiciō* "to inspect", from *speciō* "to look at".

## inspector

- Record: `{prefix:"in-", stem:"spec", suffix:"-or", literal:"into look + one who", definition:"a person whose job is to check that things are done correctly"}`
- Review: Confirmed `in-` + `spec` + `-or`; replaced the police-rank gloss.
- Reference: Wiktionary, [inspector](https://en.wiktionary.org/wiki/inspector#English) — from Latin *īnspector*, from *īnspiciō*; *inspect* + *-or*.
- Reference: Wiktionary (Latin), [inspicio](https://en.wiktionary.org/wiki/inspicio#Latin) — *īnspiciō* = *in-* + *speciō*.

## perspective

- Record: `{prefix:"per-", stem:"spec", suffix:"-ive", literal:"through look + relating to", definition:"a particular way of thinking about something; a point of view"}`
- Review: Confirmed `per-` + `spec` + `-ive`.
- Reference: Wiktionary, [perspective](https://en.wiktionary.org/wiki/perspective#English) — from Latin *perspectivus* "of sight, optical", from *perspectus*, the past participle of *perspicere* "to inspect, look through", from *per-* "through" + *specere* "to look at".

## prospect

- Record: `{prefix:"pro-", stem:"spec", suffix:null, literal:"forward look", definition:"the chance that something will happen in the future"}`
- Review: Confirmed `pro-` + `spec`.
- Reference: Wiktionary, [prospect](https://en.wiktionary.org/wiki/prospect#English) — from Latin *prōspectus* "view, sight, prospect", from *prōspiciō* "to look forward", from *pro* "before, forward" + *speciō* "to look, to see".

## respect

- Record: `{prefix:"re-", stem:"spec", suffix:null, literal:"back look", definition:"admiration for someone, or care for their feelings and rights"}`
- Review: Confirmed `re-` + `spec`.
- Reference: Wiktionary, [respect](https://en.wiktionary.org/wiki/respect#English) — from Latin *respectus* "a looking at, regard, respect", perfect passive participle of *respiciō* "look at, look back upon, respect", from *re-* "back" + *speciō* "to see".

## respectable

- Record: `{prefix:"re-", stem:"spec", suffix:"-able", literal:"back look + able to be", definition:"behaving in a way that people think is good and proper"}`
- Review: Confirmed as *respect* + *-able*.
- Reference: Wiktionary, [respectable](https://en.wiktionary.org/wiki/respectable#English) — *respect* (verb) + *-able*.

## cooperate

- Record: `{prefix:"con-", stem:"oper", suffix:"-ate", literal:"with work + to make", definition:"to work together with others"}`
- Review: Confirmed `con-` + `oper` + `-ate` (Latin *co-* is a form of *con-*).
- Reference: Wiktionary, [cooperate](https://en.wiktionary.org/wiki/cooperate#English) — from Late Latin *cooperātus*, perfect passive participle of *cooperor* "to work with".
- Reference: Wiktionary (Latin), [cooperor](https://en.wiktionary.org/wiki/cooperor#Latin) — *cooperor* = *con-* + *operor*.

## cooperation

- Record: `{prefix:"con-", stem:"oper", suffix:"-ion", literal:"with work + act of", definition:"the act of working together with others"}`
- Review: Confirmed `con-` + `oper` + `-ion`.
- Reference: Wiktionary, [cooperation](https://en.wiktionary.org/wiki/cooperation#English) — from French *coopération*, from Late Latin *cooperātiō*; *cooperate* + *-ion*.

## cooperative

- Record: `{prefix:"con-", stem:"oper", suffix:"-ive", literal:"with work + tending to", definition:"willing to work together and help"}`
- Review: Confirmed as *co-* + *operative*.
- Reference: Wiktionary, [cooperative](https://en.wiktionary.org/wiki/cooperative#English) — *co-* + *operative*.

## operate

- Record: `{prefix:null, stem:"oper", suffix:"-ate", literal:"work + to make", definition:"to make a machine work, or to do surgery"}`
- Review: Confirmed `oper` + `-ate`.
- Reference: Wiktionary, [operate](https://en.wiktionary.org/wiki/operate#English) — from Latin *operātus*, perfect passive participle of *operor* "to work, labor, toil, have effect".

## operation

- Record: `{prefix:null, stem:"oper", suffix:"-ion", literal:"work + act of", definition:"an activity done to achieve something, or a medical surgery"}`
- Review: Confirmed `oper` + `-ion`.
- Reference: Wiktionary, [operation](https://en.wiktionary.org/wiki/operation#English) — from Latin *operātiō*, from the verb *operor* "to work", from *opus*, *operis* "work".

## operative

- Record: `{prefix:null, stem:"oper", suffix:"-ive", literal:"work + tending to", definition:"working or in effect"}`
- Review: Confirmed `oper` + `-ive`.
- Reference: Wiktionary, [operative](https://en.wiktionary.org/wiki/operative#English) — from Middle French *operatif* or its etymon Latin *operātīvus*; *operate* + *-ive*.

## operator

- Record: `{prefix:null, stem:"oper", suffix:"-or", literal:"work + one who", definition:"a person who runs a machine or a phone system"}`
- Review: Confirmed `oper` + `-or`.
- Reference: Wiktionary, [operator](https://en.wiktionary.org/wiki/operator#English) — from Latin *operātor*, from *operor* "work, labour"; *operate* + *-or*.

## assessment

- Record: `{prefix:"ad-", stem:"sed", suffix:"-ment", literal:"at sit + result of", definition:"a judgment about how good, bad, or valuable something is"}`
- Review: Confirmed `ad-` + `sed` + `-ment` via *assess*, from Latin *assideō* "to sit by". Literal changed from "sit to" to "sit by"; replaced the tax-value gloss.
- Reference: Wiktionary, [assessment](https://en.wiktionary.org/wiki/assessment#English) — *assess* + *-ment*.
- Reference: Wiktionary, [assess](https://en.wiktionary.org/wiki/assess#English) — from Medieval Latin *assessare*, originally the frequentative of Latin *assessus*, past participle of *assideō*.
- Reference: Wiktionary (Latin), [assideo](https://en.wiktionary.org/wiki/assideo#Latin) — *assideō* = *ad-* "to, towards, at" + *sedeō* "sit; settle down" ("to sit by").

## obsession

- Record: `{prefix:"ob-", stem:"sed", suffix:"-ion", literal:"against sit + state of", definition:"an idea or interest that fills someone's mind all the time"}`
- Review: Confirmed `ob-` + `sed` + `-ion`.
- Reference: Wiktionary, [obsession](https://en.wiktionary.org/wiki/obsession#English) — from Latin *obsessio* "a besieging", from *obsidere* "to besiege"; *obsess* + *-ion*.
- Reference: Wiktionary, [obsess](https://en.wiktionary.org/wiki/obsess#English) — from Latin *obsessus*, perfect passive participle of *obsideō* "sit on or in, remain, besiege", from *ob-* "before" + *sedeō* "to sit".

## president

- Record: `{prefix:"pre-", stem:"sed", suffix:"-ent", literal:"before sit + one who", definition:"the leader of a country, club, or company"}`
- Review: Confirmed `pre-` + `sed` + `-ent` (Latin *prae-*); widened the definition.
- Reference: Wiktionary, [president](https://en.wiktionary.org/wiki/president#English) — from Latin *praesidēns* "presiding over; president, leader", the present active participle of *praesideō* "preside over".
- Reference: Wiktionary (Latin), [praesideo](https://en.wiktionary.org/wiki/praesideo#Latin) — *praesideō* = *prae-* + *sedeō* "sit".

## residence

- Record: `{prefix:"re-", stem:"sed", suffix:"-ence", literal:"back sit + state of", definition:"the place where someone lives"}`
- Review: Confirmed `re-` + `sed` + `-ence`.
- Reference: Wiktionary, [residence](https://en.wiktionary.org/wiki/residence#English) — from Medieval Latin *residentia*, from *residēns*, present participle of *resideō*; *reside* + *-ence*.
- Reference: Wiktionary (Latin), [resideo](https://en.wiktionary.org/wiki/resideo#Latin) — *resideō* = *re-* "back" + *sedeō* "sit, be situated".

## resident

- Record: `{prefix:"re-", stem:"sed", suffix:"-ent", literal:"back sit + one who", definition:"a person who lives in a particular place"}`
- Review: Confirmed `re-` + `sed` + `-ent`; replaced the adjective gloss with the noun.
- Reference: Wiktionary, [resident](https://en.wiktionary.org/wiki/resident#English) — from Latin *residēns*, present participle of *resideō* "to remain behind, reside, dwell", from *re-* "back" + *sedeō* "to sit".

## sedative

- Record: `{prefix:null, stem:"sed", suffix:"-ive", literal:"sit + tending to", definition:"a medicine that makes someone calm or sleepy"}`
- Review: Confirmed `sed` + `-ive` with a caveat: it comes through *sedate*, from Latin *sēdō* "to allay, calm", which the Latin entry derives from *sedeō*.
- Reference: Wiktionary, [sedative](https://en.wiktionary.org/wiki/sedative#English) — from Medieval Latin *sēdātīvus*; *sedate* + *-ive*.
- Reference: Wiktionary, [sedate](https://en.wiktionary.org/wiki/sedate#English) — from Latin *sēdātus* "calm, quiet, composed", participial adjective from *sēdō* "to allay".
- Reference: Wiktionary (Latin), [sedo](https://en.wiktionary.org/wiki/sedo#Latin) — *sēdō*: derived from *sedeō*.

## session

- Record: `{prefix:null, stem:"sed", suffix:"-ion", literal:"sit + act of", definition:"a period of time spent doing a particular activity"}`
- Review: Confirmed `sed` + `-ion`.
- Reference: Wiktionary, [session](https://en.wiktionary.org/wiki/session#English) — from Latin *sessiō* "a sitting", from *sedeō* "sit".

## depression

- Record: `{prefix:"de-", stem:"press", suffix:"-ion", literal:"down press + state of", definition:"a deep feeling of sadness that lasts a long time, or a hollow in the ground"}`
- Review: Confirmed `de-` + `press` + `-ion`.
- Reference: Wiktionary, [depression](https://en.wiktionary.org/wiki/depression#English) — from Latin *dēpressiō*; *depress* + *-ion*.
- Reference: Wiktionary (Latin), [deprimo](https://en.wiktionary.org/wiki/deprimo#Latin) — *dēprimō* = *dē-* + *premō*.

## express

- Record: `{prefix:"ex-", stem:"press", suffix:null, literal:"out of press", definition:"to show or tell what you think or feel"}`
- Review: Confirmed `ex-` + `press`; replaced the delivery-service noun sense with the verb.
- Reference: Wiktionary, [express](https://en.wiktionary.org/wiki/express#English) — from Old French *espresser*, *expresser*, from frequentative form of Latin *exprimere*.
- Reference: Wiktionary (Latin), [exprimo](https://en.wiktionary.org/wiki/exprimo#Latin) — *exprimō* = *ex-* "out of, from" + *premō* "press".

## expression

- Record: `{prefix:"ex-", stem:"press", suffix:"-ion", literal:"out of press + act of", definition:"the look on someone's face, or a way of showing a feeling"}`
- Review: Confirmed `ex-` + `press` + `-ion`.
- Reference: Wiktionary, [expression](https://en.wiktionary.org/wiki/expression#English) — from Late Latin *expressiō* "a pressing out"; *express* + *-ion*.

## impress

- Record: `{prefix:"in-", stem:"press", suffix:null, literal:"into press", definition:"to make someone admire you"}`
- Review: Confirmed `in-` + `press`; replaced the circular definition.
- Reference: Wiktionary, [impress](https://en.wiktionary.org/wiki/impress#English) — from Latin *impressus*, perfect passive participle of *imprimere* "to press into or upon, stick, stamp", from *in* "in, upon" + *premere* "to press".

## impression

- Record: `{prefix:"in-", stem:"press", suffix:"-ion", literal:"into press + act of", definition:"an idea or feeling you get about someone or something"}`
- Review: Confirmed `in-` + `press` + `-ion`.
- Reference: Wiktionary, [impression](https://en.wiktionary.org/wiki/impression#English) — from Latin *impressio*; *impress* + *-ion*.
- Reference: Wiktionary (Latin), [imprimo](https://en.wiktionary.org/wiki/imprimo#Latin) — *imprimō* = *in-* + *premō* "to press".

## impressive

- Record: `{prefix:"in-", stem:"press", suffix:"-ive", literal:"into press + tending to", definition:"so good that people admire it"}`
- Review: Confirmed as *impress* + *-ive*.
- Reference: Wiktionary, [impressive](https://en.wiktionary.org/wiki/impressive#English) — *impress* + *-ive*.

## pressure

- Record: `{prefix:null, stem:"press", suffix:"-ure", literal:"press + result of", definition:"the force of pressing on something"}`
- Review: Confirmed `press` + `-ure` (Latin *pressūra*).
- Reference: Wiktionary, [pressure](https://en.wiktionary.org/wiki/pressure#English) — from Latin *pressūra*.
- Reference: Wiktionary (Latin), [pressura](https://en.wiktionary.org/wiki/pressura#Latin) — *pressūra* = *premō* "to squeeze, press" + *-tūra*.

## application

- Record: `{prefix:"ad-", stem:"plic", suffix:"-ion", literal:"to fold + act of", definition:"a form you fill out to ask for something, or the act of putting something to use"}`
- Review: Confirmed `ad-` + `plic` + `-ion` (Latin *applicō*). The English entry analyses it as *apply* + *-ication*; the `-ion` record follows the Latin *applicātiō* (stem *applicāt-* + *-iō*), a simplified mapping.
- Reference: Wiktionary, [application](https://en.wiktionary.org/wiki/application#English) — from Latin *applicātiōnem*, accusative singular of *applicātiō* "attachment"; *apply* + *-ication*.
- Reference: Wiktionary (Latin), [applico](https://en.wiktionary.org/wiki/applico#Latin) — *applicō* = *ad-* + *plicō* "fold; arrive".

## apply

- Record: `{prefix:"ad-", stem:"plic", suffix:null, literal:"to fold", definition:"to ask formally for something, or to put something to use"}`
- Review: Confirmed `ad-` + `plic` via *applicant*/Latin *applicāre*.
- Reference: Wiktionary, [apply](https://en.wiktionary.org/wiki/apply#English) — see *applicant*.
- Reference: Wiktionary, [applicant](https://en.wiktionary.org/wiki/applicant#English) — from Latin *applicans*, present participle of *applicare*.
- Reference: Wiktionary (Latin), [applico](https://en.wiktionary.org/wiki/applico#Latin) — *applicō* = *ad-* + *plicō* "fold; arrive".

## reply

- Record: `{prefix:"re-", stem:"plic", suffix:null, literal:"back fold", definition:"to answer someone"}`
- Review: Confirmed `re-` + `plic`.
- Reference: Wiktionary, [reply](https://en.wiktionary.org/wiki/reply#English) — from Old French *replier* "to reply", from Latin *replicō* "to fold back" (in Late or Medieval Latin "to reply, repeat"), from *re* + *plicō* "to fold".

## command

- Record: `{prefix:"con-", stem:"man", suffix:null, literal:"together hand over", definition:"an order telling someone to do something"}`
- Review: Confirmed `con-` + `man`: *commendō* is *con-* + *mandō*, and *mandō* is *manus* "hand" + *-dō* ("hand over"). Literal changed from "hand with" to "entrust".
- Reference: Wiktionary, [command](https://en.wiktionary.org/wiki/command#English) — from Late Latin *commandāre*, from Latin *commendāre*; ultimately from *com-* + *mandō*.
- Reference: Wiktionary (Latin), [mando](https://en.wiktionary.org/wiki/mando#Latin) — *mandō*: equivalent to *manus* + *-dō*.
- Reference: Wiktionary (Latin), [commendo](https://en.wiktionary.org/wiki/commendo#Latin) — *commendō* = *con-* + *mandō* "commit, entrust, enjoin".

## commandant

- Record: `{prefix:"con-", stem:"man", suffix:"-ant", literal:"together hand over + one who", definition:"an officer in charge of a military base or unit"}`
- Review: Confirmed as French *commandant*, the present participle of French *commander* (the `-ant` ending); see *command*. Literal changed to "entrust".
- Reference: Wiktionary, [commandant](https://en.wiktionary.org/wiki/commandant#English) — from French *commandant*, from *commander*.
- Reference: Wiktionary (French), [commandant](https://en.wiktionary.org/wiki/commandant#French) — present participle of *commander*.

## commander

- Record: `{prefix:"con-", stem:"man", suffix:"-er", literal:"together hand over + one who", definition:"a person who is in charge, especially in the army or navy"}`
- Review: Confirmed as *command* + *-er*; see *command*. Literal changed to "entrust".
- Reference: Wiktionary, [commander](https://en.wiktionary.org/wiki/commander#English) — from Old French *comandeor*, from *comander*; *command* + *-er*.

## demand

- Record: `{prefix:"de-", stem:"man", suffix:null, literal:"away hand over", definition:"to ask for something firmly"}`
- Review: Confirmed `de-` + `man` (Latin *dēmandō*, *dē-* + *mandō* "hand over"). Literal changed from "hand down" to "hand over".
- Reference: Wiktionary, [demand](https://en.wiktionary.org/wiki/demand#English) — from Old French *demander*, from Latin *dēmandō*, *dēmandāre*.
- Reference: Wiktionary (Latin), [demando](https://en.wiktionary.org/wiki/demando#Latin) — *dēmandō* = *dē-* + *mandō* "hand over; I entrust".

## mandatory

- Record: `{prefix:null, stem:"man", suffix:"-ory", literal:"hand over + relating to", definition:"required by a rule or law"}`
- Review: Confirmed `man` + `-ory` via Latin *mandātōrius*, from *mandātor*, from *mandō* (*manus* + *-dō*). Literal changed from "hand" to "hand over".
- Reference: Wiktionary, [mandatory](https://en.wiktionary.org/wiki/mandatory#English) — from Late Latin *mandatorius* "of or belonging to a mandator", from *mandātor* "one who commands"; *mandate* + *-ory*.
- Reference: Wiktionary (Latin), [mando](https://en.wiktionary.org/wiki/mando#Latin) — *mandō*: equivalent to *manus* + *-dō*.

## manual

- Record: `{prefix:null, stem:"man", suffix:"-al", literal:"hand + relating to", definition:"done with the hands; also, a book of instructions"}`
- Review: Confirmed `man` + `-al`.
- Reference: Wiktionary, [manual](https://en.wiktionary.org/wiki/manual#English) — from Latin *manuālis*, from *manus* "hand"; the noun from Late Latin *manuāle* "handbook, manual".

## construction

- Record: `{prefix:"con-", stem:"struct", suffix:"-ion", literal:"with build + act of", definition:"the work of building something"}`
- Review: Confirmed `con-` + `struct` + `-ion`.
- Reference: Wiktionary, [construction](https://en.wiktionary.org/wiki/construction#English) — from Latin *cōnstructiō*, from *cōnstruō*, *cōnstruere*; *construct* + *-ion*.
- Reference: Wiktionary (Latin), [construo](https://en.wiktionary.org/wiki/construo#Latin) — *cōnstruō* = *con-* "with" + *struō* "pile up, arrange; build, erect".

## destruction

- Record: `{prefix:"de-", stem:"struct", suffix:"-ion", literal:"down build + act of", definition:"the act of badly damaging or ruining something"}`
- Review: Confirmed `de-` + `struct` + `-ion`. Literal changed from "build down" to "tear down", the source's gloss of *dēstruō*.
- Reference: Wiktionary, [destruction](https://en.wiktionary.org/wiki/destruction#English) — from Latin *dēstrūctiō*.
- Reference: Wiktionary, [destructive](https://en.wiktionary.org/wiki/destructive#English) — from Latin *dēstruō*, *dēstruere* "to tear down, destroy".
- Reference: Wiktionary (Latin), [destruo](https://en.wiktionary.org/wiki/destruo#Latin) — *dēstruō* = *dē-* + *struō* "put together".

## destructive

- Record: `{prefix:"de-", stem:"struct", suffix:"-ive", literal:"down build + tending to", definition:"causing a lot of damage"}`
- Review: Confirmed `de-` + `struct` + `-ive`. Literal changed from "build down" to "tear down".
- Reference: Wiktionary, [destructive](https://en.wiktionary.org/wiki/destructive#English) — from Latin *dēstrūctīvus*, from past participle of *dēstruō*, *dēstruere* "to tear down, destroy" + *-īvus*.

## instruction

- Record: `{prefix:"in-", stem:"struct", suffix:"-ion", literal:"into build + act of", definition:"information that tells you how to do something"}`
- Review: Confirmed `in-` + `struct` + `-ion`; replaced "the profession of a teacher".
- Reference: Wiktionary, [instruction](https://en.wiktionary.org/wiki/instruction#English) — from Latin *instructio*; *instruct* + *-ion*.
- Reference: Wiktionary (Latin), [instruo](https://en.wiktionary.org/wiki/instruo#Latin) — *īnstruō* = *in-* "in, at, on" + *struō* "pile up, arrange; construct".

## instructor

- Record: `{prefix:"in-", stem:"struct", suffix:"-or", literal:"into build + one who", definition:"a person who teaches a skill"}`
- Review: Confirmed `in-` + `struct` + `-or`.
- Reference: Wiktionary, [instructor](https://en.wiktionary.org/wiki/instructor#English) — from Latin *instructor*; *instruct* + *-or*.
- Reference: Wiktionary (Latin), [instruo](https://en.wiktionary.org/wiki/instruo#Latin) — *īnstruō* = *in-* "in, at, on" + *struō* "pile up, arrange; construct".

## structure

- Record: `{prefix:null, stem:"struct", suffix:"-ure", literal:"build + result of", definition:"something that has been built, or the way the parts of something are arranged"}`
- Review: Confirmed `struct` + `-ure`.
- Reference: Wiktionary, [structure](https://en.wiktionary.org/wiki/structure#English) — from Latin *structūra* "a fitting together, adjustment, building, erection", from *struere*, past participle *structus* "pile up, arrange, assemble, build".

## convict

- Record: `{prefix:"con-", stem:"vinc", suffix:null, literal:"with conquer", definition:"to decide in a court of law that someone is guilty of a crime"}`
- Review: Confirmed `con-` + `vinc`.
- Reference: Wiktionary, [convict](https://en.wiktionary.org/wiki/convict#English) — from Latin *convictus*, the past participle of *convincō* "to convict"; doublet of *convince*.
- Reference: Wiktionary (Latin), [convinco](https://en.wiktionary.org/wiki/convinco#Latin) — *convincō* = *con-* + *vincō* "conquer, win".

## conviction

- Record: `{prefix:"con-", stem:"vinc", suffix:"-ion", literal:"with conquer + act of", definition:"a strong belief, or a court's decision that someone is guilty"}`
- Review: Confirmed `con-` + `vinc` + `-ion`.
- Reference: Wiktionary, [conviction](https://en.wiktionary.org/wiki/conviction#English) — from Latin *convictiō*, from *convictus*, the past participle of *convincō* "to convict"; *convict* + *-ion*.

## convince

- Record: `{prefix:"con-", stem:"vinc", suffix:null, literal:"with conquer", definition:"to make someone believe that something is true"}`
- Review: Confirmed `con-` + `vinc`.
- Reference: Wiktionary, [convince](https://en.wiktionary.org/wiki/convince#English) — from Latin *convincō* "to refute, prove", from *con-* + *vincō* "to conquer, vanquish".

## invincible

- Record: `{prefix:"in-", stem:"vinc", suffix:"-ible", literal:"not conquer + able to be", definition:"too strong to be defeated"}`
- Review: Confirmed `in-` (not) + `vinc` + `-ible` (Latin *-ibilis*).
- Reference: Wiktionary, [invincible](https://en.wiktionary.org/wiki/invincible#English) — from Latin *invincibilis* "unconquerable", from *in-* "not" + *vincibilis* "conquerable", from *vincere* "to conquer".

## victor

- Record: `{prefix:null, stem:"vinc", suffix:"-or", literal:"conquer + one who", definition:"the winner of a battle or contest"}`
- Review: Confirmed `vinc` + `-or` (Latin *victor* = *vincō* + *-tor*).
- Reference: Wiktionary, [victor](https://en.wiktionary.org/wiki/victor#English) — from Latin *victor* "conqueror".
- Reference: Wiktionary (Latin), [victor](https://en.wiktionary.org/wiki/victor#Latin) — *victor* = *vincō* "to conquer" (supine stem *vict-*) + *-tor*.

## acquire

- Record: `{prefix:"ad-", stem:"quir", suffix:null, literal:"to seek", definition:"to get or gain something"}`
- Review: Confirmed `ad-` + `quir` (Latin *quaerō* "seek"). Literal changed from "ask to" to "seek to".
- Reference: Wiktionary, [acquire](https://en.wiktionary.org/wiki/acquire#English) — from Latin *acquirō*; *ad-* + *quaerō* "to seek for".

## conquest

- Record: `{prefix:"con-", stem:"quir", suffix:null, literal:"with seek", definition:"the act of taking control of a place or people by force"}`
- Review: Confirmed `con-` + `quir` via *conquer*, from Late Latin *conquaerere* (*con-* + *quaerō*). Literal changed from "ask with" to "seek with".
- Reference: Wiktionary, [conquest](https://en.wiktionary.org/wiki/conquest#English) — from Middle English *conquest* (noun), from Old French; related verb *conquesten*.
- Reference: Wiktionary, [conquer](https://en.wiktionary.org/wiki/conquer#English) — from Old French *conquerre*, from Late Latin *conquaero*, *conquaerere* "to search for, procure", from *con-* + *quaero*, *quaerere* "to seek, acquire".

## question

- Record: `{prefix:null, stem:"quir", suffix:"-ion", literal:"ask + act of", definition:"a sentence that asks for information"}`
- Review: Confirmed `quir` + `-ion` (Latin *quaestiō*); replaced the circular gloss.
- Reference: Wiktionary, [question](https://en.wiktionary.org/wiki/question#English) — from Latin *quaestiōnem*, accusative of *quaestiō* "a seeking, investigation, inquiry, question", from *quaerere* "to seek, ask, inquire".

## request

- Record: `{prefix:"re-", stem:"quir", suffix:null, literal:"back ask", definition:"the act of asking politely for something"}`
- Review: Confirmed `re-` + `quir`.
- Reference: Wiktionary, [request](https://en.wiktionary.org/wiki/request#English) — from Vulgar Latin *\*requaesita*, from Latin *requīsīta*, feminine of *requīsītus* "requested, demanded", past participle of *requīrō* "require, ask".

## require

- Record: `{prefix:"re-", stem:"quir", suffix:null, literal:"back seek", definition:"to need something"}`
- Review: Confirmed `re-` + `quir`. Literal changed from "ask back" to "seek back", the source's literal gloss.
- Reference: Wiktionary, [require](https://en.wiktionary.org/wiki/require#English) — from Latin *requīrō* "to require, seek, ask for" (literally "to seek back"), from *re-* "back; again" + *quaerō* "to seek".

## consequence

- Record: `{prefix:"con-", stem:"sequ", suffix:"-ence", literal:"with follow + state of", definition:"a result of something that happened earlier"}`
- Review: Confirmed `con-` + `sequ` + `-ence`; replaced the adjective-like gloss.
- Reference: Wiktionary, [consequence](https://en.wiktionary.org/wiki/consequence#English) — from Old French *consequence*, from Latin *consequentia*; analysable as *con-* + *sequence*.
- Reference: Wiktionary (Latin), [consequor](https://en.wiktionary.org/wiki/consequor#Latin) — *cōnsequor* = *con-* + *sequor* "to follow".

## prosecution

- Record: `{prefix:"pro-", stem:"sequ", suffix:"-ion", literal:"forward follow + act of", definition:"the act of taking someone to court for a crime"}`
- Review: Confirmed `pro-` + `sequ` + `-ion`; chose the legal sense learners meet.
- Reference: Wiktionary, [prosecution](https://en.wiktionary.org/wiki/prosecution#English) — from Late Latin *prōsecutio*, from *prōsequor* "follow, pursue", from *pro-* "onward" + *sequor* "follow".

## prosecutor

- Record: `{prefix:"pro-", stem:"sequ", suffix:"-or", literal:"forward follow + one who", definition:"a lawyer who tries to prove in court that someone is guilty"}`
- Review: Confirmed `pro-` + `sequ` + `-or`.
- Reference: Wiktionary, [prosecutor](https://en.wiktionary.org/wiki/prosecutor#English) — from Medieval Latin *prosecutor*, from *prōsequor*; *prosecute* + *-or*.
- Reference: Wiktionary (Latin), [prosequor](https://en.wiktionary.org/wiki/prosequor#Latin) — *prōsequor* = *prō-* + *sequor* "follow".

## sequence

- Record: `{prefix:null, stem:"sequ", suffix:"-ence", literal:"follow + state of", definition:"a set of things that follow each other in a particular order"}`
- Review: Confirmed `sequ` + `-ence`.
- Reference: Wiktionary, [sequence](https://en.wiktionary.org/wiki/sequence#English) — from Late Latin *sequentia* "a following", from *sequēns* "following", from *sequī* "to follow".

## suitable

- Record: `{prefix:null, stem:"sequ", suffix:"-able", literal:"follow + able to be", definition:"right or good for a particular purpose"}`
- Review: Confirmed `sequ` + `-able` with a caveat: *suitable* is *suit* + *-able*, and *suit* comes from Anglo-Norman *suite*, from Vulgar Latin *\*sequita*, from *sequor*.
- Reference: Wiktionary, [suitable](https://en.wiktionary.org/wiki/suitable#English) — *suit* + *-able*.
- Reference: Wiktionary (Middle English), [sute](https://en.wiktionary.org/wiki/sute#Middle_English) — (Middle English *sute*) borrowed from Anglo-Norman *suite*, from Vulgar Latin *\*sequita*, from Latin *sequor*.

## current

- Record: `{prefix:null, stem:"curr", suffix:"-ent", literal:"run + being", definition:"happening now; also, a flow of water, air, or electricity"}`
- Review: Confirmed `curr` + `-ent`.
- Reference: Wiktionary, [current](https://en.wiktionary.org/wiki/current#English) — from Old French *corant*, present participle of *courre* "to run", from Latin *currō*, *currere* "to run".

## occur

- Record: `{prefix:"ob-", stem:"curr", suffix:null, literal:"against run", definition:"to happen"}`
- Review: Confirmed `ob-` + `curr`.
- Reference: Wiktionary, [occur](https://en.wiktionary.org/wiki/occur#English) — from Latin *occurrō* "run to meet, run against, befall, present itself" from *ob-* "against" + *currō* "run, hurry, move".

## security

- Record: `{prefix:"se-", stem:"cur", suffix:"-ity", literal:"without care + quality of", definition:"the state of being safe and protected"}`
- Review: Corrected the stem from `curr` (run) to `cur` (care): *security* comes from Latin *sēcūrus* = *sē-* "without" + *cūra* "care". Literal changed from "run apart" to "without care". The shared `se-` prefix gloss was widened from "apart, aside" to "apart, aside, without" so the game teaches the sense used here.
- Reference: Wiktionary, [security](https://en.wiktionary.org/wiki/security#English) — from Latin *sēcūritās*, from *sēcūrus* "safe, secure", from *sē-* "without" + *cūra* "care".
- Reference: Wiktionary (Latin), [securus](https://en.wiktionary.org/wiki/securus#Latin) — *sēcūrus* = *sē-* "without" + *cūra* "care".

## evolve

- Record: `{prefix:"ex-", stem:"volv", suffix:null, literal:"out of roll", definition:"to develop slowly over time"}`
- Review: Confirmed `ex-` + `volv` (Latin *ē-* is a short form of *ex*).
- Reference: Wiktionary, [evolve](https://en.wiktionary.org/wiki/evolve#English) — from Latin *ēvolvō* "unroll, unfold", from *ē-* "out of" (short form of *ex*) + *volvō* "roll".

## involve

- Record: `{prefix:"in-", stem:"volv", suffix:null, literal:"into roll", definition:"to include someone or something as a part"}`
- Review: Confirmed `in-` + `volv`.
- Reference: Wiktionary, [involve](https://en.wiktionary.org/wiki/involve#English) — from Late Middle English *involven* "to cloud; to encumber; to envelop, surround", from Old French *involver*.
- Reference: Wiktionary (Latin), [involvo](https://en.wiktionary.org/wiki/involvo#Latin) — *involvō* = *in-* "in, at, on" + *volvō* "roll".

## involvement

- Record: `{prefix:"in-", stem:"volv", suffix:"-ment", literal:"into roll + act of", definition:"the act of taking part in something"}`
- Review: Confirmed as *involve* + *-ment*.
- Reference: Wiktionary, [involvement](https://en.wiktionary.org/wiki/involvement#English) — *involve* + *-ment*.

## revolution

- Record: `{prefix:"re-", stem:"volv", suffix:"-ion", literal:"back roll + act of", definition:"a big, sudden change, especially in how a country is ruled; also, one full turn"}`
- Review: Confirmed `re-` + `volv` + `-ion`.
- Reference: Wiktionary, [revolution](https://en.wiktionary.org/wiki/revolution#English) — from Late Latin *revolūtiō* "the act of revolving; revolution", from *revolvō* "roll back, revolve".

## general

- Record: `{prefix:null, stem:"gen", suffix:"-al", literal:"kind + relating to", definition:"about most people or things, not specific details; also, a top army officer"}`
- Review: Confirmed `gen` + `-al` (Latin *generālis*, from *genus* "class, kind"). Literal changed from "birth" to "kind", the source's gloss of *genus* here.
- Reference: Wiktionary, [general](https://en.wiktionary.org/wiki/general#English) — from Latin *generālis*, from *genus* "class, kind" + *-ālis* "-al".

## generate

- Record: `{prefix:null, stem:"gen", suffix:"-ate", literal:"birth + to make", definition:"to produce or create something"}`
- Review: Confirmed `gen` + `-ate` (Latin *generō*, from *genus* "descent, origin, birth").
- Reference: Wiktionary, [generate](https://en.wiktionary.org/wiki/generate#English) — from Latin *generō* "beget, procreate, produce" + *-ate*, from *genus* "a kind, race, family".
- Reference: Wiktionary (Latin), [genero](https://en.wiktionary.org/wiki/genero#Latin) — *generō* = *genus* "descent, origin, birth" + *-ō*.

## generation

- Record: `{prefix:null, stem:"gen", suffix:"-ion", literal:"birth + act of", definition:"all the people born around the same time"}`
- Review: Confirmed `gen` + `-ion`.
- Reference: Wiktionary, [generation](https://en.wiktionary.org/wiki/generation#English) — from Latin *generātiō*, from *generō*, *generāre* "to beget, generate"; *generate* + *-ion*.

## generator

- Record: `{prefix:null, stem:"gen", suffix:"-or", literal:"birth + that which", definition:"a machine that produces electricity"}`
- Review: Confirmed `gen` + `-or`.
- Reference: Wiktionary, [generator](https://en.wiktionary.org/wiki/generator#English) — from the past participle of Latin *genero* "beget, father"; *generate* + *-or*.

## generous

- Record: `{prefix:null, stem:"gen", suffix:"-ous", literal:"birth + full of", definition:"happy to give more than is expected"}`
- Review: Confirmed `gen` + `-ous` (Latin *generōsus* "of noble birth").
- Reference: Wiktionary, [generous](https://en.wiktionary.org/wiki/generous#English) — from Middle French *genereux*, and its source, Latin *generōsus* "of noble birth", from *genus* "race, stock".
- Reference: Wiktionary (Latin), [generosus](https://en.wiktionary.org/wiki/generosus#Latin) — *generōsus* = *genus* "birth, origin" + *-ōsus*.

## affirmative

- Record: `{prefix:"ad-", stem:"firm", suffix:"-ive", literal:"to strengthen + tending to", definition:"saying or showing that something is true; saying yes"}`
- Review: Confirmed `ad-` + `firm` + `-ive` (Latin *affirmō* "strengthen"). Literal changed from "strong to" to "make firm"; replaced "expecting the best".
- Reference: Wiktionary, [affirmative](https://en.wiktionary.org/wiki/affirmative#English) — from Latin *affirmativus*, from *affirmare* "to assert".
- Reference: Wiktionary (Latin), [affirmo](https://en.wiktionary.org/wiki/affirmo#Latin) — *affirmō* = *ad-* "to, towards, at" + *firmō* "strengthen, fortify".

## confirm

- Record: `{prefix:"con-", stem:"firm", suffix:null, literal:"together make firm", definition:"to show or say that something is definitely true"}`
- Review: Confirmed `con-` + `firm`. Literal changed from "strong with" to "make firm", the source's gloss of *cōnfirmāre*.
- Reference: Wiktionary, [confirm](https://en.wiktionary.org/wiki/confirm#English) — from Latin *cōnfirmāre* "to make firm, strengthen, establish", from *con-* "together" + *firmāre* "to make firm", from *firmus* "firm".

## confirmation

- Record: `{prefix:"con-", stem:"firm", suffix:"-ion", literal:"together make firm + act of", definition:"proof or a statement that something is true"}`
- Review: Confirmed `con-` + `firm` + `-ion`. Literal changed to "make firm".
- Reference: Wiktionary, [confirmation](https://en.wiktionary.org/wiki/confirmation#English) — from Latin *cōnfirmātiō*, noun of process from *cōnfirmātus* "confirmed", perfect passive participle of *cōnfirmāre*.

## infirmary

- Record: `{prefix:"in-", stem:"firm", suffix:"-ary", literal:"not strong + place for", definition:"a place where sick or injured people are cared for, such as in a school"}`
- Review: Confirmed `in-` (not) + `firm` + `-ary` via Latin *infirmus* "weak". Literal changed from "strong into" to "not strong".
- Reference: Wiktionary, [infirmary](https://en.wiktionary.org/wiki/infirmary#English) — from Medieval Latin *infirmaria*, from Latin *infirmus*.
- Reference: Wiktionary (Latin), [infirmus](https://en.wiktionary.org/wiki/infirmus#Latin) — *infirmus* = *in-* "not" + *firmus* "strong, firm"; "weak, feeble".

## aggression

- Record: `{prefix:"ad-", stem:"grad", suffix:"-ion", literal:"to step + act of", definition:"angry or violent behavior toward others"}`
- Review: Confirmed `ad-` + `grad` + `-ion`.
- Reference: Wiktionary, [aggression](https://en.wiktionary.org/wiki/aggression#English) — from Latin *aggressio*, from *aggressus*, past participle of *aggredior* "to approach, address, attack".
- Reference: Wiktionary (Latin), [aggredior](https://en.wiktionary.org/wiki/aggredior#Latin) — *aggredior* = *ad-* "to" + *gradior* "step, walk".

## aggressive

- Record: `{prefix:"ad-", stem:"grad", suffix:"-ive", literal:"to step + tending to", definition:"ready or likely to attack or argue"}`
- Review: Confirmed as *aggress* + *-ive*; replaced "tending to spread quickly".
- Reference: Wiktionary, [aggressive](https://en.wiktionary.org/wiki/aggressive#English) — *aggress* + *-ive*.
- Reference: Wiktionary (Latin), [aggredior](https://en.wiktionary.org/wiki/aggredior#Latin) — *aggredior* = *ad-* "to" + *gradior* "step, walk".

## congress

- Record: `{prefix:"con-", stem:"grad", suffix:null, literal:"together step", definition:"a group of people chosen to make a country's laws"}`
- Review: Confirmed `con-` + `grad`. Literal changed from "step with" to "step together", matching *congredior* "to go, come together".
- Reference: Wiktionary, [congress](https://en.wiktionary.org/wiki/congress#English) — from Latin *congressum*, the past participle of *congredior* "to go, come together", itself from *con-* + *gradior* "to go, step".

## progress

- Record: `{prefix:"pro-", stem:"grad", suffix:null, literal:"forward step", definition:"movement forward, or improvement over time"}`
- Review: Confirmed `pro-` + `grad`.
- Reference: Wiktionary, [progress](https://en.wiktionary.org/wiki/progress#English) — from Latin *prōgressus* "an advance", from the participle stem of *prōgredī* "to go forward, advance, develop", from *pro-* + *gradior*.

## compartment

- Record: `{prefix:"con-", stem:"part", suffix:"-ment", literal:"with share + result of", definition:"a separate section inside a container or space"}`
- Review: Confirmed `con-` + `part` + `-ment` (Late Latin *compartior* "to share with").
- Reference: Wiktionary, [compartment](https://en.wiktionary.org/wiki/compartment#English) — from Middle French *compartiment*, from Italian *compartimento*, from Late Latin *compartior*, *compartiri* "to divide with, to share with".
- Reference: Wiktionary (Latin), [compartior](https://en.wiktionary.org/wiki/compartior#Latin) — *compartior* = *con-* + *partior*: "to share (divide with another)".

## depart

- Record: `{prefix:"de-", stem:"part", suffix:null, literal:"away share", definition:"to leave"}`
- Review: Confirmed `de-` + `part` (Late Latin *dēpartiō* "to divide"). Literal changed from "share down" to "share away", matching the source's gloss of *dē-* ("away from") and the `de-` family note.
- Reference: Wiktionary, [depart](https://en.wiktionary.org/wiki/depart#English) — from Old French *departir*, from Late Latin *departiō* "to divide", from *dē* "away from" + *partiō* "part, divide".

## department

- Record: `{prefix:"de-", stem:"part", suffix:"-ment", literal:"away share + result of", definition:"a section of a large organization, store, or school"}`
- Review: Confirmed `de-` + `part` + `-ment` via French *département*. Literal changed to "share away".
- Reference: Wiktionary, [department](https://en.wiktionary.org/wiki/department#English) — from Middle French *département*; later senses from Modern French *département*.
- Reference: Wiktionary (Latin), [departio](https://en.wiktionary.org/wiki/departio#Latin) — *dēpartiō* = *dē-* "away from" + *partiō* "part, divide".

## departure

- Record: `{prefix:"de-", stem:"part", suffix:"-ure", literal:"away share + process of", definition:"the act of leaving"}`
- Review: Confirmed as *depart* + *-ure*. Literal changed to "share away".
- Reference: Wiktionary, [departure](https://en.wiktionary.org/wiki/departure#English) — from Old French *deporteure* "departure"; *depart* + *-ure*.

## concern

- Record: `{prefix:"con-", stem:"cern", suffix:null, literal:"together sift", definition:"a feeling of worry, or something that matters to you"}`
- Review: Confirmed `con-` + `cern`. Literal changed from "separate with" to "sift together", the source's gloss of Latin *concernō*.
- Reference: Wiktionary, [concern](https://en.wiktionary.org/wiki/concern#English) — from Medieval Latin *concernō* "I distinguish, have respect to", from Latin *concernō* "to mix, sift, or mingle together, as in a sieve", combined form of *con-* + *cernō* "distinguish".

## discretion

- Record: `{prefix:"dis-", stem:"cern", suffix:"-ion", literal:"apart separate + act of", definition:"the freedom to decide what to do; also, care in keeping things private"}`
- Review: Confirmed `dis-` + `cern` + `-ion`; replaced "refined taste".
- Reference: Wiktionary, [discretion](https://en.wiktionary.org/wiki/discretion#English) — from Late Latin *discrētiō*, from Latin *discerno*; *discreet* + *-ion*.
- Reference: Wiktionary (Latin), [discerno](https://en.wiktionary.org/wiki/discerno#Latin) — *discernō* = *dis-* "asunder, apart" + *cernō* "to see, discern".

## secret

- Record: `{prefix:"se-", stem:"cern", suffix:null, literal:"apart sift", definition:"something kept hidden from others"}`
- Review: Confirmed `se-` + `cern` via Latin *sēcrētum*/*sēcernō*. Literal changed from "separate apart" to "set apart".
- Reference: Wiktionary, [secret](https://en.wiktionary.org/wiki/secret#English) — from Latin *sēcrētum*.
- Reference: Wiktionary, [secretary](https://en.wiktionary.org/wiki/secretary#English) — from Latin *secrētus* "private, secret", past participle of *secerno* "to separate, set apart".
- Reference: Wiktionary (Latin), [secerno](https://en.wiktionary.org/wiki/secerno#Latin) — *sēcernō* = *sē-* "aside" + *cernō* "to see, to discern".

## secretary

- Record: `{prefix:"se-", stem:"cern", suffix:"-ary", literal:"apart sift + one who", definition:"a person whose job is to handle letters, records, and appointments"}`
- Review: Confirmed `se-` + `cern` + `-ary`. Literal changed to "set apart".
- Reference: Wiktionary, [secretary](https://en.wiktionary.org/wiki/secretary#English) — from Medieval Latin *secrētārius* "one entrusted with secrets", from Latin *secrētus* "private, secret", past participle of *secerno* "to separate, set apart".

## conclude

- Record: `{prefix:"con-", stem:"clud", suffix:null, literal:"with close", definition:"to bring something to an end, or to decide after thinking"}`
- Review: Confirmed `con-` + `clud`.
- Reference: Wiktionary, [conclude](https://en.wiktionary.org/wiki/conclude#English) — from Latin *conclūdō*, *conclūdere* "to shut up, close, end".
- Reference: Wiktionary (Latin), [concludo](https://en.wiktionary.org/wiki/concludo#Latin) — *conclūdō* = *con-* + *claudō*.

## conclusion

- Record: `{prefix:"con-", stem:"clud", suffix:"-ion", literal:"with close + act of", definition:"the end of something, or a decision reached by thinking"}`
- Review: Confirmed `con-` + `clud` + `-ion`.
- Reference: Wiktionary, [conclusion](https://en.wiktionary.org/wiki/conclusion#English) — from Latin *conclūsiō*, from the past participle stem of *conclūdō* "to conclude", from *con-* + *claudō*.

## exclusive

- Record: `{prefix:"ex-", stem:"clud", suffix:"-ive", literal:"out shut + tending to", definition:"limited to certain people only"}`
- Review: Confirmed `ex-` + `clud` + `-ive`. Literal changed from "close out of" to "shut out".
- Reference: Wiktionary, [exclusive](https://en.wiktionary.org/wiki/exclusive#English) — from Latin *exclūsīvus*, from *excludere* "to shut out, exclude", from *ex-* "out" + variant form of *claudere* "to close, shut".

## include

- Record: `{prefix:"in-", stem:"clud", suffix:null, literal:"in shut", definition:"to make something part of a group"}`
- Review: Confirmed `in-` + `clud`. Literal changed from "close into" to "shut in".
- Reference: Wiktionary, [include](https://en.wiktionary.org/wiki/include#English) — from Latin *inclūdō* "to shut in, enclose, insert", from *in-* "in" + *claudere* "to shut".

## confuse

- Record: `{prefix:"con-", stem:"fus", suffix:null, literal:"together pour", definition:"to make someone unsure or unable to understand"}`
- Review: Confirmed `con-` + `fus` (Latin *cōnfundō*). Literal changed from "pour with" to "pour together".
- Reference: Wiktionary, [confuse](https://en.wiktionary.org/wiki/confuse#English) — back-formation from *confused*, from Latin *cōnfūsus*, past participle of *cōnfundō*.
- Reference: Wiktionary (Latin), [confundo](https://en.wiktionary.org/wiki/confundo#Latin) — *cōnfundō* = *con-* "with, together" + *fundō* "pour".

## confusion

- Record: `{prefix:"con-", stem:"fus", suffix:"-ion", literal:"together pour + state of", definition:"the state of being unsure or not understanding"}`
- Review: Confirmed `con-` + `fus` + `-ion`. Literal changed to "pour together".
- Reference: Wiktionary, [confusion](https://en.wiktionary.org/wiki/confusion#English) — from Latin *confusio*; *confuse* + *-ion*.
- Reference: Wiktionary (Latin), [confundo](https://en.wiktionary.org/wiki/confundo#Latin) — *cōnfundō* = *con-* "with, together" + *fundō* "pour".

## fusion

- Record: `{prefix:null, stem:"fus", suffix:"-ion", literal:"pour + act of", definition:"the joining of two or more things into one"}`
- Review: Confirmed `fus` + `-ion`.
- Reference: Wiktionary, [fusion](https://en.wiktionary.org/wiki/fusion#English) — from Latin *fūsiōnem*, from *fusus*, past participle of *fundō* "to pour; to melt".

## conversation

- Record: `{prefix:"con-", stem:"vert", suffix:"-ion", literal:"with turn + act of", definition:"a talk between two or more people"}`
- Review: Confirmed `con-` + `vert` + `-ion` with a caveat: the Latin source is *conversor* "abide, keep company with" (*con-* + *versor*, a form related to *vertō*). Literal changed from "turn with" to "keep company with".
- Reference: Wiktionary, [conversation](https://en.wiktionary.org/wiki/conversation#English) — from Latin *conversātiō* "conversation", from *conversor* "abide, keep company with".
- Reference: Wiktionary (Latin), [conversor](https://en.wiktionary.org/wiki/conversor#Latin) — *conversor* = *con-* + *versor* "to dwell, be busy".

## convert

- Record: `{prefix:"con-", stem:"vert", suffix:null, literal:"completely turn", definition:"to change something into a different form or use"}`
- Review: Confirmed `con-` + `vert`. Literal changed from "turn with" to "turn around", the source's gloss of *convertō*.
- Reference: Wiktionary, [convert](https://en.wiktionary.org/wiki/convert#English) — from Old French *convertir*, from Latin *converto* "turn around".
- Reference: Wiktionary (Latin), [converto](https://en.wiktionary.org/wiki/converto#Latin) — *convertō* = *con-* + *vertō*.

## reverse

- Record: `{prefix:"re-", stem:"vert", suffix:null, literal:"back turn", definition:"to go or turn backward; also, the opposite"}`
- Review: Confirmed `re-` + `vert` via Latin *reversus* (*re-* + *versō*, a form related to *vertō*).
- Reference: Wiktionary, [reverse](https://en.wiktionary.org/wiki/reverse#English) — from Latin *reversus*, perfect passive participle of *reversō*, from *re-* + *versō*.
- Reference: Wiktionary (Latin), [reverso](https://en.wiktionary.org/wiki/reverso#Latin) — *reversō*: from *re-* + *versō*; "to turn back, turn around".

## correct

- Record: `{prefix:"con-", stem:"rect", suffix:null, literal:"together make straight", definition:"right, with no mistakes"}`
- Review: Confirmed `con-` + `rect` via Latin *corrigere* (*con-* + *regō*). Literal changed from "straight with" to "make straight"; replaced "censure severely".
- Reference: Wiktionary, [correct](https://en.wiktionary.org/wiki/correct#English) — from Latin *correctus* "improved, amended, correct", past participle of *corrigere* "to make straight, make right, make better, improve, correct", from *con-* "together" + combining form of *rego*.
- Reference: Wiktionary (Latin), [corrigo](https://en.wiktionary.org/wiki/corrigo#Latin) — *corrigō* = *con-* + *regō*: "to correct (set right)".

## correction

- Record: `{prefix:"con-", stem:"rect", suffix:"-ion", literal:"together make straight + act of", definition:"a change that fixes a mistake"}`
- Review: Confirmed `con-` + `rect` + `-ion`. Literal changed to "make straight".
- Reference: Wiktionary, [correction](https://en.wiktionary.org/wiki/correction#English) — from Old French *correccion*, from Latin *corrēctiō*.
- Reference: Wiktionary (Latin), [corrigo](https://en.wiktionary.org/wiki/corrigo#Latin) — *corrigō* = *con-* + *regō*: "to correct (set right)".

## regent

- Record: `{prefix:null, stem:"rect", suffix:"-ent", literal:"rule + one who", definition:"a person who rules in place of a king or queen who cannot"}`
- Review: Confirmed `rect` + `-ent` via Latin *regēns*, from *regō* "to govern". Literal changed from "straight" to "rule".
- Reference: Wiktionary, [regent](https://en.wiktionary.org/wiki/regent#English) — from Latin *regēns* "ruling; ruler, governor, prince", present participle of *regō* "to govern, to steer".
- Reference: Wiktionary (Latin), [regens](https://en.wiktionary.org/wiki/regens#Latin) — present active participle of *regō* "rule".

## region

- Record: `{prefix:null, stem:"rect", suffix:"-ion", literal:"direct + act of", definition:"an area of land or of the world"}`
- Review: Confirmed `rect` + `-ion` via Latin *regiō* (*regō* + *-iō*). Literal changed from "straight" to "direction", the Latin entry's first sense of *regiō*.
- Reference: Wiktionary, [region](https://en.wiktionary.org/wiki/region#English) — from Latin *regiō*, from *regō*.
- Reference: Wiktionary (Latin), [regio](https://en.wiktionary.org/wiki/regio#Latin) — *regiō* = *regō* + *-iō*: "direction, line".

## decision

- Record: `{prefix:"de-", stem:"cis", suffix:"-ion", literal:"off cut + act of", definition:"a choice that you make after thinking"}`
- Review: Confirmed `de-` + `cis` + `-ion` (Latin *dēcīdō*, *dē* + *caedō* "cut"). Literal changed from "cut down" to "cut off", the source's gloss of *dēcīdō*.
- Reference: Wiktionary, [decision](https://en.wiktionary.org/wiki/decision#English) — from Latin *dēcīsiō*, from *dēcīdō* "to decide".
- Reference: Wiktionary, [decide](https://en.wiktionary.org/wiki/decide#English) — from Latin *dēcīdere*, infinitive of *dēcīdō* "cut off, decide", from *dē* "down from" + *caedō* "cut".

## decisive

- Record: `{prefix:"de-", stem:"cis", suffix:"-ive", literal:"off cut + tending to", definition:"able to make choices quickly and firmly; also, settling something clearly"}`
- Review: Confirmed as *decide* + *-ive* (via French *décisif*). Literal changed to "cut off".
- Reference: Wiktionary, [decisive](https://en.wiktionary.org/wiki/decisive#English) — from Middle French *décisif*, equivalent to *decide* + *-ive*.
- Reference: Wiktionary, [decide](https://en.wiktionary.org/wiki/decide#English) — from Latin *dēcīdō* "cut off, decide", from *dē* "down from" + *caedō* "cut".

## precise

- Record: `{prefix:"pre-", stem:"cis", suffix:null, literal:"before cut", definition:"exact and accurate"}`
- Review: Confirmed `pre-` + `cis` (Latin *praecīdō*, *prae-* + *caedō*).
- Reference: Wiktionary, [precise](https://en.wiktionary.org/wiki/precise#English) — from Middle French *précis*, from Latin *praecīsus*, perfect passive participle of *praecīdere*, from *prae-* "before, in front" + *caedere* "cut; strike".

## precision

- Record: `{prefix:"pre-", stem:"cis", suffix:"-ion", literal:"before cut + state of", definition:"the quality of being exact and accurate"}`
- Review: Confirmed as *precise* + *-ion*.
- Reference: Wiktionary, [precision](https://en.wiktionary.org/wiki/precision#English) — from Middle French *precision*; *precise* + *-ion*.
- Reference: Wiktionary (Latin), [praecido](https://en.wiktionary.org/wiki/praecido#Latin) — *praecīdō* = *prae-* + *caedō* "cut; strike".

## define

- Record: `{prefix:"de-", stem:"fin", suffix:null, literal:"completely set a limit", definition:"to explain exactly what a word or idea means"}`
- Review: Confirmed `de-` + `fin` (Latin *dēfīniō*). Literal changed from "end down" to "set a limit", the source's gloss of *fīniō*. Here *dē-* is intensive ("completely"), so the shared `de-` gloss was widened to "down, away, completely" (Wiktionary [de-](https://en.wiktionary.org/wiki/de-#English): "intensifying").
- Reference: Wiktionary, [define](https://en.wiktionary.org/wiki/define#English) — from Latin *dēfīniō* "limit, settle, define", from *dē* + *fīniō* "set a limit, bound, end".

## definition

- Record: `{prefix:"de-", stem:"fin", suffix:"-ion", literal:"completely set a limit + act of", definition:"an explanation of what a word or idea means"}`
- Review: Confirmed `de-` + `fin` + `-ion` (*define* + *-ition*). Literal changed to "set a limit"; replaced "clarity of outline". See *define*: `de-` is intensive here.
- Reference: Wiktionary, [definition](https://en.wiktionary.org/wiki/definition#English) — from Latin *dēfīnītiō*, from *dēfīniō*; *define* + *-ition*.
- Reference: Wiktionary (Latin), [definio](https://en.wiktionary.org/wiki/definio#Latin) — *dēfīniō* = *dē-* + *fīniō* "set a limit, bound, end".

## final

- Record: `{prefix:null, stem:"fin", suffix:"-al", literal:"end + relating to", definition:"coming at the end; last"}`
- Review: Confirmed `fin` + `-al`.
- Reference: Wiktionary, [final](https://en.wiktionary.org/wiki/final#English) — from Latin *fīnālis* "of or relating to the end or to boundaries", from *fīnis* "end".

## finance

- Record: `{prefix:null, stem:"fin", suffix:"-ance", literal:"end + state of", definition:"the management of money"}`
- Review: Confirmed `fin` + `-ance` with a caveat: it comes through Middle French *finer* "to pay ransom", from *fin* "end", from Latin *fīnis*.
- Reference: Wiktionary, [finance](https://en.wiktionary.org/wiki/finance#English) — from Middle French *finance*, from *finer* "to pay ransom", from *fin* "end", from Latin *fīnis*.

## describe

- Record: `{prefix:"de-", stem:"scrib", suffix:null, literal:"down write", definition:"to say or write what someone or something is like"}`
- Review: Confirmed `de-` + `scrib`.
- Reference: Wiktionary, [describe](https://en.wiktionary.org/wiki/describe#English) — from Latin *dēscrībō* "to copy off, transcribe, sketch off, describe in painting or writing", from *dē* "off" + *scrībō* "write".

## description

- Record: `{prefix:"de-", stem:"scrib", suffix:"-ion", literal:"down write + act of", definition:"words that tell what someone or something is like"}`
- Review: Confirmed `de-` + `scrib` + `-ion`; replaced "sort or variety".
- Reference: Wiktionary, [description](https://en.wiktionary.org/wiki/description#English) — from Latin *dēscrīptiō*, noun of action of *dēscrībō* "to describe"; *describe* + *-tion*.
- Reference: Wiktionary (Latin), [describo](https://en.wiktionary.org/wiki/describo#Latin) — *dēscrībō* = *dē-* + *scrībō* "write".

## prescription

- Record: `{prefix:"pre-", stem:"scrib", suffix:"-ion", literal:"before write + act of", definition:"a doctor's written instructions for medicine"}`
- Review: Confirmed `pre-` + `scrib` + `-ion`.
- Reference: Wiktionary, [prescription](https://en.wiktionary.org/wiki/prescription#English) — from Latin *praescriptio* "preface; pretext; something written ahead of time", from *prae-* "before" + *scribere* "to write" + *-tio*.

## transcript

- Record: `{prefix:"trans-", stem:"scrib", suffix:null, literal:"across write", definition:"a written copy of what was said"}`
- Review: Confirmed `trans-` + `scrib`.
- Reference: Wiktionary, [transcript](https://en.wiktionary.org/wiki/transcript#English) — from Latin *transcriptum*, from *transcribere*.
- Reference: Wiktionary (Latin), [transcribo](https://en.wiktionary.org/wiki/transcribo#Latin) — *trānscrībō* = *trāns-* + *scrībō*.

## disorder

- Record: `{prefix:"dis-", stem:"ordin", suffix:null, literal:"lack of order", definition:"a lack of order; a mess"}`
- Review: Corrected the decomposition: the record had a `-er` suffix, but *disorder* is *dis-* + *order*, and the *-er* of *order* is not a suffix (it is French *ordre*, from Latin *ōrdinem*). Suffix removed. Literal changed from "order apart" to "lack of order"; *dis-* here is negative, so the shared `dis-` gloss was widened to "apart, away, not" (Wiktionary [dis-](https://en.wiktionary.org/wiki/dis-#English): "not, the reverse of").
- Reference: Wiktionary, [disorder](https://en.wiktionary.org/wiki/disorder#English) — from Old French *desordre*, from *des-* + *ordre*; surface analysis *dis-* + *order* (<< Latin *ōrdō*).

## extraordinary

- Record: `{prefix:"extra-", stem:"ordin", suffix:"-ary", literal:"outside the order + relating to", definition:"very unusual or remarkable"}`
- Review: Confirmed `extra-` + `ordin` + `-ary`. Literal changed from "order outside" to "outside the order", the Latin phrase behind the word.
- Reference: Wiktionary, [extraordinary](https://en.wiktionary.org/wiki/extraordinary#English) — from Latin *extrāōrdinārius*; surface analysis *extra-* + *ordinary*.
- Reference: Wiktionary (Latin), [extraordinarius](https://en.wiktionary.org/wiki/extraordinarius#Latin) — from the phrase *extrā ōrdinem* "outside the order".

## order

- Record: `{prefix:null, stem:"ordin", suffix:null, literal:"order", definition:"the way things are arranged; also, a command to do something"}`
- Review: Corrected the decomposition: removed the `-er` suffix, which is not a suffix here; *order* comes from Old French *ordre*, from Latin *ōrdinem*, accusative of *ōrdō*. Replaced "a degree in a continuum".
- Reference: Wiktionary, [order](https://en.wiktionary.org/wiki/order#English) — from Old French *ordre*, *ordene* "order, rank", from Latin *ōrdinem*, accusative of *ōrdō* "row, rank, regular arrangement".

## ordinary

- Record: `{prefix:null, stem:"ordin", suffix:"-ary", literal:"order + relating to", definition:"normal and usual; not special"}`
- Review: Confirmed `ordin` + `-ary`; replaced the probate-judge sense.
- Reference: Wiktionary, [ordinary](https://en.wiktionary.org/wiki/ordinary#English) — from Medieval Latin *ordinarius*, noun use of Latin *ōrdinārius* "regular, orderly", from *ōrdō* "order".

## evacuate

- Record: `{prefix:"ex-", stem:"vac", suffix:"-ate", literal:"out of empty + to make", definition:"to move people out of a dangerous place"}`
- Review: Confirmed `ex-` + `vac` + `-ate`.
- Reference: Wiktionary, [evacuate](https://en.wiktionary.org/wiki/evacuate#English) — from Latin *ēvacuātus*, the perfect passive participle of *ēvacuō* "to empty out, evacuate".
- Reference: Wiktionary (Latin), [evacuo](https://en.wiktionary.org/wiki/evacuo#Latin) — *ēvacuō* = *ex-* + *vacuō* "make empty".

## evacuation

- Record: `{prefix:"ex-", stem:"vac", suffix:"-ion", literal:"out of empty + act of", definition:"the act of moving people out of a dangerous place"}`
- Review: Confirmed `ex-` + `vac` + `-ion`.
- Reference: Wiktionary, [evacuation](https://en.wiktionary.org/wiki/evacuation#English) — from Late Latin *ēvacuātiō*; *evacuate* + *-ion*.

## vacant

- Record: `{prefix:null, stem:"vac", suffix:"-ant", literal:"empty + being", definition:"empty; not being used"}`
- Review: Confirmed `vac` + `-ant`.
- Reference: Wiktionary, [vacant](https://en.wiktionary.org/wiki/vacant#English) — from Old French *vacant*, from Latin *vacāns*.
- Reference: Wiktionary (Latin), [vacans](https://en.wiktionary.org/wiki/vacans#Latin) — present active participle of *vacō*.

## vacation

- Record: `{prefix:null, stem:"vac", suffix:"-ion", literal:"empty + state of", definition:"a time away from work or school for rest or travel"}`
- Review: Confirmed `vac` + `-ion`; replaced the verb gloss.
- Reference: Wiktionary, [vacation](https://en.wiktionary.org/wiki/vacation#English) — from Old French *vacacion*, from Latin *vacātiō*; *vacate* + *-ion*.
- Reference: Wiktionary (Latin), [vacatio](https://en.wiktionary.org/wiki/vacatio#Latin) — *vacātiō* = *vacō* "to be free" + *-tiō*.

## advocate

- Record: `{prefix:"ad-", stem:"voc", suffix:"-ate", literal:"to call + to make", definition:"to speak in support of something; also, a person who does this"}`
- Review: Confirmed `ad-` + `voc` + `-ate`.
- Reference: Wiktionary, [advocate](https://en.wiktionary.org/wiki/advocate#English) — from Latin *advocātus* "an advocate", from the substantivization of the perfect passive participle of *advocāre* "to call for".
- Reference: Wiktionary (Latin), [advoco](https://en.wiktionary.org/wiki/advoco#Latin) — *advocō* = *ad-* "to, towards, at" + *vocō* "to call, summon".

## provoke

- Record: `{prefix:"pro-", stem:"voc", suffix:null, literal:"forward call", definition:"to cause a reaction, especially by annoying someone"}`
- Review: Confirmed `pro-` + `voc`.
- Reference: Wiktionary, [provoke](https://en.wiktionary.org/wiki/provoke#English) — from Middle French *provoquer*, from Latin *prōvocāre*.
- Reference: Wiktionary (Latin), [provoco](https://en.wiktionary.org/wiki/provoco#Latin) — *prōvocō* = *prō-* "in front of, for" + *vocō* "call".

## vocal

- Record: `{prefix:null, stem:"voc", suffix:"-al", literal:"voice + relating to", definition:"relating to the voice; also, expressing opinions openly"}`
- Review: Confirmed `voc` + `-al` via Latin *vōcālis* (*vōx* + *-ālis*). Literal changed from "call" to "voice"; replaced the song-only noun gloss.
- Reference: Wiktionary, [vocal](https://en.wiktionary.org/wiki/vocal#English) — from Latin *vōcālis* "uttering a voice, sounding, speaking", from *vōx* "a voice, sound, tone" + *-ālis*.

## approval

- Record: `{prefix:"ad-", stem:"prob", suffix:"-al", literal:"to test + act of", definition:"the feeling that something is good, or official permission"}`
- Review: Confirmed as *approve* + *-al*; *approve* comes from Latin *approbō* (*ad-* + *probō*). The `-al` here forms a noun of action, so the shared `-al` gloss was widened to "relating to; act of" (Wiktionary [-al](https://en.wiktionary.org/wiki/-al#English): "forming nouns, especially of verbal action").
- Reference: Wiktionary, [approval](https://en.wiktionary.org/wiki/approval#English) — *approve* + *-al*.
- Reference: Wiktionary, [approve](https://en.wiktionary.org/wiki/approve#English) — from Old French *aprover*, from Latin *approbō*, from *ad* + ….
- Reference: Wiktionary (Latin), [approbo](https://en.wiktionary.org/wiki/approbo#Latin) — *approbō* = *ad-* "to, towards, at" + *probō* "test, examine; approve".

## probable

- Record: `{prefix:null, stem:"prob", suffix:"-able", literal:"test + able to be", definition:"likely to happen or be true"}`
- Review: Confirmed `prob` + `-able`.
- Reference: Wiktionary, [probable](https://en.wiktionary.org/wiki/probable#English) — from Latin *probābilis* "that may be proved, credible", from *probāre* "to test, examine".

## probation

- Record: `{prefix:null, stem:"prob", suffix:"-ion", literal:"test + act of", definition:"a period of testing someone's behavior or ability"}`
- Review: Confirmed `prob` + `-ion`.
- Reference: Wiktionary, [probation](https://en.wiktionary.org/wiki/probation#English) — from Latin *probatio* "a trying, inspection, examination", from *probare*, past participle *probatus* "to test, examine".

## audible

- Record: `{prefix:null, stem:"aud", suffix:"-ible", literal:"hear + able to be", definition:"loud enough to be heard"}`
- Review: Confirmed `aud` + `-ible`.
- Reference: Wiktionary, [audible](https://en.wiktionary.org/wiki/audible#English) — from Late Latin *audibilis*, from Latin *audire* "to hear".

## audition

- Record: `{prefix:null, stem:"aud", suffix:"-ion", literal:"hear + act of", definition:"a short performance to show if someone is good enough for a role"}`
- Review: Confirmed `aud` + `-ion`; chose the common sense.
- Reference: Wiktionary, [audition](https://en.wiktionary.org/wiki/audition#English) — from Latin *audītiō*, from *audiō* "to hear".
- Reference: Wiktionary (Latin), [auditio](https://en.wiktionary.org/wiki/auditio#Latin) — *audītiō* = *audiō* "to hear" + *-tiō*.

## inaudible

- Record: `{prefix:"in-", stem:"aud", suffix:"-ible", literal:"not hear + able to be", definition:"too quiet to be heard"}`
- Review: Confirmed `in-` (not) + *audible*.
- Reference: Wiktionary, [inaudible](https://en.wiktionary.org/wiki/inaudible#English) — *in-* + *audible*.

## comfort

- Record: `{prefix:"con-", stem:"fort", suffix:null, literal:"with strong", definition:"a relaxed feeling with no pain or worry; also, kindness to someone who is upset"}`
- Review: Confirmed `con-` + `fort` via Late Latin *cōnfortō* (*con-* + *fortis* "strong").
- Reference: Wiktionary, [comfort](https://en.wiktionary.org/wiki/comfort#English) — from Old French *confort*, from the stem of Late Latin *confortō*.
- Reference: Wiktionary (Latin), [conforto](https://en.wiktionary.org/wiki/conforto#Latin) — *cōnfortō* = *con-* + *fortis* + *-ō*.

## comfortable

- Record: `{prefix:"con-", stem:"fort", suffix:"-able", literal:"with strong + giving", definition:"making you feel relaxed and free from pain"}`
- Review: Confirmed as *comfort* + *-able*; replaced "more than adequate". Here *-able* is active ("providing comfort"), so the shared `-able` gloss was widened to "able to be; giving" (Wiktionary [-able](https://en.wiktionary.org/wiki/-able#English): "giving, or inclined to").
- Reference: Wiktionary, [comfortable](https://en.wiktionary.org/wiki/comfortable#English) — from Old French *confortable*, from *conforter*; *comfort* + *-able*.

## effort

- Record: `{prefix:"ex-", stem:"fort", suffix:null, literal:"out of strong", definition:"hard work or energy used to do something"}`
- Review: Confirmed `ex-` + `fort` via Vulgar Latin *\*exfortiō*.
- Reference: Wiktionary, [effort](https://en.wiktionary.org/wiki/effort#English) — from Old French *esfort*, deverbal of *esforcier* "to force, exert", from Vulgar Latin *\*exfortiō*, from Latin *ex* + *fortis* "strong".

## conscience

- Record: `{prefix:"con-", stem:"sci", suffix:"-ence", literal:"with know + state of", definition:"the inner sense of what is right and wrong"}`
- Review: Confirmed `con-` + `sci` + `-ence`.
- Reference: Wiktionary, [conscience](https://en.wiktionary.org/wiki/conscience#English) — from Latin *conscientia* "knowledge within oneself", from *consciens*, present participle of *conscire* "to know, to be conscious".

## conscious

- Record: `{prefix:"con-", stem:"sci", suffix:"-ous", literal:"with know + having", definition:"awake and aware of what is happening"}`
- Review: Confirmed `con-` + `sci` + `-ous`. English *-ous* here adapts the Latin adjective ending *-us* (Wiktionary [-ous](https://en.wiktionary.org/wiki/-ous#English): "a means of adapting adjectives borrowed from Latin that originally ended simply in *-us*"), so the shared `-ous` gloss was widened to "full of; having" ("possession of").
- Reference: Wiktionary, [conscious](https://en.wiktionary.org/wiki/conscious#English) — from Latin *cōnscius* "conscious, conscious of guilt", itself from *con-* ….
- Reference: Wiktionary (Latin), [conscius](https://en.wiktionary.org/wiki/conscius#Latin) — *cōnscius* = *cōnsciō* + *-us*, or *con-* + *scius*.

## science

- Record: `{prefix:null, stem:"sci", suffix:"-ence", literal:"know + state of", definition:"the study of the natural world through observation and experiments"}`
- Review: Confirmed `sci` + `-ence`.
- Reference: Wiktionary, [science](https://en.wiktionary.org/wiki/science#English) — from Latin *scientia* "knowledge", from *sciēns*.
- Reference: Wiktionary (Latin), [scientia](https://en.wiktionary.org/wiki/scientia#Latin) — *scientia* = *sciēns* "knowing, aware" + *-ia*.

## contribution

- Record: `{prefix:"con-", stem:"trib", suffix:"-ion", literal:"with give + act of", definition:"something you give or do to help"}`
- Review: Confirmed `con-` + `trib` + `-ion`.
- Reference: Wiktionary, [contribution](https://en.wiktionary.org/wiki/contribution#English) — from Latin *contribūtiō*, from *contribuēre*; *contribute* + *-ion*.
- Reference: Wiktionary (Latin), [contribuo](https://en.wiktionary.org/wiki/contribuo#Latin) — *contribuō* = *con-* + *tribuō*.

## distribution

- Record: `{prefix:"dis-", stem:"trib", suffix:"-ion", literal:"apart give + act of", definition:"the act of giving or sharing things out"}`
- Review: Confirmed `dis-` + `trib` + `-ion`.
- Reference: Wiktionary, [distribution](https://en.wiktionary.org/wiki/distribution#English) — from Latin *distributio*, from *distribuere* "to distribute", from *dis-* "apart" + *tribuere* "to assign, allot".

## corporate

- Record: `{prefix:null, stem:"corp", suffix:"-ate", literal:"body + having", definition:"relating to a large company"}`
- Review: Confirmed `corp` + `-ate`.
- Reference: Wiktionary, [corporate](https://en.wiktionary.org/wiki/corporate#English) — from Middle English *corporat* "corporeal, physical, embodied; incorporated".
- Reference: Wiktionary, [corporation](https://en.wiktionary.org/wiki/corporation#English) — from Latin *corporatus*, past participle of *corporō* "to form into a body".

## corporation

- Record: `{prefix:null, stem:"corp", suffix:"-ion", literal:"body + act of", definition:"a large company or business"}`
- Review: Confirmed `corp` + `-ion`; replaced the slang "paunch" sense.
- Reference: Wiktionary, [corporation](https://en.wiktionary.org/wiki/corporation#English) — from Late Latin *corporatio* "assumption of a body", from *corporatus*, past participle of *corporō* "to form into a body".

## corrupt

- Record: `{prefix:"con-", stem:"rupt", suffix:null, literal:"together break", definition:"dishonest, especially by taking bribes"}`
- Review: Confirmed `con-` + `rupt`. Literal changed from "break with" to "break together", matching the source's gloss of *com-*.
- Reference: Wiktionary, [corrupt](https://en.wiktionary.org/wiki/corrupt#English) — from Latin *corruptus*, past participle of *corrumpō* "to destroy, ruin, injure, spoil, corrupt, bribe", from *com-* "together" + *rumpō* "to break in pieces".

## corruption

- Record: `{prefix:"con-", stem:"rupt", suffix:"-ion", literal:"together break + act of", definition:"dishonest or illegal behavior, especially by people in power"}`
- Review: Confirmed `con-` + `rupt` + `-ion`. Literal changed to "break together".
- Reference: Wiktionary, [corruption](https://en.wiktionary.org/wiki/corruption#English) — from French *corruption*, from Latin *corruptiō*; *corrupt* + *-ion*.
- Reference: Wiktionary (Latin), [corrumpo](https://en.wiktionary.org/wiki/corrumpo#Latin) — *corrumpō* = *con-* + *rumpō* "break".

## interrupt

- Record: `{prefix:"inter-", stem:"rupt", suffix:null, literal:"between break", definition:"to stop someone while they are speaking or doing something"}`
- Review: Confirmed `inter-` + `rupt`.
- Reference: Wiktionary, [interrupt](https://en.wiktionary.org/wiki/interrupt#English) — from Latin *interruptus*, past participle of *interrumpere* "to break apart/off, interrupt", from *inter* "between" + ….
- Reference: Wiktionary (Latin), [interrumpo](https://en.wiktionary.org/wiki/interrumpo#Latin) — *interrumpō* = *inter-* + *rumpō*.

## donate

- Record: `{prefix:null, stem:"don", suffix:"-ate", literal:"give + to make", definition:"to give something, especially to a charity"}`
- Review: Confirmed `don` + `-ate` (back-formation from *donation*).
- Reference: Wiktionary, [donate](https://en.wiktionary.org/wiki/donate#English) — back-formation from *donation* … ultimately from Latin *dōnāre* "to give".

## donation

- Record: `{prefix:null, stem:"don", suffix:"-ion", literal:"give + act of", definition:"something given to help a person or cause"}`
- Review: Confirmed `don` + `-ion`.
- Reference: Wiktionary, [donation](https://en.wiktionary.org/wiki/donation#English) — from Latin *dōnātiō* "a present", from *dōnō* "to give", from *dōnum* "a gift".

## donor

- Record: `{prefix:null, stem:"don", suffix:"-or", literal:"give + one who", definition:"a person who gives something, such as money or blood"}`
- Review: Confirmed `don` + `-or` via Old French *doneur*; the French entries show *donneur* = *donner* + *-eur* and *donner* < Old French *doner* < Latin *dōnāre*.
- Reference: Wiktionary, [donor](https://en.wiktionary.org/wiki/donor#English) — from Anglo-Norman *donour*, from Old French *doneur*.
- Reference: Wiktionary (French), [donner](https://en.wiktionary.org/wiki/donner#French) — from Middle French *donner*, from Old French *doner*, from Latin *dōnō*, *dōnāre*.

## flexible

- Record: `{prefix:null, stem:"flect", suffix:"-ible", literal:"bend + able to be", definition:"able to bend easily; also, able to change easily"}`
- Review: Confirmed `flect` + `-ible` (Latin *flexibilis*); replaced the circular "able to flex".
- Reference: Wiktionary, [flexible](https://en.wiktionary.org/wiki/flexible#English) — from Latin *flexibilis*, from *flectō* "to bend, curve".
- Reference: Wiktionary (Latin), [flexibilis](https://en.wiktionary.org/wiki/flexibilis#Latin) — *flexibilis* = *flectō* "to bend, curve" + *-bilis*.

## reflect

- Record: `{prefix:"re-", stem:"flect", suffix:null, literal:"back bend", definition:"to throw back light or sound; also, to think carefully"}`
- Review: Confirmed `re-` + `flect`.
- Reference: Wiktionary, [reflect](https://en.wiktionary.org/wiki/reflect#English) — from Old French *reflecter* "to bend back, turn back", from Latin *reflectō* "to reflect", from *re-* "again" + *flectō* "to bend, to curve".

## reflection

- Record: `{prefix:"re-", stem:"flect", suffix:"-ion", literal:"back bend + act of", definition:"an image seen in a mirror or water; also, careful thought"}`
- Review: Confirmed `re-` + `flect` + `-ion`; replaced "expression without words".
- Reference: Wiktionary, [reflection](https://en.wiktionary.org/wiki/reflection#English) — from Late Latin *reflexiō*, from the participle stem of *reflectō*.
- Reference: Wiktionary (Latin), [reflecto](https://en.wiktionary.org/wiki/reflecto#Latin) — *reflectō* = *re-* + *flectō*.

## insect

- Record: `{prefix:"in-", stem:"sect", suffix:null, literal:"into cut", definition:"a small animal with six legs and a body in three parts"}`
- Review: Confirmed `in-` + `sect` (Latin *īnsecō* "to cut into").
- Reference: Wiktionary, [insect](https://en.wiktionary.org/wiki/insect#English) — from Latin *īnsectum*, from *īnsectus* "cut into, cut up, with a notched or divided body", from perfect passive participle of *īnsecō* "to cut into, to cut up", from *in-* + *secō* "to cut".

## section

- Record: `{prefix:null, stem:"sect", suffix:"-ion", literal:"cut + act of", definition:"one of the parts that something is divided into"}`
- Review: Confirmed `sect` + `-ion`.
- Reference: Wiktionary, [section](https://en.wiktionary.org/wiki/section#English) — from Latin *sectiō* "cutting, cutting off", from *sectus*, past participle of *secāre* "to cut".

## sector

- Record: `{prefix:null, stem:"sect", suffix:"-or", literal:"cut + that which", definition:"a part or area of something, such as a business area"}`
- Review: Confirmed `sect` + `-or` (Latin *sector* "cutter").
- Reference: Wiktionary, [sector](https://en.wiktionary.org/wiki/sector#English) — borrowed from Latin *sector* "cutter".
- Reference: Wiktionary (Latin), [sector](https://en.wiktionary.org/wiki/sector#Latin) — *sector* = *secō* "cut, cut off" + *-tor*.

## local

- Record: `{prefix:null, stem:"loc", suffix:"-al", literal:"place + relating to", definition:"belonging to or near a particular place"}`
- Review: Confirmed `loc` + `-al`; replaced the anesthetic sense.
- Reference: Wiktionary, [local](https://en.wiktionary.org/wiki/local#English) — from Late Latin *locālis* "belonging to a place"; ultimately from Latin *locus* "a place".

## locate

- Record: `{prefix:null, stem:"loc", suffix:"-ate", literal:"place + to make", definition:"to find where something is"}`
- Review: Confirmed `loc` + `-ate`.
- Reference: Wiktionary, [locate](https://en.wiktionary.org/wiki/locate#English) — from Latin *locātus*, perfect passive participle of *locō* "to place", from *locus* "place".

## location

- Record: `{prefix:null, stem:"loc", suffix:"-ion", literal:"place + act of", definition:"a place or position"}`
- Review: Confirmed `loc` + `-ion`.
- Reference: Wiktionary, [location](https://en.wiktionary.org/wiki/location#English) — from Latin *locatio* "a placing", from *locare* "to place, put, set", from *locus* "a place".

## nation

- Record: `{prefix:null, stem:"nat", suffix:"-ion", literal:"born + state of", definition:"a country and the people who live in it"}`
- Review: Confirmed `nat` + `-ion`.
- Reference: Wiktionary, [nation](https://en.wiktionary.org/wiki/nation#English) — from Latin *nātiōnem*, accusative of *nātiō* "nation".
- Reference: Wiktionary (Latin), [natio](https://en.wiktionary.org/wiki/natio#Latin) — *nātiō*: root *\*ǵenh₁-*; sense "birth".

## native

- Record: `{prefix:null, stem:"nat", suffix:"-ive", literal:"born + relating to", definition:"belonging to a place by birth"}`
- Review: Confirmed `nat` + `-ive`. Latin *nātīvus* means "inborn", so the shared `-ive` gloss was widened to "tending to; relating to" (Wiktionary [-ive](https://en.wiktionary.org/wiki/-ive#English): "signifying relating or belonging to, of the nature of, tending to").
- Reference: Wiktionary, [native](https://en.wiktionary.org/wiki/native#English) — from Latin *nātīvus*, from *nātus* "birth".
- Reference: Wiktionary (Latin), [nativus](https://en.wiktionary.org/wiki/nativus#Latin) — *nātīvus* = *nātus* "born" + *-īvus*.

## nature

- Record: `{prefix:null, stem:"nat", suffix:"-ure", literal:"born + result of", definition:"the natural world of plants, animals, and landscapes"}`
- Review: Confirmed `nat` + `-ure`.
- Reference: Wiktionary, [nature](https://en.wiktionary.org/wiki/nature#English) — from Latin *nātūra* "birth, origin, natural constitution or quality".

## resolution

- Record: `{prefix:"re-", stem:"solv", suffix:"-ion", literal:"back loosen + act of", definition:"a firm decision to do something; also, the solving of a problem"}`
- Review: Confirmed `re-` + `solv` + `-ion`.
- Reference: Wiktionary, [resolution](https://en.wiktionary.org/wiki/resolution#English) — from Latin *resolūtiō* "a loosening, solution", from *resolvō* "to loosen".
- Reference: Wiktionary (Latin), [resolvo](https://en.wiktionary.org/wiki/resolvo#Latin) — *resolvō* = *re-* "back" + *solvō* "to loosen, unbind".

## resolve

- Record: `{prefix:"re-", stem:"solv", suffix:null, literal:"back loosen", definition:"to find an answer to a problem; also, to decide firmly"}`
- Review: Confirmed `re-` + `solv`.
- Reference: Wiktionary, [resolve](https://en.wiktionary.org/wiki/resolve#English) — from Latin *resolvō* "loosen, thaw, melt, resolve", equivalent to *re-* + *solve*.

## solution

- Record: `{prefix:null, stem:"solv", suffix:"-ion", literal:"loosen + act of", definition:"an answer to a problem"}`
- Review: Confirmed `solv` + `-ion`.
- Reference: Wiktionary, [solution](https://en.wiktionary.org/wiki/solution#English) — from Latin *solūtiōnem*, accusative singular of *solūtiō*, from the verb *solvō*.
- Reference: Wiktionary (Latin), [solutio](https://en.wiktionary.org/wiki/solutio#Latin) — *solūtiō* = *solvō* "loosen; solve" + *-tiō*.

## appoint

- Record: `{prefix:"ad-", stem:"punct", suffix:null, literal:"to point", definition:"to choose someone for a job; also, to set a time for something"}`
- Review: Confirmed `ad-` + `punct` via Late Latin *appunctō* (*ad* + *punctum* "a point").
- Reference: Wiktionary, [appoint](https://en.wiktionary.org/wiki/appoint#English) — from Old French *apointier*, from Late Latin *appunctō* "to bring back to the point, restore …"; Latin *ad* + *punctum* "a point".

## appointment

- Record: `{prefix:"ad-", stem:"punct", suffix:"-ment", literal:"to point + result of", definition:"an arranged meeting at a particular time"}`
- Review: Confirmed as *appoint* + *-ment*.
- Reference: Wiktionary, [appointment](https://en.wiktionary.org/wiki/appointment#English) — from Old French *appointement*; *appoint* + *-ment*.

## confidence

- Record: `{prefix:"con-", stem:"fid", suffix:"-ence", literal:"with trust + state of", definition:"a feeling of being sure about yourself or something"}`
- Review: Confirmed `con-` + `fid` + `-ence`.
- Reference: Wiktionary, [confidence](https://en.wiktionary.org/wiki/confidence#English) — from Latin *cōnfīdentia*, from *cōnfīdō* "believe, confide in" from *con-* "with" + *fīdō* "trust".

## confident

- Record: `{prefix:"con-", stem:"fid", suffix:"-ent", literal:"with trust + being", definition:"feeling sure about yourself or about something"}`
- Review: Confirmed `con-` + `fid` + `-ent`.
- Reference: Wiktionary, [confident](https://en.wiktionary.org/wiki/confident#English) — from Latin *confidens* "confident, i.e. self-confident", present participle of *confidere* "to trust fully, confide".
- Reference: Wiktionary (Latin), [confido](https://en.wiktionary.org/wiki/confido#Latin) — *cōnfīdō* = *con-* "with, together" + *fīdō* "trust; rely upon".

## contact

- Record: `{prefix:"con-", stem:"tact", suffix:null, literal:"with touch", definition:"the act of touching or communicating with someone"}`
- Review: Confirmed `con-` + `tact`; replaced "close interaction".
- Reference: Wiktionary, [contact](https://en.wiktionary.org/wiki/contact#English) — from Latin *contactus*, from *contingō* "to touch on all sides", from *tangō* "to touch".
- Reference: Wiktionary (Latin), [contingo](https://en.wiktionary.org/wiki/contingo#Latin) — *contingō* = *con-* "together" + *tangō* "touch".

## intact

- Record: `{prefix:"in-", stem:"tact", suffix:null, literal:"not touched", definition:"whole and not damaged"}`
- Review: Confirmed `in-` (not) + `tact`. Literal changed from "touch into" to "not touched": Latin *intactus* means "untouched".
- Reference: Wiktionary, [intact](https://en.wiktionary.org/wiki/intact#English) — from Middle French *intact*, from Latin *intactus*.
- Reference: Wiktionary (Latin), [intactus](https://en.wiktionary.org/wiki/intactus#Latin) — *intactus* = *in-* "not" + *tāctus* (past participle of *tangō* "to touch"), literally "untouched".

## contemporary

- Record: `{prefix:"con-", stem:"tempor", suffix:"-ary", literal:"with time + relating to", definition:"belonging to the present time; also, living at the same time as someone"}`
- Review: Confirmed `con-` + `tempor` + `-ary`.
- Reference: Wiktionary, [contemporary](https://en.wiktionary.org/wiki/contemporary#English) — from Medieval Latin *contemporārius*, from *con-* "with, together" + *temporārius*, an adjective derived from *tempus* "time".

## temporary

- Record: `{prefix:null, stem:"tempor", suffix:"-ary", literal:"time + relating to", definition:"lasting only for a short time"}`
- Review: Confirmed `tempor` + `-ary`; definition simplified.
- Reference: Wiktionary, [temporary](https://en.wiktionary.org/wiki/temporary#English) — from Latin *temporarius*, from *tempus* "time".
- Reference: Wiktionary (Latin), [temporarius](https://en.wiktionary.org/wiki/temporarius#Latin) — *tempus* "time, period" + *-ārius* "-ary".

## determination

- Record: `{prefix:"de-", stem:"term", suffix:"-ion", literal:"completely limit + state of", definition:"the quality of not giving up when something is difficult"}`
- Review: Confirmed `de-` + `term` + `-ion` (*determine* + *-ation*). Literal changed from "end down" to "set limits", matching *determino* "to bound, limit".
- Reference: Wiktionary, [determination](https://en.wiktionary.org/wiki/determination#English) — from Latin *dēterminātiō*; *determine* + *-ation*.
- Reference: Wiktionary, [determine](https://en.wiktionary.org/wiki/determine#English) — from Latin *determino* "to bound, limit, prescribe, fix, determine", from *de* + *termino* "to limit", from *terminus*.

## terminal

- Record: `{prefix:null, stem:"term", suffix:"-al", literal:"end + relating to", definition:"a building where journeys by plane, bus, or train begin and end"}`
- Review: Confirmed `term` + `-al`; chose the common travel sense.
- Reference: Wiktionary, [terminal](https://en.wiktionary.org/wiki/terminal#English) — from Late Latin *terminalis* "pertaining to a boundary or to the end, terminal, final", from *terminus* "a bound, boundary, limit, end".

## disturb

- Record: `{prefix:"dis-", stem:"turb", suffix:null, literal:"completely stir", definition:"to interrupt or bother someone"}`
- Review: Confirmed `dis-` + `turb`. Here *dis-* is intensive (Latin *disturbare* is "intensifying for *turbare*"), so the literal changed from "stir apart" to "stir completely" and the shared `dis-` gloss was widened to "apart, away, not, completely" (Wiktionary [dis-](https://en.wiktionary.org/wiki/dis-#English): "used as an intensifier").
- Reference: Wiktionary, [disturb](https://en.wiktionary.org/wiki/disturb#English) — from Latin *disturbare*, intensifying for *turbare* "to throw into disorder".
- Reference: Wiktionary (Latin), [disturbo](https://en.wiktionary.org/wiki/disturbo#Latin) — *disturbō* = *dis-* + *turbō*.

## disturbance

- Record: `{prefix:"dis-", stem:"turb", suffix:"-ance", literal:"completely stir + state of", definition:"something that interrupts or upsets a calm situation"}`
- Review: Confirmed as *disturb* + *-ance*; see *disturb*.
- Reference: Wiktionary, [disturbance](https://en.wiktionary.org/wiki/disturbance#English) — from Old French *destorbance*, from *destourber* "disturb", from Latin *disturbō*; *disturb* + *-ance*.

## elaborate

- Record: `{prefix:"ex-", stem:"labor", suffix:"-ate", literal:"out of work + to make", definition:"full of detail; also, to add more detail"}`
- Review: Confirmed `ex-` + `labor` + `-ate` (Latin *ē-* "out, forth, fully").
- Reference: Wiktionary, [elaborate](https://en.wiktionary.org/wiki/elaborate#English) — from Late Latin *ēlabōrātus* "worked out", past participle of *ēlabōrō* "to work out", from *ē-* "out, forth, fully" + *labor* "work, toil, exertion".
- Reference: Wiktionary (Latin), [elaboro](https://en.wiktionary.org/wiki/elaboro#Latin) — *ēlabōrō* = *ex-* "out of" + *labōrō* "to work".

## laboratory

- Record: `{prefix:null, stem:"labor", suffix:"-ory", literal:"work + place for", definition:"a room or building for doing science experiments"}`
- Review: Confirmed `labor` + `-ory` (Medieval Latin *labōrātōrium*).
- Reference: Wiktionary, [laboratory](https://en.wiktionary.org/wiki/laboratory#English) — from Medieval Latin *labōrātōrium*.
- Reference: Wiktionary (Latin), [laboratorium](https://en.wiktionary.org/wiki/laboratorium#Latin) — from the neuter of Medieval Latin *labōrātōrius*, from Late Latin *labōrātor*, from *labōrō*.

## emerge

- Record: `{prefix:"ex-", stem:"merg", suffix:null, literal:"out of plunge", definition:"to come out or appear"}`
- Review: Confirmed `ex-` + `merg` (Latin *ē-*, a variant of *ex-*).
- Reference: Wiktionary, [emerge](https://en.wiktionary.org/wiki/emerge#English) — from Latin *ēmergō* "to rise up or out", from *ē-* (a variant of *ex-* "out, forth") + *mergō* "to dip, to sink".

## equal

- Record: `{prefix:null, stem:"equ", suffix:"-al", literal:"equal + relating to", definition:"the same in amount, size, or value"}`
- Review: Confirmed `equ` + `-al` (Latin *aequālis* = *aequus* + *-ālis*); replaced the verb gloss.
- Reference: Wiktionary, [equal](https://en.wiktionary.org/wiki/equal#English) — from Latin *aequālis*.
- Reference: Wiktionary (Latin), [aequalis](https://en.wiktionary.org/wiki/aequalis#Latin) — *aequālis* = *aequus* "equal, even" + *-ālis*.

## equation

- Record: `{prefix:null, stem:"equ", suffix:"-ion", literal:"equal + act of", definition:"a math statement that two amounts are equal"}`
- Review: Confirmed `equ` + `-ion` (Latin *aequātiō* "an equalizing").
- Reference: Wiktionary, [equation](https://en.wiktionary.org/wiki/equation#English) — from Latin *aequātiō* "an equalizing"; *equate* + *-ion*.

## evaluation

- Record: `{prefix:"ex-", stem:"val", suffix:"-ion", literal:"out value + act of", definition:"a judgment about how good or useful something is"}`
- Review: Confirmed `ex-` + `val` + `-ion` with a caveat: it comes through French *évaluation* (*évaluer* + *-ation*), and French *é-* comes from Latin *ex-*. Literal changed from "strong out of" to "value out".
- Reference: Wiktionary, [evaluation](https://en.wiktionary.org/wiki/evaluation#English) — from French *évaluation*; *evaluate* + *-ion*.
- Reference: Wiktionary (French), [évaluer](https://en.wiktionary.org/wiki/%C3%A9valuer#French) — from *é-* + Old French *value* + *-er*; French *é-* from Old French *es-*, from Latin *ex-*.
- Reference: Wiktionary (Latin), [valeo](https://en.wiktionary.org/wiki/valeo#Latin) — *valeō* "be strong, be worth" (via *value*).

## valuable

- Record: `{prefix:null, stem:"val", suffix:"-able", literal:"worth + able to be", definition:"worth a lot of money, or very useful"}`
- Review: Confirmed as *value* + *-able*; *value* comes from Latin *valeō* "be strong, be worth". Literal changed from "strong" to "worth".
- Reference: Wiktionary, [valuable](https://en.wiktionary.org/wiki/valuable#English) — *value* + *-able*.
- Reference: Wiktionary, [value](https://en.wiktionary.org/wiki/value#English) — from Old French *value*, feminine past participle of *valoir*, from Latin *valeō*, *valēre* "be strong, be worth".

## expedition

- Record: `{prefix:"ex-", stem:"ped", suffix:"-ion", literal:"out of foot + act of", definition:"a long journey made for a special purpose, such as exploring"}`
- Review: Confirmed `ex-` + `ped` + `-ion` (Latin *expediō* = *ex-* + *pēs* "foot").
- Reference: Wiktionary, [expedition](https://en.wiktionary.org/wiki/expedition#English) — from Middle French *expédition*, and its source, Latin *expeditio*.
- Reference: Wiktionary (Latin), [expedio](https://en.wiktionary.org/wiki/expedio#Latin) — *expediō* = *ex-* "out of" + *pēs* "feet" + *-iō*.

## pedal

- Record: `{prefix:null, stem:"ped", suffix:"-al", literal:"foot + relating to", definition:"a part you push with your foot to make something work"}`
- Review: Confirmed `ped` + `-al` (Latin *pedālis*); replaced the verb gloss.
- Reference: Wiktionary, [pedal](https://en.wiktionary.org/wiki/pedal#English) — from French *pédale*, from Italian *pedale*, from Latin *pedālis*.
- Reference: Wiktionary (Latin), [pedalis](https://en.wiktionary.org/wiki/pedalis#Latin) — *pedālis* = *pēs* + *-ālis*.

## extortion

- Record: `{prefix:"ex-", stem:"tort", suffix:"-ion", literal:"out of twist + act of", definition:"getting money from someone by threats or force"}`
- Review: Confirmed `ex-` + `tort` + `-ion`.
- Reference: Wiktionary, [extortion](https://en.wiktionary.org/wiki/extortion#English) — from Late Latin *extortiō*, from *extorqueō*; *extort* + *-ion*.
- Reference: Wiktionary (Latin), [extorqueo](https://en.wiktionary.org/wiki/extorqueo#Latin) — *extorqueō* = *ex-* + *torqueō* "twist, wrench".

## fracture

- Record: `{prefix:null, stem:"fract", suffix:"-ure", literal:"break + result of", definition:"a crack or break, especially in a bone"}`
- Review: Confirmed `fract` + `-ure`.
- Reference: Wiktionary, [fracture](https://en.wiktionary.org/wiki/fracture#English) — from Latin *frāctūra* "a breach, fracture, cleft", from *frangere* "to break".

## fragile

- Record: `{prefix:null, stem:"fract", suffix:"-ile", literal:"break + capable of", definition:"easily broken or damaged"}`
- Review: Confirmed `fract` + `-ile` (Latin *fragilis* = *frangō* + *-ilis*).
- Reference: Wiktionary, [fragile](https://en.wiktionary.org/wiki/fragile#English) — from Latin *fragilis*, formed on *frag-*, the root of *frangere* "to break".
- Reference: Wiktionary (Latin), [fragilis](https://en.wiktionary.org/wiki/fragilis#Latin) — *fragilis* = *frangō* "break, shatter" + *-ilis* "-ile".

## fugitive

- Record: `{prefix:null, stem:"fug", suffix:"-ive", literal:"flee + tending to", definition:"a person who is running away, especially from the police"}`
- Review: Confirmed `fug` + `-ive` (Latin *fugitīvus*, from *fugitō*, frequentative of *fugiō* "flee"); replaced "lasting a brief time".
- Reference: Wiktionary, [fugitive](https://en.wiktionary.org/wiki/fugitive#English) — from Latin *fugitīvus*, from *fugitō*.
- Reference: Wiktionary (Latin), [fugito](https://en.wiktionary.org/wiki/fugito#Latin) — *fugitō*: frequentative of *fugiō*; *fugiō* + *-tō*.

## refuge

- Record: `{prefix:"re-", stem:"fug", suffix:null, literal:"back flee", definition:"a safe place to go when in danger"}`
- Review: Confirmed `re-` + `fug`.
- Reference: Wiktionary, [refuge](https://en.wiktionary.org/wiki/refuge#English) — from Latin *refugium*, from *re-* + *fugiō* "flee".

## immortal

- Record: `{prefix:"in-", stem:"mort", suffix:"-al", literal:"not death + relating to", definition:"living forever; never dying"}`
- Review: Confirmed `in-` (not, here *im-*) + `mort` + `-al`. Literal changed from "not death" to "not mortal".
- Reference: Wiktionary, [immortal](https://en.wiktionary.org/wiki/immortal#English) — from Latin *immortālis*, from prefix *im-* "not" (from *in-*) + *mortālis* "mortal" (from *mors* "death" + *-alis*).

## mortal

- Record: `{prefix:null, stem:"mort", suffix:"-al", literal:"death + relating to", definition:"certain to die someday; also, a human being"}`
- Review: Confirmed `mort` + `-al`.
- Reference: Wiktionary, [mortal](https://en.wiktionary.org/wiki/mortal#English) — from Old French *mortal*, and their source Latin *mortālis*.
- Reference: Wiktionary (Latin), [immortalis](https://en.wiktionary.org/wiki/immortalis#Latin) — *immortālis* = *in-* "not" + *mortālis*.

## impulse

- Record: `{prefix:"in-", stem:"pel", suffix:null, literal:"into drive", definition:"a sudden wish to do something"}`
- Review: Confirmed `in-` + `pel` (Latin *impulsus*, from *impellō* = *in-* + *pellō* "push, drive").
- Reference: Wiktionary, [impulse](https://en.wiktionary.org/wiki/impulse#English) — from Middle French *impulser*, from Latin *impulsus*.
- Reference: Wiktionary (Latin), [impello](https://en.wiktionary.org/wiki/impello#Latin) — *impellō* = *in-* + *pellō* "push, drive".

## impulsive

- Record: `{prefix:"in-", stem:"pel", suffix:"-ive", literal:"into drive + tending to", definition:"acting suddenly without thinking first"}`
- Review: Confirmed `in-` + `pel` + `-ive`. Literal changed from "not drive" to "drive into": *in-* here means "in", not "not".
- Reference: Wiktionary, [impulsive](https://en.wiktionary.org/wiki/impulsive#English) — from Middle French *impulsif*, from Latin *impulsivus*.
- Reference: Wiktionary (Latin), [impello](https://en.wiktionary.org/wiki/impello#Latin) — *impellō* = *in-* "in" + *pellō* "push, drive".

## innocence

- Record: `{prefix:"in-", stem:"noc", suffix:"-ence", literal:"not harm + state of", definition:"the state of not being guilty of a crime or wrong"}`
- Review: Confirmed `in-` (not) + `noc` + `-ence`. Literal changed from "harm into" to "not harm".
- Reference: Wiktionary, [innocence](https://en.wiktionary.org/wiki/innocence#English) — from Old French *innocence*, from Latin *innocentia*.

## innocent

- Record: `{prefix:"in-", stem:"noc", suffix:"-ent", literal:"not harm + being", definition:"not guilty of a crime or wrong"}`
- Review: Confirmed `in-` (not) + `noc` + `-ent`. Literal changed from "harm into" to "not harm".
- Reference: Wiktionary, [innocent](https://en.wiktionary.org/wiki/innocent#English) — from Latin *innocēns* "harmless, inoffensive", from *in-* "not" + *nocēns*, present participle of *noceō* "to hurt".

## inspiration

- Record: `{prefix:"in-", stem:"spir", suffix:"-ion", literal:"into breathe + act of", definition:"something that gives you new ideas or makes you want to create"}`
- Review: Confirmed `in-` + `spir` + `-ion` (*inspire* + *-ation*).
- Reference: Wiktionary, [inspiration](https://en.wiktionary.org/wiki/inspiration#English) — from Late Latin *īnspīrātiōnem*, from *īnspīrātus* (past participle of *inspīrō*); *inspire* + *-ation*.

## inspire

- Record: `{prefix:"in-", stem:"spir", suffix:null, literal:"into breathe", definition:"to fill someone with the wish to do something good or creative"}`
- Review: Confirmed `in-` + `spir`; replaced "heighten or intensify".
- Reference: Wiktionary, [inspire](https://en.wiktionary.org/wiki/inspire#English) — from Old French *inspirer*, from Latin *īnspīrō*, *īnspīrāre* "inspire", itself a loan-translation of Biblical Greek *πνέω* "breathe", from *in* + *spīrō* "breathe".

## liberal

- Record: `{prefix:null, stem:"liber", suffix:"-al", literal:"free + relating to", definition:"open to new ideas; also, generous"}`
- Review: Confirmed `liber` + `-al` (Latin *līberālis*).
- Reference: Wiktionary, [liberal](https://en.wiktionary.org/wiki/liberal#English) — from Old French *liberal*, from Latin *līberālis* "befitting a freeman", from *līber* "free".

## liberation

- Record: `{prefix:null, stem:"liber", suffix:"-ion", literal:"free + act of", definition:"the act of setting someone or something free"}`
- Review: Confirmed `liber` + `-ion`.
- Reference: Wiktionary, [liberation](https://en.wiktionary.org/wiki/liberation#English) — from Middle French *libération*, and from Latin *liberatio* "a freeing", from *liberare*, past participle *liberatus* "set free".

## primary

- Record: `{prefix:null, stem:"prim", suffix:"-ary", literal:"first + relating to", definition:"first or most important"}`
- Review: Confirmed `prim` + `-ary`; replaced the election sense.
- Reference: Wiktionary, [primary](https://en.wiktionary.org/wiki/primary#English) — from Latin *prīmārius* "of the first (rank); chief, principal", from *prīmus* + *-ārius* (whence *-ary*).

## primitive

- Record: `{prefix:null, stem:"prim", suffix:"-ive", literal:"first + relating to", definition:"belonging to an early stage of development; very simple"}`
- Review: Confirmed `prim` + `-ive`; replaced the person-noun sense.
- Reference: Wiktionary, [primitive](https://en.wiktionary.org/wiki/primitive#English) — from Old French *primitif*, from Latin *prīmitīvus* "first or earliest of its kind", from *prīmus* "first".

## record

- Record: `{prefix:"re-", stem:"cord", suffix:null, literal:"back heart", definition:"to write down or save something so it can be used later; also, a written account"}`
- Review: Confirmed `re-` + `cord` via Old French *recorder* "to register, to recall", from Latin *recordor* (*re-* + *cor* "heart; mind").
- Reference: Wiktionary, [recorder](https://en.wiktionary.org/wiki/recorder#English) — from Old French *recordour*, … from Medieval Latin *recordātor*, from Latin *recordor* "call to mind, remember".
- Reference: Wiktionary (Latin), [recordor](https://en.wiktionary.org/wiki/recordor#Latin) — *recordor* = *re-* "back, again" + *cor* "heart; mind" (stem *cord-*) + *-ō*.

## recorder

- Record: `{prefix:"re-", stem:"cord", suffix:"-er", literal:"back heart + that which", definition:"a machine that records sound or pictures; also, a simple flute-like instrument"}`
- Review: Confirmed `re-` + `cord` + `-er`. The shared `-er` gloss was widened to "one who; that which; more" because this word names a thing (Wiktionary [-er](https://en.wiktionary.org/wiki/-er#English): "a person or thing that does an action").
- Reference: Wiktionary, [recorder](https://en.wiktionary.org/wiki/recorder#English) — from Old French *recordour*, … from Medieval Latin *recordātor*, from Latin *recordor* "call to mind, remember".
- Reference: Wiktionary (Latin), [recordor](https://en.wiktionary.org/wiki/recordor#Latin) — *recordor* = *re-* "back, again" + *cor* "heart; mind".

## revive

- Record: `{prefix:"re-", stem:"vit", suffix:null, literal:"again live", definition:"to bring back to life, strength, or use"}`
- Review: Confirmed `re-` + `vit` with a caveat: Latin *revīvō* is *re-* + *vīvō* "live", and *vīta* "life" itself comes from *vīvō*.
- Reference: Wiktionary, [revive](https://en.wiktionary.org/wiki/revive#English) — from Late Middle English *reviven* "to recover from illness; … to return to life".
- Reference: Wiktionary, [vital](https://en.wiktionary.org/wiki/vital#English) — from Latin *vītālis* "of life, life-giving", from *vīta* "life", from *vīvō* "to live".
- Reference: Wiktionary (Latin), [revivo](https://en.wiktionary.org/wiki/revivo#Latin) — *revīvō* = *re-* + *vīvō*: "to live again".

## vital

- Record: `{prefix:null, stem:"vit", suffix:"-al", literal:"life + relating to", definition:"extremely important; also, needed to stay alive"}`
- Review: Confirmed `vit` + `-al`; replaced "full of spirit".
- Reference: Wiktionary, [vital](https://en.wiktionary.org/wiki/vital#English) — from Latin *vītālis* "of life, life-giving", from *vīta* "life", from *vīvō* "to live".

## congregation

- Record: `{prefix:"con-", stem:"greg", suffix:"-ion", literal:"with flock + act of", definition:"a group of people gathered together, especially for worship"}`
- Review: Confirmed `con-` + `greg` + `-ion`.
- Reference: Wiktionary, [congregation](https://en.wiktionary.org/wiki/congregation#English) — from Latin *congregātiō*, itself from *congregō* "to herd into a flock".
- Reference: Wiktionary (Latin), [congrego](https://en.wiktionary.org/wiki/congrego#Latin) — *congregō* = *con-* "with" + *gregō* "herd, assemble".

## doctor

- Record: `{prefix:null, stem:"doc", suffix:"-or", literal:"teach + one who", definition:"a person trained to treat sick or injured people"}`
- Review: Confirmed `doc` + `-or` (Latin *doctor* "teacher", from *doceō* "to teach").
- Reference: Wiktionary, [doctor](https://en.wiktionary.org/wiki/doctor#English) — from Latin *doctor* "teacher", from *doceō* "to teach".

## duration

- Record: `{prefix:null, stem:"dur", suffix:"-ion", literal:"lasting + state of", definition:"how long something lasts"}`
- Review: Confirmed `dur` + `-ion` (Medieval Latin *dūrātiō*, from *dūrō* "to last", from *dūrus* "hard"). Literal changed from "hard" to "lasting".
- Reference: Wiktionary, [duration](https://en.wiktionary.org/wiki/duration#English) — from late Old French *duracion*, from Medieval Latin *dūrātiō*.
- Reference: Wiktionary (Latin), [duro](https://en.wiktionary.org/wiki/duro#Latin) — *dūrō* = *dūrus* "hard" + *-ō*: "to harden; to last or endure".

## gravity

- Record: `{prefix:null, stem:"grav", suffix:"-ity", literal:"heavy + quality of", definition:"the force that pulls things toward the Earth; also, seriousness"}`
- Review: Confirmed `grav` + `-ity` (Latin *gravitās* "heaviness, weight"); added the physics sense.
- Reference: Wiktionary, [gravity](https://en.wiktionary.org/wiki/gravity#English) — from French *gravité* "seriousness, solemnity; … (physics) gravity", or from its etymon Latin *gravitās* "heaviness, weight".

## illusion

- Record: `{prefix:"in-", stem:"lud", suffix:"-ion", literal:"on play + act of", definition:"something that seems real but is not"}`
- Review: Confirmed `in-` + `lud` + `-ion` (Latin *illūdere*, *in-* "at, upon" + *lūdere* "to play, mock, trick"). Literal changed from "play into" to "play at"; the shared `in-` gloss was widened to "into, on, not" (see the Latin prefix entry: "against; into; on, upon").
- Reference: Wiktionary, [illusion](https://en.wiktionary.org/wiki/illusion#English) — from Latin *illūsiō*, from *illūdere*, from *in-* "at, upon" + *lūdere* "to play, mock, trick".
- Reference: Wiktionary (Latin), [in-](https://en.wiktionary.org/wiki/in-#Latin) — prepositional prefix: "in, within"; "against; into; on, upon; to, towards".

## immediate

- Record: `{prefix:"in-", stem:"med", suffix:"-ate", literal:"not in between + having", definition:"happening right away"}`
- Review: Confirmed `in-` (not) + `med` + `-ate` (Late Latin *immediātus* "without in-between"). Literal changed from "middle into" to "not in between".
- Reference: Wiktionary, [immediate](https://en.wiktionary.org/wiki/immediate#English) — from Late Latin *immediātus* "without in-between", from *in* + *mediātus*.

## immigration

- Record: `{prefix:"in-", stem:"migr", suffix:"-ion", literal:"into move + act of", definition:"the act of coming to live in a new country"}`
- Review: Confirmed `in-` + `migr` + `-ion` (*immigrate* + *-ion*).
- Reference: Wiktionary, [immigration](https://en.wiktionary.org/wiki/immigration#English) — *immigrate* + *-ion*.
- Reference: Wiktionary, [immigrate](https://en.wiktionary.org/wiki/immigrate#English) — from Latin *immigratus*, past participle of *immigro* "remove, move into".
- Reference: Wiktionary (Latin), [immigro](https://en.wiktionary.org/wiki/immigro#Latin) — *immigrō* = *in-* "in, at, on" + *migrō* "depart, migrate".

## incredible

- Record: `{prefix:"in-", stem:"cred", suffix:"-ible", literal:"not believe + able to be", definition:"so amazing it is hard to believe"}`
- Review: Confirmed `in-` (not) + `cred` + `-ible`. Literal changed from "believe into" to "not believable".
- Reference: Wiktionary, [incredible](https://en.wiktionary.org/wiki/incredible#English) — from Latin *incrēdibilis* "that cannot be believed", from *in-* "not" + *crēdibilis* "worthy of belief", from *crēdō* "believe".

## influence

- Record: `{prefix:"in-", stem:"flu", suffix:"-ence", literal:"into flow + state of", definition:"the power to affect what someone does or thinks"}`
- Review: Confirmed `in-` + `flu` + `-ence`. Literal changed from "not flow" to "flow into": *in-* here means "in", not "not".
- Reference: Wiktionary, [influence](https://en.wiktionary.org/wiki/influence#English) — from Middle English *influence*, from Old French *influence*.
- Reference: Wiktionary (French), [influence](https://en.wiktionary.org/wiki/influence#French) — borrowed from Medieval Latin *īnfluentia*, from Latin *īnfluēns* "flowing in", present active participle of *īnfluō* "flow into", from *in-* + *fluō* "flow".

## intruder

- Record: `{prefix:"in-", stem:"trud", suffix:"-er", literal:"into push + one who", definition:"a person who goes somewhere without permission"}`
- Review: Confirmed `in-` + `trud` + `-er` (*intrude* + *-er*). Literal changed from "not push" to "push into".
- Reference: Wiktionary, [intruder](https://en.wiktionary.org/wiki/intruder#English) — *intrude* + *-er* (agent noun).
- Reference: Wiktionary, [intrude](https://en.wiktionary.org/wiki/intrude#English) — from Latin *intrudere*, from *in-* + *trudere* "to thrust".

## junction

- Record: `{prefix:null, stem:"junct", suffix:"-ion", literal:"join + act of", definition:"a place where roads or lines meet"}`
- Review: Confirmed `junct` + `-ion`.
- Reference: Wiktionary, [junction](https://en.wiktionary.org/wiki/junction#English) — from Latin *iūnctiō* "union, joining, uniting", from *iungō* "join, attach together".

## memorable

- Record: `{prefix:null, stem:"memor", suffix:"-able", literal:"remember + able to be", definition:"worth remembering; easy to remember"}`
- Review: Confirmed `memor` + `-able`.
- Reference: Wiktionary, [memorable](https://en.wiktionary.org/wiki/memorable#English) — from Latin *memorābilis*, from *memorō* "to bring to remembrance", from *memor* "mindful, remembering".

## mutant

- Record: `{prefix:null, stem:"mut", suffix:"-ant", literal:"change + being", definition:"a living thing that is different because of a change in its genes"}`
- Review: Confirmed `mut` + `-ant` (Latin *mūtāns*, from *mūtō* "change").
- Reference: Wiktionary, [mutant](https://en.wiktionary.org/wiki/mutant#English) — from Latin *mūtāns*, present participle of *mūtō*.

## naval

- Record: `{prefix:null, stem:"nav", suffix:"-al", literal:"ship + relating to", definition:"relating to a navy or warships"}`
- Review: Confirmed `nav` + `-al`.
- Reference: Wiktionary, [naval](https://en.wiktionary.org/wiki/naval#English) — from Middle French *naval*, from Latin *nāvālis*; *navy* + *-al*.

## numerous

- Record: `{prefix:null, stem:"numer", suffix:"-ous", literal:"number + full of", definition:"many"}`
- Review: Confirmed `numer` + `-ous` (Latin *numerōsus*).
- Reference: Wiktionary, [numerous](https://en.wiktionary.org/wiki/numerous#English) — from Latin *numerōsus* "numerous, abundant", from *numerus* "number".

## private

- Record: `{prefix:null, stem:"priv", suffix:"-ate", literal:"separate + having", definition:"belonging to or meant for one person or group, not everyone"}`
- Review: Confirmed `priv` + `-ate` (Latin *prīvātus*, past participle of *prīvō*, from *prīvus* "single; private").
- Reference: Wiktionary, [private](https://en.wiktionary.org/wiki/private#English) — from Latin *prīvātus* "bereaved, deprived, set apart from".
- Reference: Wiktionary (Latin), [privo](https://en.wiktionary.org/wiki/privo#Latin) — *prīvō* = *prīvus* "single; private" + *-ō*.

## recognition

- Record: `{prefix:"re-", stem:"cogn", suffix:"-ion", literal:"again know + act of", definition:"the act of knowing someone or something you have seen before; also, praise for something done"}`
- Review: Confirmed `re-` + `cogn` + `-ion`. Literal changed from "know back" to "know again", matching *recognōscō* "to know again".
- Reference: Wiktionary, [recognition](https://en.wiktionary.org/wiki/recognition#English) — from Latin *recognitiōnem*, from *recognitus*, past participle of *recognōscō*.
- Reference: Wiktionary (Latin), [recognosco](https://en.wiktionary.org/wiki/recognosco#Latin) — *recognōscō* = *re-* "back; again" + *cognōscō* "know, recognize": "to know again".

## sonic

- Record: `{prefix:null, stem:"son", suffix:"-ic", literal:"sound + relating to", definition:"relating to sound"}`
- Review: Confirmed `son` + `-ic` (Latin *sonus* "sound" + *-ic*).
- Reference: Wiktionary, [sonic](https://en.wiktionary.org/wiki/sonic#English) — Latin *sonus* + *-ic*.

## urban

- Record: `{prefix:null, stem:"urb", suffix:"-an", literal:"city + relating to", definition:"relating to a city"}`
- Review: Confirmed `urb` + `-an` (Latin *urbānus*).
- Reference: Wiktionary, [urban](https://en.wiktionary.org/wiki/urban#English) — from Middle French *urbain* "belonging to a city, urban", or from its etymon Latin *urbānus*; Latin *urbānus* + *-an*.

## verify

- Record: `{prefix:null, stem:"ver", suffix:"-fy", literal:"true + to make", definition:"to check that something is true or correct"}`
- Review: Confirmed `ver` + `-fy` (Medieval Latin *vērificāre* "make true").
- Reference: Wiktionary, [verify](https://en.wiktionary.org/wiki/verify#English) — from Old French *verifier*, from Medieval Latin *vērificāre* "make true", from Latin *vērus* "true" + *faciō* "do, make".

## percent

- Record: `{prefix:"per-", stem:"cent", suffix:null, literal:"by hundred", definition:"out of every hundred; for example, 50 percent means 50 out of 100"}`
- Review: Restored from quarantine at the owner's request once the shared `per-` tile included the sourced "by" sense. Confirmed `per-` + `cent`: New Latin *per centum* "by the hundred", where *per* means "by" (Wiktionary `per-` Etymology 2) and *centum* means "a hundred". Literal "by hundred". Replaced the awkward source gloss with a learner definition.
- Reference: Wiktionary, [percent](https://en.wiktionary.org/wiki/percent#English) — from New Latin *per centum* "by the hundred"; sense "for every hundred".
- Reference: Wiktionary, [per-](https://en.wiktionary.org/wiki/per-#English) — (Etymology 2) denoting the sense "by" or "per", as in *perchance* or *perhaps*.
- Reference: Wiktionary (Latin), [centum](https://en.wiktionary.org/wiki/centum#Latin) — *centum*: "a hundred; 100".

## percentage

- Record: `{prefix:"per-", stem:"cent", suffix:"-age", literal:"by hundred + rate of", definition:"an amount shown as a part of a hundred, like 25 out of 100"}`
- Review: Restored with *percent*. Confirmed `per-` + `cent` + `-age` (*percent* + *-age*, a suffix indicating a rate; the shared `-age` tile includes "rate"). Literal "by hundred + rate of".
- Reference: Wiktionary, [percentage](https://en.wiktionary.org/wiki/percentage#English) — from *percent*, from Latin *per centum* "for every hundred", + *-age* (suffix indicating a rate); sense "the amount, number or rate of something".
- Reference: Wiktionary, [-age](https://en.wiktionary.org/wiki/-age#English) — forming nouns indicating a rate.

## Sampling decision

Every reviewed entry is checked word by word against its cited reference; nothing is promoted by automated heuristics. Each stem-family batch is then independently reviewed by Codex and spot-checked by the project owner (about 10% of the batch) before it is merged. The source bank's known material errors mean unaudited words stay `reviewed:false`.

## Review log

- 2026-10-07: all 500 words resolved in 16 stem-family batches (475 reviewed, 25 quarantined), each independently approved by Codex. Literals rewritten to read in word-part order at the owner's request.
- 2026-10-07: owner spot-check approved for batch 1 (conduct, reception, perception) and batches 2–16 (a random sample of about three words per batch, shown with the word-part-order literals), plus the restored *percent*.

### Words added 2026-12-27

The entries below were added when the shared list grew to 1,000 taught words. Each split was
checked against the etymology in Webster's Revised Unabridged Dictionary (1913, public domain),
the Online Etymology Dictionary or, where noted, the Etymological Wordnet and MorphoLex.
"Entry" names the related headword whose etymology carries the root. Seven of them (comply, currency, emergency, gratitude, solitude, supply, tendency) were
held back before only because the lexicon lacked the right part; it has it now.

## abbreviate

- Record: `ab|brevi|ate` = ad- + brev + -ate; literal "to + short + to make"; definition "to make a word or phrase shorter"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. abbreviatus, p.p. of abbreviare; ad + breviare to shorten, fr. brevis short. See Abridge.

## abrupt

- Record: `ab|rupt` = ab- + rupt; literal "away from + break"; definition "sudden and unexpected"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. abruptus, p. p. of abrumpere to break off; ab + rumpere to break. See Rupture.

## abstract

- Record: `abs|tract` = ab- + tract; literal "away from + pull"; definition "about ideas instead of real objects"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. abstractus, p. p. of abstrahere to draw from, separate; ab, abs + trahere to draw. See Trace.

## accent

- Record: `ac|cent` = ad- + cant; literal "to + sing"; definition "the way people from one place say words"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. accent, L. accentus; ad + cantus a singing, canere to sing. See Cant.

## acceptance

- Record: `ac|cept|ance` = ad- + cap + -ance; literal "to + take + state of"; definition "agreeing to take something or to let someone join"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *accept*): F. accepter, L. acceptare, freq. of accipere; ad + capere to take; akin to E. heave.

## accuracy

- Record: `ac|cur|acy` = ad- + cur + -cy; literal "to + care + state of"; definition "being correct and exact"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *accurate*): L. accuratus, p. p. and a., fr. accurare to take care of; ad + curare to take care, cura care. See Cure.

## action

- Record: `act|ion` = act + -ion; literal "do + act of"; definition "something that is done"
- Reference: Webster's Revised Unabridged Dictionary (1913): OF. action, L. actio, fr. agere to do. See Act.

## active

- Record: `act|ive` = act + -ive; literal "do + tending to"; definition "busy, moving or working"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. actif, L. activus, fr. agere to act.

## actor

- Record: `act|or` = act + -or; literal "do + one who"; definition "a person who performs in plays or films"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. actor, fr. agere to act.

## actual

- Record: `act|ual` = act + -al; literal "do + relating to"; definition "real, not imagined"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. actuel, F. actuel, L. actualis, fr. agere to do, act.

## addition

- Record: `ad|dit|ion` = ad- + dit + -ion; literal "to + give + act of"; definition "putting numbers together, or something added"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. addition, L. additio, fr. addere to add.

## adhere

- Record: `ad|here` = ad- + her; literal "to + stick"; definition "to stick firmly to something"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. adhaerere, adhaesum; ad + haerere to stick: cf. F. adhérer. See Aghast.

## adhesive

- Record: `ad|hes|ive` = ad- + her + -ive; literal "to + stick + tending to"; definition "a substance such as glue that sticks things together"
- Reference: Online Etymology Dictionary, [adhesive](https://www.etymonline.com/word/adhesive): Latin adhaerere "stick to".

## adjective

- Record: `ad|ject|ive` = ad- + ject + -ive; literal "to + throw + tending to"; definition "a word that describes a noun, such as tall"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. adjectivum (sc. nomen), neut. of adjectivus that is added, fr. adjicere: cf. F. adjectif. See Adject.

## admire

- Record: `ad|mire` = ad- + mir; literal "to + wonder"; definition "to look up to someone or something with respect"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. admirer, fr. L. admirari; ad + mirari to wonder, for smirari, akin to Gr. smi, and E. smile.

## adopt

- Record: `ad|opt` = ad- + opt; literal "to + choose"; definition "to take a child into your family by law"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. adoptare; ad + optare to choose, desire: cf. F. adopter. See Option.

## adoption

- Record: `ad|opt|ion` = ad- + opt + -ion; literal "to + choose + act of"; definition "taking a child into your family by law"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. adoptio, allied to adoptare to adopt: cf. F. adoption.

## adorable

- Record: `ad|or|able` = ad- + or + -able; literal "to + speak + able to be"; definition "very cute and easy to love"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. adorabilis, fr. adorare: cf. F. adorable.

## adore

- Record: `ad|ore` = ad- + or; literal "to + speak"; definition "to love someone very much"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. aouren, anouren, adoren, OF. aorer, adorer, F. adorer, fr. L. adorare; ad + orare to speak, pray, os, oris, mouth. In OE. confused with honor, the French prefix a- being confused with ...

## adverb

- Record: `ad|verb` = ad- + verb; literal "to + word"; definition "a word that tells more about a verb, such as quickly"
- Reference: Etymological Wordnet (from Wiktionary): traced to *adverbium*.

## agent

- Record: `ag|ent` = act + -ent; literal "do + one who"; definition "a person who acts for someone else"
- Reference: Etymological Wordnet (from Wiktionary): traced to *agens*.

## alliteration

- Record: `al|liter|ation` = ad- + liter + -ion; literal "to + letter + act of"; definition "using words close together that start with the same sound"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. ad + litera letter. See Letter.

## altitude

- Record: `alt|itude` = alt + -tude; literal "high + state of"; definition "how high something is above the ground or sea"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. altitudo, fr. altus high. Cf. Altar, Haughty, Enhance.

## announce

- Record: `an|nounce` = ad- + nounc; literal "to + tell"; definition "to tell people something officially"
- Reference: Webster's Revised Unabridged Dictionary (1913): OF. anoncier, F. annoncer, fr. L. annuntiare; ad + nuntiare to report, relate, nuntius messenger, bearer of news. See Nuncio, and cf. Annunciate.

## announcer

- Record: `an|nounc|er` = ad- + nounc + -er; literal "to + tell + one who"; definition "a person who gives news on radio or television"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *announce*): OF. anoncier, F. annoncer, fr. L. annuntiare; ad + nuntiare to report, relate, nuntius messenger, bearer of news. See Nuncio, and cf. Annunciate.

## annual

- Record: `ann|ual` = ann + -al; literal "year + relating to"; definition "happening once every year"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. annuel, F. annuel, fr. L. annualis, fr. annus year. Cf. Annals.

## anticipate

- Record: `anti|cip|ate` = ante- + cap + -ate; literal "before + take + to make"; definition "to expect something and get ready for it"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. anticipatus, p. p. of anticipare to anticipate; ante + capere to make. See Capable.

## antigravity

- Record: `anti|grav|ity` = anti- + grav + -ity; literal "against + heavy + quality of"; definition "an imaginary force that cancels gravity"
- Reference: MorphoLex word-part data : anti- "against" + gravity (*gravity* is reviewed above).

## antisocial

- Record: `anti|soci|al` = anti- + soci + -al; literal "against + companion + relating to"; definition "not wanting to be with others, or harmful to them"
- Reference: Etymological Wordnet (from Wiktionary): traced to *socialis*, *socius*.

## antonym

- Record: `ant|onym` = anti- + nym; literal "opposite + name"; definition "a word that means the opposite of another word"
- Reference: Online Etymology Dictionary, [antonym](https://www.etymonline.com/word/antonym): anti- "opposite of" + Greek onyma "name".

## appetite

- Record: `ap|petite` = ad- + pet; literal "to + seek"; definition "a wish to eat"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. appetit, F. appétit, fr. L. appetitus, fr. appetere to strive after, long for; ad + petere to seek. See Petition, and cf. Appetence.

## appreciate

- Record: `ap|preci|ate` = ad- + prec + -ate; literal "to + price + to make"; definition "to be thankful for something and know its worth"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. appretiatus, p. p. of appretiare to value at a price, appraise; ad + pretiare to prize, pretium price. Cf. Appraise.

## approve

- Record: `ap|prove` = ad- + prob; literal "to + test"; definition "to say that something is good or allowed"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. aproven, appreven, to prove, OF. aprover, F. approuver, to approve, fr. L. approbare; ad + probare to esteem as good, approve, prove. See Prove, and cf. Approbate.

## aquarium

- Record: `aqu|arium` = aqua + -arium; literal "water + place for"; definition "a glass tank for keeping fish"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *ewer*): ... ewer, euwier, prop. a water carrier, F. évier a washing place, sink, aiguière ewer, L. aquarius, adj., water carrying, n., a water carrier, fr. aqua water; akin to Goth. ahwa water, river, ...

## artful

- Record: `art|ful` = art + -ful; literal "skill + full of"; definition "clever or skillful"
- Reference: Webster's Revised Unabridged Dictionary (1913): From Art.

## artist

- Record: `art|ist` = art + -ist; literal "skill + one who"; definition "a person who makes art"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. artiste, LL. artista, fr. L. ars. See Art, n., and cf. Artiste.

## ascend

- Record: `a|scend` = ad- + scend; literal "to + climb"; definition "to go up"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. ascendere; ad + scandere to climb, mount. See Scan.

## associate

- Record: `as|soci|ate` = ad- + soci + -ate; literal "to + companion + to make"; definition "to connect things in your mind, or a person you work with"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. associatus, p. p. of associare; ad + sociare to join or unite, socius companion. See Social.

## assume

- Record: `as|sume` = ad- + sum; literal "to + take"; definition "to believe something is true without checking"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. assumere; ad + sumere to take; sub + emere to take, buy: cf. F. assumer. See Redeem.

## astronaut

- Record: `astro|naut` = astro- + naut; literal "star + sailor"; definition "a person who travels into space"
- Reference: Online Etymology Dictionary, [astronaut](https://www.etymonline.com/word/astronaut): astro- "star" + Greek nautēs "sailor".

## astronomer

- Record: `astro|nom|er` = astro- + nom + -er; literal "star + law + one who"; definition "a scientist who studies stars and planets"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *astronomy*): OE. astronomie, F. astronomie, L. astronomia, fr. Gr. Star, and Nomad.

## astronomy

- Record: `astro|nom|y` = astro- + nom + -y; literal "star + law + act of"; definition "the study of stars, planets and space"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. astronomie, F. astronomie, L. astronomia, fr. Gr. Star, and Nomad.

## audience

- Record: `aud|ience` = aud + -ence; literal "hear + state of"; definition "the people who watch or listen to a show"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. audience, L. audientia, fr. audire to hear. See Audible, a.

## auditorium

- Record: `aud|itorium` = aud + -ory; literal "hear + place for"; definition "a large room where people watch a show or listen to a talk"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *auditory*): L. auditorius.

## autocrat

- Record: `auto|crat` = auto- + crat; literal "self + rule"; definition "a ruler with total power"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *hard*): ... Sw. hård, Goth. hardus, Gr.,, strength, and also to E. -ard, as in coward, drunkard, -crat, -cracy in autocrat, democracy; cf. Skr. kratu strength, to do, make. Gf.Hardy.

## autograph

- Record: `auto|graph` = auto- + graph; literal "self + write"; definition "a famous person's own signature"
- Reference: Online Etymology Dictionary, [autograph](https://www.etymonline.com/word/autograph): auto- "self" + graphein "to write": "written with one's own hand".

## automobile

- Record: `auto|mobile` = auto- + mot; literal "self + move"; definition "a car"
- Reference: Etymological Wordnet (from Wiktionary): traced to *mobilis*.

## autonomy

- Record: `auto|nom|y` = auto- + nom + -y; literal "self + law + state of"; definition "the right to rule or decide for yourself"
- Reference: Online Etymology Dictionary, [autonomy](https://www.etymonline.com/word/autonomy): auto- "self" + nomos "custom, law": "living by one's own laws".

## bicycle

- Record: `bi|cycle` = bi- + cycl; literal "two + wheel"; definition "a vehicle with two wheels that you pedal"
- Reference: Webster's Revised Unabridged Dictionary (1913): Pref. bi- + cycle.

## bilateral

- Record: `bi|later|al` = bi- + later + -al; literal "two + side + relating to"; definition "shared by or done by two sides"
- Reference: Webster's Revised Unabridged Dictionary (1913): Pref. bi- + lateral: cf. F. bilatéral.

## bilingual

- Record: `bi|lingu|al` = bi- + lingu + -al; literal "two + tongue + relating to"; definition "able to speak two languages well"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. bilinguis; bis twice + lingua tongue, language.

## biography

- Record: `bio|graph|y` = bio- + graph + -y; literal "life + write + act of"; definition "the story of a person's life written by someone else"
- Reference: Webster's Revised Unabridged Dictionary (1913): Gr. ; life + to write: cf. F. biographie. See Graphic.

## biologist

- Record: `bio|log|ist` = bio- + log + -ist; literal "life + study + one who"; definition "a scientist who studies living things"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *biology*): Gr. life + -logy: cf. F. biologie.

## biology

- Record: `bio|log|y` = bio- + log + -y; literal "life + study + act of"; definition "the study of living things"
- Reference: Webster's Revised Unabridged Dictionary (1913): Gr. life + -logy: cf. F. biologie.

## biosphere

- Record: `bio|sphere` = bio- + sphere; literal "life + ball"; definition "all the parts of the earth where living things are found"
- Reference: Etymological Wordnet (from Wiktionary): traced to *sphera*.

## biped

- Record: `bi|ped` = bi- + ped; literal "two + foot"; definition "an animal that walks on two feet"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. bipes; bis twice + pes, pedis, bipède.

## bisect

- Record: `bi|sect` = bi- + sect; literal "two + cut"; definition "to cut into two equal parts"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. bis twice + secare, sectum, to cut.

## capital

- Record: `capit|al` = capit + -al; literal "head + relating to"; definition "the city where a country's or state's government is based; also, a letter such as A, B or C"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. capital, L. capitalis capital (in senses 1 & 2), fr. caput head. See Chief, and cf. Capital, n.

## carnivore

- Record: `carn|ivore` = carn + -vore; literal "meat + eater of"; definition "an animal that eats meat"
- Reference: Online Etymology Dictionary, [carnivore](https://www.etymonline.com/word/carnivore): Latin carnivorus "flesh-eating".

## central

- Record: `centr|al` = centr + -al; literal "center + relating to"; definition "in the middle, or most important"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. centralis, fr. centrum: cf. F. central. See Center.

## chronic

- Record: `chron|ic` = chron + -ic; literal "time + relating to"; definition "lasting for a very long time"
- Reference: Online Etymology Dictionary, [chronic](https://www.etymonline.com/word/chronic): Greek khronos "time": "of time, concerning time".

## circular

- Record: `circul|ar` = circ + -al; literal "circle + relating to"; definition "round, like a circle"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. circularis, fr. circulus circle: cf. F. circulaire. See Circle.

## circulate

- Record: `circul|ate` = circ + -ate; literal "circle + to make"; definition "to move around and around"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. circulatus, p. p. of circulare, v. t., to surround, make round, circulari, v. i., to gather into a circle. See Circle.

## circulation

- Record: `circul|ation` = circ + -ion; literal "circle + act of"; definition "the movement of blood around the body"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. circulatio: cf. F. circulation.

## circumference

- Record: `circum|fer|ence` = circum- + fer + -ence; literal "around + carry + state of"; definition "the distance around a circle"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *circumfer*): L. circumferre; circum + ferre to bear. See lst Bear.

## civic

- Record: `civ|ic` = civ + -ic; literal "citizen + relating to"; definition "to do with a city or its people"
- Reference: Webster's Revised Unabridged Dictionary (1913): L.civicus, fr. civis citizen. See City.

## clarify

- Record: `clar|ify` = clar + -fy; literal "clear + to make"; definition "to make something easier to understand"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. clarifier, from L. clarificare; clarus clear + facere to make. See Clear, and Fact.

## clarity

- Record: `clar|ity` = clar + -ity; literal "clear + state of"; definition "being clear and easy to see or understand"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. claritas, fr. clarus clear: cf. F. clarté.

## collaboration

- Record: `col|labor|ation` = con- + labor + -ion; literal "together + work + act of"; definition "working with others on something"
- Reference: MorphoLex word-part data ({<co<(labor)>ate>}>ion>): *col-* + *labor* + *-ation*; the parts are reviewed above under *cooperation* and *laboratory*.

## combat

- Record: `com|bat` = con- + bat; literal "with + beat"; definition "fighting between people or armies"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. combattre; pref. com- + battre to beat, fr. L. battuere to strike. See Batter.

## community

- Record: `com|mun|ity` = con- + mun + -ity; literal "together + duty + quality of"; definition "a group of people who live in the same place or share something"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. communitas: cf. OF. communité. Cf. Commonalty, and see Common.

## compel

- Record: `com|pel` = con- + pel; literal "together + drive"; definition "to force someone to do something"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. compellere, compilstum, to drive together, to compel, urge; com- + pellere to drive: cf. OF. compellir. See Pulse.

## compete

- Record: `com|pete` = con- + pet; literal "together + seek"; definition "to try to win against others"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. completere, competitum; com- + petere to seek. See Petition.

## competition

- Record: `com|petit|ion` = con- + pet + -ion; literal "together + seek + act of"; definition "a contest that people try to win"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. competitio. See Conpete.

## competitive

- Record: `com|petit|ive` = con- + pet + -ive; literal "together + seek + tending to"; definition "liking to win, or full of competition"
- Reference: MorphoLex word-part data ({(compete)}>ive>): *compete* + *-itive*; see *compete*.

## competitor

- Record: `com|petit|or` = con- + pet + -or; literal "together + seek + one who"; definition "a person who tries to win a contest"
- Reference: MorphoLex word-part data ({(compete)}>or>): *compete* + *-itor*; see *compete*.

## complete

- Record: `com|plete` = con- + ple; literal "completely + fill"; definition "having all its parts, or to finish something"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. completus, p. p. of complere to fill. See Full, a., and cf. Comply, Compline.

## completely

- Record: `com|plete|ly` = con- + ple + -ly; literal "completely + fill + in this way"; definition "in every way, with nothing left out"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *complete*): L. completus, p. p. of complere to fill. See Full, a., and cf. Comply, Compline.

## completion

- Record: `com|plet|ion` = con- + ple + -ion; literal "completely + fill + state of"; definition "the finishing of something"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. completio a filling, a fulfillment.

## comply

- Record: `com|ply` = con- + ple; literal "completely + fill"; definition "to do what a rule or person asks"
- Reference: Webster's Revised Unabridged Dictionary (1913): Perh. formed fr. compliment, influenced by ply, pliant, which are of different origin: cf. It. complire to compliment, finish, suit. See Compliment, Complete.

## component

- Record: `com|pon|ent` = con- + pon + -ent; literal "together + put + that which"; definition "one of the parts that make up something"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. componens, p. pr. of componere. See Compound, v. t.

## composer

- Record: `com|pos|er` = con- + pon + -er; literal "together + put + one who"; definition "a person who writes music"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *compose*): F. composer; com- + poser to place. The sense is that of L. componere, but the prigin is different. See Pose, v. t.

## composition

- Record: `com|pos|ition` = con- + pon + -ion; literal "together + put + act of"; definition "a piece of writing or music"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. composition, fr. L. compositio. See Composite.

## computer

- Record: `com|put|er` = con- + put + -er; literal "together + reckon + that which"; definition "a machine that stores and works with information"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *compute*): L. computare. See Count, v. t.

## concentrate

- Record: `con|centr|ate` = con- + centr + -ate; literal "together + center + to make"; definition "to give all your attention to one thing"
- Reference: Webster's Revised Unabridged Dictionary (1913): Pref. con- + L. centrum center. Cf. Concenter.

## concentration

- Record: `con|centr|ation` = con- + centr + -ion; literal "together + center + act of"; definition "giving all your attention to one thing"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *concentre*): F. concentrer, fr. L. con- + centrum center. See Center, and cf. Concentrate

## confront

- Record: `con|front` = con- + front; literal "with + face"; definition "to face a problem or person without backing away"
- Reference: Etymological Wordnet (from Wiktionary): traced to *confrontare*.

## conjunction

- Record: `con|junct|ion` = con- + junct + -ion; literal "together + join + act of"; definition "a word such as and or but that joins parts of a sentence"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. conjunctio: cf. F. conjunction. See Conjoin.

## consecutive

- Record: `con|secut|ive` = con- + sequ + -ive; literal "together + follow + tending to"; definition "following one after another without a break"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *consequent*): L. consequens, -entis, p. pr. of consequi to follow; con- + sequi to follow: cf. F. conséquent. See Second, and cf. Consecution.

## conservation

- Record: `con|serv|ation` = con- + serv + -ion; literal "completely + keep + act of"; definition "the protection of nature"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. conservatio: cf. F. conservation.

## conserve

- Record: `con|serve` = con- + serv; literal "completely + keep"; definition "to use something carefully so that it lasts"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. conserver, L. conservare; con- + servare to keep, guard. See Serve.

## consist

- Record: `con|sist` = con- + sist; literal "together + stand"; definition "to be made up of certain things"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. consistere to stand still or firm; con- + sistere to stand, cause to stand, stare to stand: cf. F. consister. See Stand.

## constantly

- Record: `con|stant|ly` = con- + stat + -ly; literal "with + stand + in this way"; definition "all the time, without stopping"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *constant*): L. onstans, -antis, p.pr. of constare to stand firm, to be consistent; con- + stare to stand: cf.F. constant. See Stand and f. Cost, v. t.

## construct

- Record: `con|struct` = con- + struct; literal "together + build"; definition "to build something"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. constructus, p.p. of construere to bring together, to construct; con- + struere to pile up, set in order. See Structure, and cf. Construe.

## consume

- Record: `con|sume` = con- + sum; literal "completely + take"; definition "to eat, drink or use up"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. consumere to take wholly or complectely, to consume; con- + sumere to take; sub + emere to buv. See Redeem.

## consumer

- Record: `con|sum|er` = con- + sum + -er; literal "completely + take + one who"; definition "a person who buys and uses things"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *consume*): L. consumere to take wholly or complectely, to consume; con- + sumere to take; sub + emere to buv. See Redeem.

## contest

- Record: `con|test` = con- + test; literal "together + witness"; definition "a competition that people try to win"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. contester, fr. L. contestari to call to witness, contestari litem to introduce a lawsuit by calling witnesses, to bring an action; con- + testari to be a witness, testic witness. See ...

## contestant

- Record: `con|test|ant` = con- + test + -ant; literal "together + witness + one who"; definition "a person who takes part in a competition"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *contest*): F. contester, fr. L. contestari to call to witness, contestari litem to introduce a lawsuit by calling witnesses, to bring an action; con- + testari to be a witness, testic witness. See ...

## context

- Record: `con|text` = con- + text; literal "together + weave"; definition "the words around a word that help you understand it"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. contextus, p.p. of contexere to weave, to unite; con- + texere to weave. See Text.

## contraction

- Record: `con|tract|ion` = con- + tract + -ion; literal "together + pull + act of"; definition "a short form such as don't, or a tightening of a muscle"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. contractio: cf. F. contraction.

## contradict

- Record: `contra|dict` = contra- + dict; literal "against + say"; definition "to say the opposite of what someone else said"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. contradictus, p.p. of contradicere to speak against; contra + dicere to speak. See Diction.

## contradiction

- Record: `contra|dict|ion` = contra- + dict + -ion; literal "against + say + act of"; definition "two statements that cannot both be true"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. contradictio answer, objection: cf. F. contradiction.

## contrast

- Record: `contra|st` = contra- + stat; literal "against + stand"; definition "a clear difference between things"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. contraster, LL. contrastare to resist, withstand, fr. L. contra + stare to stand. See Stand.

## contribute

- Record: `con|tribute` = con- + trib; literal "together + give"; definition "to give something to help a shared effort"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. contributus, p.p. of contribuere to bring together, to add; con- + tribuere to grant, impart. See Tribute.

## controversy

- Record: `contro|vers|y` = contra- + vert + -y; literal "against + turn + state of"; definition "a public disagreement about something people feel strongly about"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. controversia, fr. controversus turned against, disputed; contro- = contra + versus, p.p. of vertere to turn. See Verse.

## convenient

- Record: `con|ven|ient` = con- + ven + -ent; literal "together + come + being"; definition "easy to use, or suiting your plans"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. conveniens, -entis, suitable, p.pr. of convenire to be suitable, to come. See Convene, v. i.

## conversion

- Record: `con|vers|ion` = con- + vert + -ion; literal "completely + turn + act of"; definition "changing something from one form to another"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. conversio: cf. F. conversion. See Convert.

## convey

- Record: `con|vey` = con- + via; literal "together + road"; definition "to carry something, or to share an idea"
- Reference: Webster's Revised Unabridged Dictionary (1913): OF. conveir, convoier, to escort, convoy, F. convoyer, LL. conviare, fr. L. con- + via way. See Viaduct, Voyage, and cf. Convoy.

## convoy

- Record: `con|voy` = con- + via; literal "together + road"; definition "a group of ships or trucks traveling together"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *convey*): OF. conveir, convoier, to escort, convoy, F. convoyer, LL. conviare, fr. L. con- + via way. See Viaduct, Voyage, and cf. Convoy.

## coordinate

- Record: `co|ordin|ate` = con- + ordin + -ate; literal "together + order + to make"; definition "to make parts or people work well together"
- Reference: Webster's Revised Unabridged Dictionary (1913): Pref. co- + L. ordinatus, p.p. of ordinare to regulate. See Ordain.

## correctly

- Record: `cor|rect|ly` = con- + rect + -ly; literal "completely + straight + in this way"; definition "in the right way, without mistakes"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *correct*): L. correctus, p. p. of corrigere to make straight, to correct; cor- + regere to lead straight: cf. F. correct. See Regular, Right, and cf. Escort.

## counterpart

- Record: `counter|part` = contra- + part; literal "against + share"; definition "a person or thing that matches another"
- Reference: Online Etymology Dictionary, [counterpart](https://www.etymonline.com/word/counterpart): contre "facing, opposite" + partie, from partir "to divide".

## creation

- Record: `creat|ion` = cre + -ion; literal "make + act of"; definition "something new that has been made"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. creatio: cf. F. cr. See Create.

## creative

- Record: `creat|ive` = cre + -ive; literal "make + tending to"; definition "good at making new things or having new ideas"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *create*): L. creatus, p. p. of creare to create; akin to Gr. k to make, and to E. ending -cracy in aristocracy, also to crescent, cereal.

## creator

- Record: `creat|or` = cre + -or; literal "make + one who"; definition "a person who makes something new"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *create*): L. creatus, p. p. of creare to create; akin to Gr. k to make, and to E. ending -cracy in aristocracy, also to crescent, cereal.

## creature

- Record: `creat|ure` = cre + -ure; literal "make + result of"; definition "any living animal"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. cr, L. creatura. See Create.

## critic

- Record: `crit|ic` = crit + -ic; literal "judge + one who"; definition "a person who judges books, films or art"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. criticus, Gr. able to discuss, from Certain, and cf. Critique.

## culture

- Record: `cult|ure` = cult + -ure; literal "care for + result of"; definition "the ideas, art and customs of a group of people"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. culture, L. cultura, fr. colere to till, cultivate; of uncertain origin. Cf. Colony.

## curious

- Record: `cur|ious` = cur + -ous; literal "care + full of"; definition "wanting to know or learn more"
- Reference: Webster's Revised Unabridged Dictionary (1913): OF. curios, curius, F. curieux, L. curiosus careful, inquisitive, fr. cura care. See Cure.

## currency

- Record: `curr|ency` = curr + -cy; literal "run + state of"; definition "the money used in a country"
- Reference: Webster's Revised Unabridged Dictionary (1913): Cf. LL. currentia a current, fr. L. currens, p. pr. of currere to run. See Current.

## cyclist

- Record: `cycl|ist` = cycl + -ist; literal "wheel + one who"; definition "a person who rides a bicycle"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *cycle*): F. ycle, LL. cyclus, fr. Gr. cakra wheel, circle. See Wheel.

## debate

- Record: `de|bate` = de- + bat; literal "down + beat"; definition "to argue about a topic in an organized way"
- Reference: Webster's Revised Unabridged Dictionary (1913): OF. debatre, F. débattre; L. de + batuere to beat. See Batter, v. t., and cf. Abate.

## decay

- Record: `de|cay` = de- + cad; literal "down + fall"; definition "to rot or break down slowly"
- Reference: Webster's Revised Unabridged Dictionary (1913): OF. decaeir, dechaer, decheoir, F. déchoir, to decline, fall, become less; L. de- + cadere to fall. See Chance.

## deceive

- Record: `de|ceive` = de- + cap; literal "down + take"; definition "to make someone believe something that is not true"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. deceveir, F. décevoir, fr. L. decipere to catch, insnare, deceive; de- + capere to take, catch. See Capable, and cf. Deceit, Deception.

## declaration

- Record: `de|clar|ation` = de- + clar + -ion; literal "completely + clear + act of"; definition "an official statement"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. déclaration, fr. L. declaratio, fr. declarare. See Declare.

## declare

- Record: `de|clare` = de- + clar; literal "completely + clear"; definition "to say something in a firm or official way"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. déclarer, from L. declarare; de + clarare to make clear, clarus, clear, bright. See Clear.

## decline

- Record: `de|cline` = de- + clin; literal "down + lean"; definition "to become less, or to say no politely"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. declinen to bend down, lower, sink, decline (a noun), F. décliner to decline, refuse, fr. L. declinare to turn aside, inflect (a part of speech), avoid; de- + clinare to incline; akin ...

## democracy

- Record: `demo|crac|y` = demo- + crat + -y; literal "people + rule + state of"; definition "a system in which people vote for their leaders"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. démocratie, fr. Gr. dhmokratia; dh^mos the people + kratei^n to be strong, to rule, kratos strength.

## democrat

- Record: `demo|crat` = demo- + crat; literal "people + rule"; definition "a person who believes in rule by the people; with a capital D, a member of the Democratic Party in the United States"
- Reference: Webster's Revised Unabridged Dictionary (1913): Cf. F. démocrate.

## demonstrate

- Record: `de|monstr|ate` = de- + mon + -ate; literal "completely + show + to make"; definition "to show clearly how something works"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. demonstratus, p. p. of demonstrare to demonstrate; de- + monstrare to show. See Monster.

## demonstration

- Record: `de|monstr|ation` = de- + mon + -ion; literal "completely + show + act of"; definition "a showing of how something works"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. demonstratio: cf. F. démonstration.

## denominator

- Record: `de|nomin|ator` = de- + nomin + -or; literal "completely + name + that which"; definition "the bottom number in a fraction"
- Reference: Webster's Revised Unabridged Dictionary (1913): Cf. F. dénominateur.

## dental

- Record: `dent|al` = dent + -al; literal "tooth + relating to"; definition "to do with teeth, as in dental care"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. dens, dentis, tooth: cf. F. dental. See Tooth.

## dentist

- Record: `dent|ist` = dent + -ist; literal "tooth + one who"; definition "a doctor who takes care of teeth"
- Reference: Webster's Revised Unabridged Dictionary (1913): From L. dens, dentis, tooth: cf. F. dentiste. See Tooth.

## descend

- Record: `de|scend` = de- + scend; literal "down + climb"; definition "to go down"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. descendre, L. descendere, descensum; de- + scandere to climb. See Scan.

## detect

- Record: `de|tect` = de- + tect; literal "away + cover"; definition "to notice something that is hard to see"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. detectus, p. p. of detegere to uncover, detect; de + tegere to cover. See Tegument.

## detective

- Record: `de|tect|ive` = de- + tect + -ive; literal "away + cover + one who"; definition "a person who solves crimes"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *detect*): L. detectus, p. p. of detegere to uncover, detect; de + tegere to cover. See Tegument.

## detector

- Record: `de|tect|or` = de- + tect + -or; literal "away + cover + that which"; definition "a machine that finds things such as metal or smoke"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *detect*): L. detectus, p. p. of detegere to uncover, detect; de + tegere to cover. See Tegument.

## diagonal

- Record: `dia|gon|al` = dia- + gon + -al; literal "across + angle + relating to"; definition "joining opposite corners with a slanted line"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. diagonalis, fr. Gr. knee: cf. F. diagonal.

## diagram

- Record: `dia|gram` = dia- + gram; literal "across + drawn"; definition "a drawing that shows how something works"
- Reference: Webster's Revised Unabridged Dictionary (1913): Gr. diagramme. See Graphic.

## dialogue

- Record: `dia|logue` = dia- + log; literal "across + word"; definition "talk between two or more people"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. dialogue, L. dialogus, fr. Gr. dialogue. See Legend.

## diameter

- Record: `dia|meter` = dia- + meter; literal "across + measure"; definition "a straight line across the middle of a circle"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. diamètre, L. diametros, fr. Gr. Meter.

## digest

- Record: `di|gest` = dis- + gest; literal "apart + carry"; definition "to break down food inside the body"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. digestus, p. p. of digerere to separate, arrange, dissolve, digest; di- = dis- + gerere to bear, carry, wear. See Jest.

## digestion

- Record: `di|gest|ion` = dis- + gest + -ion; literal "apart + carry + act of"; definition "the breaking down of food inside the body"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. digestion, L. digestio.

## dimension

- Record: `di|mens|ion` = dis- + mens + -ion; literal "apart + measure + act of"; definition "a size in one direction, such as length or height"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. dimensio, fr. dimensus, p. p. of dimetiri to measure out; di- = dis- + metiri to measure: cf. F. dimension. See Measure.

## disaster

- Record: `dis|aster` = dis- + astr; literal "bad + star"; definition "a sudden event that causes great harm"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. désastre; pref. dés- (L. dis-) + astre star, fr. L. astrum; a word of astrological origin. See Aster, Astral, Star.

## discover

- Record: `dis|cover` = dis- + cover; literal "away + cover"; definition "to find something for the first time"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. discoveren, discuren, descuren, OF. descovrir, descouvrir, F. découvrir; des- (L. dis-) + couvrir to cover. See Cover.

## dissect

- Record: `dis|sect` = dis- + sect; literal "apart + cut"; definition "to cut up a plant or animal to study it"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. dissectus, p. p. of dissecare; dis- + secare to cut. See Section.

## dissolve

- Record: `dis|solve` = dis- + solv; literal "apart + loosen"; definition "to mix into a liquid until it disappears"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. dissolvere, dissolutum; dis- + solvere to loose, free. See Solve, and cf. Dissolute.

## distance

- Record: `di|st|ance` = dis- + stat + -ance; literal "apart + stand + state of"; definition "the amount of space between two things"
- Reference: Online Etymology Dictionary, [distance](https://www.etymonline.com/word/distance): Latin distare "stand apart", from dis- "apart, off" + stare "to stand".

## distant

- Record: `di|st|ant` = dis- + stat + -ant; literal "apart + stand + being"; definition "far away"
- Reference: Webster's Revised Unabridged Dictionary (1913): F., fr. L. distans, -antis, p. pr. of distare to stand apart, be separate or distant; dis- + stare to stand. See Stand.

## distinct

- Record: `di|stinct` = dis- + stinct; literal "apart + mark"; definition "clearly different or easy to notice"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. distinctus, p. p. of distinguere: cf. F. distinct. See Distinguish.

## distinction

- Record: `di|stinct|ion` = dis- + stinct + -ion; literal "apart + mark + state of"; definition "a difference between things"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. distinctio: cf. F. distinction.

## distinctive

- Record: `di|stinct|ive` = dis- + stinct + -ive; literal "apart + mark + tending to"; definition "easy to notice because it is different"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *distinct*): L. distinctus, p. p. of distinguere: cf. F. distinct. See Distinguish.

## diverse

- Record: `di|verse` = dis- + vert; literal "apart + turn"; definition "made up of many different kinds"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *divers*): F. divers, L. diversus turned in different directions, different, p. p. of divertere. See Divert, and cf. Diverse.

## diversity

- Record: `di|vers|ity` = dis- + vert + -ity; literal "apart + turn + state of"; definition "a mix of many different kinds"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. diversité, L. diversitas, fr. diversus. See Diverse.

## domestic

- Record: `domest|ic` = dom + -ic; literal "home + relating to"; definition "to do with home, or tame like a pet"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. domesticus, fr. domus use: cf. F. domestique. See 1st Dome.

## dormitory

- Record: `dorm|itory` = dorm + -ory; literal "sleep + place for"; definition "a building with bedrooms for students"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. dormitorium, fr. dormitorius of or for sleeping, fr. dormire to sleep. See Dormant.

## durable

- Record: `dur|able` = dur + -able; literal "lasting + able to"; definition "strong enough to last a long time"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. durabilis, fr. durare to last: cf. F. durable. See Dure.

## editor

- Record: `e|dit|or` = ex- + dit + -or; literal "out of + give + one who"; definition "a person who gets writing ready to be read by others"
- Reference: Webster's Revised Unabridged Dictionary (1913): L., that which produces, from edere to publish: cf. F. éditeur.

## efficient

- Record: `ef|fic|ient` = ex- + fac + -ent; literal "out of + make + being"; definition "working well without wasting time or energy"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. efficiens, -entis, p. pr. of efficere to effect: cf. F. efficient. See Effect, n.

## eject

- Record: `e|ject` = ex- + ject; literal "out of + throw"; definition "to push or throw something out with force"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. ejectus, p. p. of ejicere; e out + jacere to throw. See Jet a shooting forth.

## elect

- Record: `e|lect` = ex- + lect; literal "out of + choose"; definition "to choose someone by voting"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. electus, p. p. of eligere to elect; e out + legere to choose. See Legend, and cf. Elite, Eclectic.

## elevate

- Record: `e|lev|ate` = ex- + lev + -ate; literal "out of + lift + to make"; definition "to lift something up higher"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. elevatus, p. p. of elevare; e + levare to lift up, raise, akin to levis light in weight. See Levity.

## elevation

- Record: `e|lev|ation` = ex- + lev + -ion; literal "out of + lift + act of"; definition "how high a place is above the sea"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. elevatio: cf. F. élévation.

## elevator

- Record: `e|lev|ator` = ex- + lev + -or; literal "out of + lift + that which"; definition "a machine that carries people up and down in a building"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *elevate*): L. elevatus, p. p.

## eloquent

- Record: `e|loqu|ent` = ex- + loqu + -ent; literal "out of + speak + being"; definition "able to speak or write beautifully"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. éloquent, L. eloquens, -entis, p. pr. of eloqui to speak out, declaim; e + loqui to speak. See Loquacious.

## emergency

- Record: `e|merg|ency` = ex- + merg + -cy; literal "out of + plunge + state of"; definition "a sudden, dangerous situation that needs quick action"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *emerge*): L. emergere, emersum; e out + mergere to dip, plunge. See Merge.

## emigrate

- Record: `e|migr|ate` = ex- + migr + -ate; literal "out of + move + to make"; definition "to leave your own country to live in another"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. emigratus, p. p. of emigrare to remove, emigrate; e out + migrare to migrate. See Migrate.

## empathy

- Record: `em|path|y` = en- + path + -y; literal "in + feeling + state of"; definition "understanding how another person feels"
- Reference: Online Etymology Dictionary, [empathy](https://www.etymonline.com/word/empathy): assimilated form of en "in" + pathos "feeling".

## enchant

- Record: `en|chant` = en- + cant; literal "in + sing"; definition "to put under a spell, or to delight someone"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. enchanter, L. incantare to chant or utter a magic formula over or against one, to bewitch; in in, against + cantare to sing. See Chant, and cf. Incantation.

## enclose

- Record: `en|close` = en- + clud; literal "in + close"; definition "to put something inside an envelope, or to surround it"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. enclos, p. p. of enclore to enclose; pref. en- (L. in) + clore to close. See Close, and cf. Inclose, Include.

## enclosure

- Record: `en|clos|ure` = en- + clud + -ure; literal "in + close + result of"; definition "an area with a fence or wall around it"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *enclose*): F. enclos, p. p. of enclore to enclose; pref. en- (L. in) + clore to close. See Close, and cf. Inclose, Include.

## endurance

- Record: `en|dur|ance` = en- + dur + -ance; literal "in + lasting + state of"; definition "the strength to keep going for a long time"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *endure*): F. endurer; pref. en- (L. in) + durer to last. See Dure, v. i., and cf. Indurate.

## endure

- Record: `en|dure` = en- + dur; literal "in + lasting"; definition "to keep going through something difficult"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. endurer; pref. en- (L. in) + durer to last. See Dure, v. i., and cf. Indurate.

## enforce

- Record: `en|force` = en- + fort; literal "to make + strong"; definition "to make people obey a rule or law"
- Reference: Webster's Revised Unabridged Dictionary (1913): OF. enforcier to strengthen, force, F. enforcir; pref. en- (L. in) + F. force. See Force.

## enormous

- Record: `e|norm|ous` = ex- + norm + -ous; literal "out of + rule + having"; definition "extremely large"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. enormis enormous, out of rule; e out + norma rule: cf. F. énorme. See Normal.

## epicenter

- Record: `epi|center` = epi- + centr; literal "upon + center"; definition "the place on the ground right above the start of an earthquake"
- Reference: Online Etymology Dictionary, [epicenter](https://www.etymonline.com/word/epicenter): epi- "on, upon, above" + center.

## epidemic

- Record: `epi|dem|ic` = epi- + dem + -ic; literal "upon + people + relating to"; definition "a disease that spreads quickly to many people"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. epidemus, Gr. épidémique. Cf. Demagogue.

## epilogue

- Record: `epi|logue` = epi- + log; literal "upon + word"; definition "a short part at the end of a book or play"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. épilogue, L. epilogus, fr. Gr. Legend.

## erase

- Record: `e|rase` = ex- + ras; literal "out of + scrape"; definition "to rub out writing or marks"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. erasus, p. p. of eradere to erase; e out + radere to scrape, scratch, shave. See Rase.

## eraser

- Record: `e|ras|er` = ex- + ras + -er; literal "out of + scrape + that which"; definition "a small block used to rub out pencil marks"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *erase*): L. erasus, p. p. of eradere to erase; e out + radere to scrape, scratch, shave. See Rase.

## error

- Record: `err|or` = err + -or; literal "wander + that which"; definition "a mistake"
- Reference: Webster's Revised Unabridged Dictionary (1913): OF. error, errur, F. erreur, L. error, fr. errare to err. See Err.

## erupt

- Record: `e|rupt` = ex- + rupt; literal "out of + break"; definition "to burst out suddenly, as a volcano does"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *eruption*): L. eruptio, fr. erumpere, eruptum, to break out; e out + rumpere, to break: cf. F. éruption. See Rupture.

## eruption

- Record: `e|rupt|ion` = ex- + rupt + -ion; literal "out of + break + act of"; definition "a sudden bursting out, as of a volcano"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. eruptio, fr. erumpere, eruptum, to break out; e out + rumpere, to break: cf. F. éruption. See Rupture.

## evict

- Record: `e|vict` = ex- + vinc; literal "out of + conquer"; definition "to force someone to leave a home"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. evictus, p. p. of evincere to overcome completely, evict. See Evince.

## evident

- Record: `e|vid|ent` = ex- + vid + -ent; literal "out of + see + being"; definition "easy to see or understand"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. évinent, l. evidens, -entis; e out + videns, p. pr. of videre to see. See Vision.

## exactly

- Record: `ex|act|ly` = ex- + act + -ly; literal "out of + do + in this way"; definition "in every detail, with no mistake"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *exact*): L. exactus precise, accurate, p. p. of exigere to drive out, to demand, enforce, finish, determine, measure; ex out + agere to drive; cf. F. exact. See Agent, Act.

## exclaim

- Record: `ex|claim` = ex- + clam; literal "out of + shout"; definition "to say something suddenly and loudly"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. exclamare, exclamatum; ex + clamare to cry out; cf. OF. exclamer. See Clam.

## exhibit

- Record: `ex|hibit` = ex- + habit; literal "out of + hold"; definition "to show something in public, or the thing shown"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. exhibitus, p. p. of exhibere to hold forth, to tender, exhibit; ex out + habere to have or hold. See Habit.

## exhibition

- Record: `ex|hibit|ion` = ex- + habit + -ion; literal "out of + hold + act of"; definition "a public show of art or other things"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. exhibitio a delivering: cf. F. exhibition.

## exist

- Record: `ex|ist` = ex- + sist; literal "out of + stand"; definition "to be real or alive"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. existere, exsistere, to step out or forth, emerge, appear, exist; ex out + sistere to cause to stand, to set, put, place, stand still, fr. stare to stand: cf. F. exister. See Stand.

## existence

- Record: `ex|ist|ence` = ex- + sist + -ence; literal "out of + stand + state of"; definition "being real or alive"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *exist*): L. existere, exsistere, to step out or forth, emerge, appear, exist; ex out + sistere to cause to stand, to set, put, place, stand still, fr. stare to stand: cf. F. exister. See Stand.

## exit

- Record: `ex|it` = ex- + it; literal "out of + go"; definition "a way out of a place"
- Reference: Webster's Revised Unabridged Dictionary (1913): L., 3d pers. sing. pres. of exire to go out. See Exeunt, Issue.

## expect

- Record: `ex|pect` = ex- + spec; literal "out of + look"; definition "to think that something will happen"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. expectatum, to look out for, await, expect; ex + out spectare to look at. See Spectacle.

## expel

- Record: `ex|pel` = ex- + pel; literal "out of + drive"; definition "to force someone to leave"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. expellere, expulsum; ex out + pellere to drive: cf.F. expeller. See Pulse a beat.

## export

- Record: `ex|port` = ex- + port; literal "out of + carry"; definition "to sell goods to another country"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. exportare, exportatum; ex out+portare to carry : cf. F. exporter. See Port demeanor.

## exterminate

- Record: `ex|termin|ate` = ex- + term + -ate; literal "out of + boundary + to make"; definition "to kill off pests completely"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. exterminatus, p. p. of exterminare to abolish, destroy, drive out or away; ex out + terminus boundary, limit. See Term.

## extraction

- Record: `ex|tract|ion` = ex- + tract + -ion; literal "out of + pull + act of"; definition "taking something out, such as a tooth"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *extract*): L. extractus, p. p. of extrahere to extract; ex out + trahere to draw. See Trace, and cf. Estreat.

## famous

- Record: `fam|ous` = fam + -ous; literal "fame + having"; definition "known by many people"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. famosus, fr. fama fame: cf. F. fameux. See Fame.

## festival

- Record: `festiv|al` = fest + -al; literal "feast + relating to"; definition "a time of celebration"
- Reference: Webster's Revised Unabridged Dictionary (1913): OF. festival, fr. L. festivum festive jollity, fr. festivus festive, gay. See Festive.

## fiction

- Record: `fict|ion` = fict + -ion; literal "shape + act of"; definition "stories about people and events that are made up"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. fiction, L. fictio, fr. fingere, fictum to form, shape, invent, feign. See Feign.

## firmly

- Record: `firm|ly` = firm + -ly; literal "strong + in this way"; definition "in a strong or steady way"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *firm*): OE. ferme, F. ferme, fr.L. firmus; cf. Skr. dharman support, law, order, dh to hold fast, carry. Cf. Farm, Throne.

## firmness

- Record: `firm|ness` = firm + -ness; literal "strong + state of"; definition "being strong, solid or steady"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *firm*): OE. ferme, F. ferme, fr.L. firmus; cf. Skr. dharman support, law, order, dh to hold fast, carry. Cf. Farm, Throne.

## flammable

- Record: `flamm|able` = flam + -able; literal "fire + able to be"; definition "easily set on fire"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *flam*): Cf. AS. fleám, fl, floght. sq. root 84 . Cf. Flimflam.

## floral

- Record: `flor|al` = flor + -al; literal "flower + relating to"; definition "made of or looking like flowers"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. Floralis belonging to Flora: cf. F. floral. See Flora.

## florist

- Record: `flor|ist` = flor + -ist; literal "flower + one who"; definition "a person who sells flowers"
- Reference: Webster's Revised Unabridged Dictionary (1913): Cf. F. fleuriste, floriste, fr. F. fleur flower. See Flower.

## fluent

- Record: `flu|ent` = flu + -ent; literal "flow + being"; definition "able to speak or read a language easily"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. fluens, -entis, p.pr. of fluere to flow; cf. Gr. Fluctuate, Flux.

## formless

- Record: `form|less` = form + -less; literal "shape + without"; definition "having no clear shape"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *form*): See Form, n.

## foundation

- Record: `found|ation` = found + -ion; literal "base + act of"; definition "the base that holds up a building"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. fondation, L. fundatio. See Found to establish.

## fraction

- Record: `fract|ion` = fract + -ion; literal "break + act of"; definition "a number that shows part of a whole, such as one half"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. fraction, L. fractio a breaking, fr. frangere, fractum, to break. See Break.

## fragment

- Record: `frag|ment` = fract + -ment; literal "break + result of"; definition "a small piece broken off something"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. fragmentum, fr. frangere to break: cf. F. fragment. See Break, v. t.

## genetic

- Record: `gen|etic` = gen + -ic; literal "birth + relating to"; definition "to do with the traits passed on from parents to children"
- Reference: Online Etymology Dictionary, [genetic](https://www.etymonline.com/word/genetic): from genesis "origin": "pertaining to origins".

## geography

- Record: `geo|graph|y` = geo- + graph + -y; literal "earth + write + act of"; definition "the study of the earth's lands, seas and people"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. géographie, l. geographia, fr. Gr. Graphic.

## geologist

- Record: `geo|log|ist` = geo- + log + -ist; literal "earth + study + one who"; definition "a scientist who studies rocks"
- Reference: Webster's Revised Unabridged Dictionary (1913): Cf. F. Géologiste.

## geology

- Record: `geo|log|y` = geo- + log + -y; literal "earth + study + act of"; definition "the study of rocks and how the earth was made"
- Reference: Webster's Revised Unabridged Dictionary (1913): Gr. -logy: cf. F. géologie.

## geometry

- Record: `geo|metr|y` = geo- + meter + -y; literal "earth + measure + act of"; definition "the math of shapes, lines and angles"
- Reference: Online Etymology Dictionary, [geometry](https://www.etymonline.com/word/geometry): geo- "earth, land" + -metry "a measuring of".

## geothermal

- Record: `geo|therm|al` = geo- + therm + -al; literal "earth + heat + relating to"; definition "using the heat that is inside the earth"
- Reference: MorphoLex word-part data : geo- "earth" + thermal; see *thermal* and *geology*.

## gesture

- Record: `gest|ure` = gest + -ure; literal "carry + result of"; definition "a movement of the hand or head that shows a meaning"
- Reference: Webster's Revised Unabridged Dictionary (1913): LL. gestura mode of action, fr. L. gerere, gestum, to bear, behave, perform, act. See Gest a deed.

## graduate

- Record: `grad|uate` = grad + -ate; literal "step + having"; definition "to finish school, or a person who has finished"
- Reference: Webster's Revised Unabridged Dictionary (1913): LL. graduatus, p. p. of graduare to admit to a degree, fr. L. gradus grade. See Grade, n.

## grateful

- Record: `grate|ful` = grat + -ful; literal "thankful + full of"; definition "feeling thankful"
- Reference: Webster's Revised Unabridged Dictionary (1913): Grate, a. + full; cf. F. gré thanks, good will, fr. L. gratum, neut. of gratus agreeable, grateful. See Grate, a.

## gratitude

- Record: `grat|itude` = grat + -tude; literal "thankful + state of"; definition "a feeling of being thankful"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. gratitude, LL. gratitudo, from gratus agreeable, grateful. See Grate, a.

## habitable

- Record: `habit|able` = habit + -able; literal "live in + able to be"; definition "good enough to live in"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. habitable, L. habitbilis.

## herbivore

- Record: `herb|ivore` = herb + -vore; literal "plant + eater of"; definition "an animal that eats only plants"
- Reference: Etymological Wordnet (from Wiktionary): traced to *herbivorus*.

## humanity

- Record: `human|ity` = hum + -ity; literal "human + state of"; definition "all people, or kindness toward others"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. humanitas: cf. F. humanité. See Human.

## hydrogen

- Record: `hydro|gen` = hydro- + gen; literal "water + birth"; definition "the lightest gas, which joins with oxygen to make water"
- Reference: Online Etymology Dictionary, [hydrogen](https://www.etymonline.com/word/hydrogen): Greek hydr- "water" + French -gène "producing"; it forms water when it burns.

## ignition

- Record: `ign|ition` = ign + -ion; literal "fire + act of"; definition "the system that starts a car's engine"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *ignite*): L. ignitus, p.p. of ignire to ignite, fr. ignis fire. See Igneous.

## illegal

- Record: `il|leg|al` = in- + leg + -al; literal "not + law + relating to"; definition "not allowed by the law"
- Reference: Webster's Revised Unabridged Dictionary (1913): Pref. il- not + legal: cf. F. illégal.

## illegible

- Record: `il|leg|ible` = in- + lect + -ible; literal "not + read + able to be"; definition "written too badly to read"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *legible*): L. legibilis, fr. legere to read: cf. OF. legible. See Legend.

## immense

- Record: `im|mense` = in- + mens; literal "not + measure"; definition "extremely large"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. immensus; pref. im- not + mensus, p. p. of metiri to measure: cf. F. immense. See Measure.

## immerse

- Record: `im|merse` = in- + merg; literal "into + plunge"; definition "to put something completely into a liquid"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. immersus, p. p. of immergere. See Immerge.

## immigrant

- Record: `im|migr|ant` = in- + migr + -ant; literal "into + move + one who"; definition "a person who comes to live in a new country"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. immigrans, p. pr. of immigrare to go into: cf. F. immigrant. See Immigrate.

## immigrate

- Record: `im|migr|ate` = in- + migr + -ate; literal "into + move + to make"; definition "to come into a new country to live"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. immigrare, immigratum, to immigrate; pref. im- in + migrare to migrate. See Migrate.

## immune

- Record: `im|mune` = in- + mun; literal "not + duty"; definition "protected from getting a disease"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *immunity*): L. immunitas, fr. immunis free from a public service; pref. im- not + munis complaisant, obliging, cf. munus service, duty: cf. F. immunité. See Common, and cf. Mean, a.

## immunity

- Record: `im|mun|ity` = in- + mun + -ity; literal "not + duty + state of"; definition "protection from getting a disease"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. immunitas, fr. immunis free from a public service; pref. im- not + munis complaisant, obliging, cf. munus service, duty: cf. F. immunité. See Common, and cf. Mean, a.

## implant

- Record: `im|plant` = in- + plant; literal "into + plant"; definition "to put something into the body in an operation"
- Reference: Webster's Revised Unabridged Dictionary (1913): Pref. im- in + plant: cf. F. implanter.

## imply

- Record: `im|ply` = in- + plic; literal "into + fold"; definition "to suggest something without saying it"
- Reference: Webster's Revised Unabridged Dictionary (1913): From the same source as employ. See Employ, Ply, and cf. Implicate, Apply.

## import

- Record: `im|port` = in- + port; literal "into + carry"; definition "to bring goods in from another country"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. importare to bring in, to occasion, to cause; pref. im- in + portare to bear. Sense 3 comes through F. importer, from the Latin. See Port demeanor.

## impossible

- Record: `im|poss|ible` = in- + pot + -ible; literal "not + able + able to be"; definition "not able to happen or be done"
- Reference: Webster's Revised Unabridged Dictionary (1913): F., fr. L. impossibilis; pref. im- not + possibilis possible. See Possible.

## incisor

- Record: `in|cis|or` = in- + cis + -or; literal "into + cut + that which"; definition "a front tooth used for cutting food"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *incise*): L. incisus, p. p. of incidere to incise: cf. F. inciser. See Incide.

## inclusive

- Record: `in|clus|ive` = in- + clud + -ive; literal "in + shut + tending to"; definition "open to everyone"
- Reference: MorphoLex word-part data ({<in<(clude)}>ive>): *include* + *-ive*; see *include*.

## indent

- Record: `in|dent` = in- + dent; literal "into + tooth"; definition "to start a line of writing farther in"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. endenten to notch, fit in, OF. endenter, LL. indentare, fr. L. in + dens, dentis, tooth. See Tooth, and cf. Indenture.

## infectious

- Record: `in|fect|ious` = in- + fac + -ous; literal "into + make + full of"; definition "easily passed from one person to another"
- Reference: MorphoLex word-part data ({<in<(fect)}>ious>): *infect* + *-ious*; see *infection*.

## infinity

- Record: `in|fin|ity` = in- + fin + -ity; literal "not + end + quality of"; definition "something that goes on forever"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. infinitas; pref. in- not + finis boundary, limit, end: cf. F. infinité. See Finite.

## informal

- Record: `in|form|al` = in- + form + -al; literal "not + shape + relating to"; definition "relaxed and friendly, not official"
- Reference: Webster's Revised Unabridged Dictionary (1913): Pref. in- not + formal.

## inhabit

- Record: `in|habit` = in- + habit; literal "in + live in"; definition "to live in a place"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. enhabiten, OF. enhabiter, L. inhabitare; pref. in- in + habitare to dwell. See Habit.

## inhabitant

- Record: `in|habit|ant` = in- + habit + -ant; literal "in + live in + one who"; definition "a person or animal that lives in a place"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. inhabitans, -antis, p. pr. of inhabitare.

## innovation

- Record: `in|nov|ation` = in- + nov + -ion; literal "into + new + act of"; definition "a new idea, tool or way of doing things"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. innovatio; cf. F. innovation.

## inquiry

- Record: `in|quir|y` = in- + quir + -y; literal "into + ask + act of"; definition "a question, or a search for facts"
- Reference: Webster's Revised Unabridged Dictionary (1913): See Inquire. Written also enquiry.

## inscribe

- Record: `in|scribe` = in- + scrib; literal "into + write"; definition "to cut or write words on a surface"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. inscribere. See 1st In-, and Scribe.

## insert

- Record: `in|sert` = in- + sert; literal "into + join"; definition "to put something inside something else"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. insertus, p. p. of inserere to insert; pref. in- in + serere to join, connect. See Series.

## instantly

- Record: `in|stant|ly` = in- + stat + -ly; literal "on + stand + in this way"; definition "right away, with no delay"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *instant*): L. instans, -antis, p. pr. of instare to stand upon, to press upon; pref. in- in, on + stare to stand: cf. F. in. See Stand.

## instinct

- Record: `in|stinct` = in- + stinct; literal "in + prick"; definition "something an animal knows how to do without being taught"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. instinctus, p. p. of instinguere to instigate, incite; cf. instigare to instigate. Cf. Instigate, Distinguish.

## institute

- Record: `in|stitute` = in- + stat; literal "in + stand"; definition "a place set up for study or research"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. institutus, p. p. of instituere to place in, to institute, to instruct; pref. in- in + statuere to cause to stand, to set. See Statute.

## instruct

- Record: `in|struct` = in- + struct; literal "into + build"; definition "to teach someone or tell them what to do"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. instructus, p. p. of instruere to furnish, provide, construct, instruct; pref. in- in, struere. See Structure.

## interact

- Record: `inter|act` = inter- + act; literal "between + do"; definition "to talk to or work with one another"
- Reference: Webster's Revised Unabridged Dictionary (1913): Pref. inter- + act. Cf. Entr'acte.

## interaction

- Record: `inter|act|ion` = inter- + act + -ion; literal "between + do + act of"; definition "talking or working with one another"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *interact*): Pref. inter- + act. Cf. Entr'acte.

## interactive

- Record: `inter|act|ive` = inter- + act + -ive; literal "between + do + tending to"; definition "letting you and a computer or person respond to each other"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *interact*): Pref. inter- + act. Cf. Entr'acte.

## interjection

- Record: `inter|ject|ion` = inter- + ject + -ion; literal "between + throw + act of"; definition "a short word such as Wow! or Ouch! that shows feeling"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. interjectio: cf. F. interjection. See Interject.

## intermediate

- Record: `inter|medi|ate` = inter- + med + -ate; literal "between + middle + having"; definition "in the middle between beginner and advanced"
- Reference: Webster's Revised Unabridged Dictionary (1913): Pref. inter- + mediate: cf. F. intermédiat.

## international

- Record: `inter|nation|al` = inter- + nat + -al; literal "between + born + relating to"; definition "to do with two or more countries"
- Reference: Webster's Revised Unabridged Dictionary (1913): Pref. inter- + national: cf. F. international.

## intersect

- Record: `inter|sect` = inter- + sect; literal "between + cut"; definition "to cross or meet at a point"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. intersectus, p. p. of intersecare to intersect; inter + secare to cut. See Section.

## intersection

- Record: `inter|sect|ion` = inter- + sect + -ion; literal "between + cut + act of"; definition "a place where roads or lines cross"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. intersectio: cf. F. intersection.

## introduce

- Record: `intro|duce` = intro- + duc; literal "inward + lead"; definition "to help people meet for the first time"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. introducere, introductum; intro within + ducere to lead. See Intro-, and Duke.

## introduction

- Record: `intro|duct|ion` = intro- + duc + -ion; literal "inward + lead + act of"; definition "the first part of a book, or the act of helping people meet"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. introductio: cf. F. introduction. See Introduce.

## introspection

- Record: `intro|spect|ion` = intro- + spec + -ion; literal "inward + look + act of"; definition "thinking about your own thoughts and feelings"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *introspect*): L. introspectus, p. p. introspicere to look into; intro within + specere to look. See Spy.

## introvert

- Record: `intro|vert` = intro- + vert; literal "inward + turn"; definition "a person who gets energy from quiet time alone more than from being with lots of people"
- Reference: Webster's Revised Unabridged Dictionary (1913): Pref. intro- + L. vertere, versum, to turn.

## inventor

- Record: `in|vent|or` = in- + ven + -or; literal "into + come + one who"; definition "a person who makes something that never existed before"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *invent*): L. inventus, p. p. of invenire to come upon, to find, invent; pref. in- in + venire to come, akin to E. come: cf. F. inventer. See Come.

## invest

- Record: `in|vest` = in- + vest; literal "into + clothes"; definition "to put in money or time to get more back later"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. investire, investitum; pref. in- in + vestire to clothe, fr. vestis clothing: cf. F. investir. See Vest.

## investment

- Record: `in|vest|ment` = in- + vest + -ment; literal "into + clothes + result of"; definition "money put in to earn more back"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *invest*): L. investire, investitum; pref. in- in + vestire to clothe, fr. vestis clothing: cf. F. investir. See Vest.

## judicial

- Record: `jud|icial` = jud + -al; literal "judge + relating to"; definition "to do with judges and courts of law"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. judicialis, fr. judicium judgment, fr. judex judge: cf. OF. judicial. See Judge.

## juror

- Record: `jur|or` = jur + -or; literal "swear + one who"; definition "a member of a jury in a court"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. jureur one who takes oath, L. jurator a swearer, fr. jurare, jurari, to swear. See Jury, n.

## justice

- Record: `just|ice` = just + -ice; literal "right + state of"; definition "fair treatment under the law"
- Reference: Webster's Revised Unabridged Dictionary (1913): F., fr. L. justitia, fr. justus just. See Just, a.

## justify

- Record: `just|ify` = just + -fy; literal "right + to make"; definition "to give a good reason for something"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. justifier, L. justificare; justus just + - ficare (in comp.) to make. See Just, a., and -fy.

## justly

- Record: `just|ly` = just + -ly; literal "right + in this way"; definition "in a fair and right way"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *just*): F. juste, L. justus, fr. jus right, law, justice; orig., that which is fitting; akin to Skr. yu to join. Cf. Injury, Judge, Jury, Giusto.

## kilometer

- Record: `kilo|meter` = kilo- + meter; literal "thousand + measure"; definition "a unit of distance equal to 1,000 meters, a little more than half a mile"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. kilometre. See Kilogram, and Meter.

## language

- Record: `langu|age` = lingu + -age; literal "tongue + result of"; definition "the words people use to speak and write"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. langage, F. langage, fr. L. lingua the tongue, hence speech, language; akin to E. tongue. See Tongue, cf. Lingual.

## lateral

- Record: `later|al` = later + -al; literal "side + relating to"; definition "at, from or toward the side"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. lateralis, fr. latus, lateris, side: cf. F.latéral.

## legal

- Record: `leg|al` = leg + -al; literal "law + relating to"; definition "allowed by the law"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. legalis, fr. lex, legis, law; prob. orig., that which lies or is fixed (cf. L. lectus bed), and if so akin to E. lie, law: cf. F. légal. Cf. Lie to be prostrate, Loyal, Leal.

## legible

- Record: `leg|ible` = lect + -ible; literal "read + able to be"; definition "clear enough to read"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. legibilis, fr. legere to read: cf. OF. legible. See Legend.

## lever

- Record: `lev|er` = lev + -er; literal "lift + that which"; definition "a bar used to lift or move something heavy"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. levour, OF. leveor, prop., a lifter, fr. F. lever to raise, L. levare; akin to levis light in weight, E. levity, and perh. to E. light not heavy: cf. F. levier. Cf. Alleviate, Elevate, ...

## liberty

- Record: `liber|ty` = liber + -ity; literal "free + state of"; definition "the freedom to live, speak and think as you choose"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. liberte, F. liberté, fr. L. libertas, fr. liber free. See Liberal.

## limitless

- Record: `limit|less` = limit + -less; literal "edge + without"; definition "having no end or limit"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *limit*): From L. limes, limitis: cf. F.limite; -or from E. limit, v. See Limit, v. t.

## linguist

- Record: `lingu|ist` = lingu + -ist; literal "tongue + one who"; definition "a person who studies languages"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. lingua tongue, speech, language: cf. F. linguiste.

## literacy

- Record: `liter|acy` = liter + -cy; literal "letter + state of"; definition "being able to read and write"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *literate*): L. litteratus, literatus. See Letter.

## literal

- Record: `liter|al` = liter + -al; literal "letter + relating to"; definition "meaning exactly what the words say"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. litéral, littéral, L. litteralis, literalis, fr. littera, litera, a letter. See Letter.

## literary

- Record: `liter|ary` = liter + -ary; literal "letter + relating to"; definition "to do with books and writing"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. litterarius, literarius,fr. littera, litera, a letter: cf. F. littéraire. See Letter.

## logic

- Record: `log|ic` = log + -ic; literal "reason + relating to"; definition "a clear and sensible way of thinking"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. logike, F. logique, L. logica, logice, Gr. Legend.

## longitude

- Record: `long|itude` = long + -tude; literal "long + state of"; definition "distance east or west on a map, measured in degrees"
- Reference: Online Etymology Dictionary, [longitude](https://www.etymonline.com/word/longitude): Latin longitudo "length", from longus "long".

## magnify

- Record: `magn|ify` = magn + -fy; literal "large + to make"; definition "to make something look bigger"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. magnifien, F. magnifier, L. magnificare. See Magnific.

## magnitude

- Record: `magn|itude` = magn + -tude; literal "great + state of"; definition "how big or strong something is"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. magnitudo, from magnus great. See Master, and cf. Maxim.

## malice

- Record: `mal|ice` = mal + -ice; literal "bad + state of"; definition "the wish to hurt someone"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. malice, fr. L. malitia, from malus bad, ill, evil, prob. orig., dirty, black; cf. Gr. mala dirt. Cf. Mauger.

## marine

- Record: `mar|ine` = mar + -ine; literal "sea + relating to"; definition "living in the sea or to do with the sea"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. marinus, fr. mare the sea: cf. F. marin. See Mere a pool.

## mechanic

- Record: `mechan|ic` = mechan + -ic; literal "machine + one who"; definition "a person who fixes machines"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. mécanique, L. mechanicus, Gr. Machine.

## medical

- Record: `medic|al` = medic + -al; literal "heal + relating to"; definition "to do with doctors and medicine"
- Reference: Webster's Revised Unabridged Dictionary (1913): LL. medicalis, L. medicus belonging to healing, fr. mederi to heal; cf. Zend madha medical science, wisdom, gr. mind: cf. F. médical.

## medication

- Record: `medic|ation` = medic + -ion; literal "heal + act of"; definition "medicine taken for an illness"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. medicatio: cf. F. médication.

## medicine

- Record: `medic|ine` = medic + -ine; literal "heal + relating to"; definition "something you take to feel better when you are ill"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. medicina (sc. ars), fr. medicinus medical, fr. medicus: cf. F. médecine. See Medical.

## medium

- Record: `med|ium` = med + -um; literal "middle + thing"; definition "in the middle between small and large"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. medium the middle, fr. medius middle. See Mid, and cf. Medius.

## memorial

- Record: `memor|ial` = memor + -al; literal "remember + relating to"; definition "something built to help people remember a person or event"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. mémorial, L. memorialis, fr. memoria. See Memory.

## memorize

- Record: `memor|ize` = memor + -ize; literal "remember + to make"; definition "to learn something so you know it by heart"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *memory*): OE. memorie, OF. memoire, memorie, F. mémoire, L. memoria, fr. memor mindful; cf. mora delay. Cf. Demur, Martyr, Memoir, Remember.

## memory

- Record: `memor|y` = memor + -y; literal "remember + state of"; definition "the power to remember things"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. memorie, OF. memoire, memorie, F. mémoire, L. memoria, fr. memor mindful; cf. mora delay. Cf. Demur, Martyr, Memoir, Remember.

## mental

- Record: `ment|al` = ment + -al; literal "mind + relating to"; definition "done in the mind or having to do with the mind, as in mental math"
- Reference: Webster's Revised Unabridged Dictionary (1913): F., fr. L. mentalis, fr. mens, mentis, the mind; akin to E. mind. See Mind.

## metric

- Record: `metr|ic` = meter + -ic; literal "measure + relating to"; definition "to do with the system of meters and grams"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. metricus, Gr. métrique. See Meter rhythm.

## microphone

- Record: `micro|phone` = micro- + phon; literal "very small + sound"; definition "a tool that picks up sound to make it louder or record it"
- Reference: Online Etymology Dictionary, [microphone](https://www.etymonline.com/word/microphone): micro- "small" + phōnē "sound".

## microscope

- Record: `micro|scope` = micro- + scop; literal "very small + look"; definition "a tool that makes tiny things look bigger"
- Reference: Webster's Revised Unabridged Dictionary (1913): Micro- + -scope.

## microscopic

- Record: `micro|scop|ic` = micro- + scop + -ic; literal "very small + look + relating to"; definition "too small to see without a microscope"
- Reference: MorphoLex word-part data ({<micro<(scope)}>ic>): *microscope* + *-ic*; see *microscope*.

## migrant

- Record: `migr|ant` = migr + -ant; literal "move + one who"; definition "a person or animal that moves from place to place"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. migrans, p. pr. of migrare. See Migrate.

## migrate

- Record: `migr|ate` = migr + -ate; literal "move + to make"; definition "to move from one place to another, as birds do each season"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. migratus, p. p. of migrare to migrate, transfer.

## migration

- Record: `migr|ation` = migr + -ion; literal "move + act of"; definition "the movement of animals or people from one place to another"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. migratio: cf. F. migration.

## minimal

- Record: `minim|al` = min + -al; literal "small + relating to"; definition "very small in amount"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *minim*): F. minime, L. minimus the least, smallest, a superl. of minor: cf. It. minima a note in music. See Minor, and cf. Minimum.

## minimize

- Record: `minim|ize` = min + -ize; literal "small + to make"; definition "to make something as small as possible"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *minim*): F. minime, L. minimus the least, smallest, a superl. of minor: cf. It. minima a note in music. See Minor, and cf. Minimum.

## minimum

- Record: `minim|um` = min + -um; literal "small + thing"; definition "the smallest amount that is possible or allowed"
- Reference: Webster's Revised Unabridged Dictionary (1913): L., fr. minimus. See Minim.

## mirage

- Record: `mir|age` = mir + -age; literal "wonder + result of"; definition "something you seem to see in hot places that is not really there"
- Reference: Webster's Revised Unabridged Dictionary (1913): F., fr. mirer to look at carefully, to aim, se mirer to look at one's self in a glass, to reflect, to be reflected, LL. mirare to look at. See Mirror.

## misplace

- Record: `mis|place` = mis- + plac; literal "wrongly + place"; definition "to lose something by putting it in the wrong place"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *place*): F., fr. L. platea a street, an area, a courtyard, from Gr. platei^a a street, properly fem. of platys, flat, broad; akin to Skr. prsthu, Lith. platus. Cf. Flawn, Piazza, Plate, Plaza.

## misuse

- Record: `mis|use` = mis- + us; literal "wrongly + use"; definition "to use something badly or for the wrong purpose"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. mésuser. See Mis-, prefix from French, and Use.

## moderate

- Record: `moder|ate` = mod + -ate; literal "measure + having"; definition "not too much and not too little"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. moderatus, p.p. of moderate, moderati, to moderate, regulate, control, fr. modus measure. See Mode.

## monitor

- Record: `monit|or` = mon + -or; literal "warn + one who"; definition "a screen that shows information; also, a person or device that keeps watch over something"
- Reference: Webster's Revised Unabridged Dictionary (1913): L., fr. monere. See Monition, and cf. Mentor.

## monologue

- Record: `mono|logue` = mono- + log; literal "one + word"; definition "a long speech by one person"
- Reference: Online Etymology Dictionary, [monologue](https://www.etymonline.com/word/monologue): Greek monos "single, alone" + logos "speech, word".

## monument

- Record: `monu|ment` = mon + -ment; literal "remind + result of"; definition "something built to remind people of a person or event"
- Reference: Webster's Revised Unabridged Dictionary (1913): F., fr. L. monumentum, fr. monere to remind, admonish. See Monition, and cf. Moniment.

## multilingual

- Record: `multi|lingu|al` = multi- + lingu + -al; literal "many + tongue + relating to"; definition "able to speak many languages"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *lingual*): L. lingua tongue: cf. F. lingual. See Tongue, and cf. Language.

## multiplication

- Record: `multi|plic|ation` = multi- + plic + -ion; literal "many + fold + act of"; definition "the math of finding the total of equal groups, as in 3 × 4 = 12"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. multiplicatio: cf. F. multiplication. See Multiply.

## multiply

- Record: `multi|ply` = multi- + plic; literal "many + fold"; definition "to find the total of equal groups, as in 3 × 4 = 12; also, to grow greatly in number"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. multiplier, L. multiplicare, fr. multiplex manifold. See Multitude, Complex.

## multitude

- Record: `mult|itude` = mult + -tude; literal "many + state of"; definition "a very large number of people or things"
- Reference: Online Etymology Dictionary, [multitude](https://www.etymonline.com/word/multitude): Latin multus "many, much" + -tudo.

## national

- Record: `nation|al` = nat + -al; literal "born + relating to"; definition "to do with a whole country"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *nation*): F. nation, L. natio nation, race, orig., a being born, fr. natus, p.p. of nasci, to be born, for gnatus, gnaci, from the same root as E. kin. *44. See Kin kindred, and cf. Cognate, Natal, ...

## natural

- Record: `natur|al` = nat + -al; literal "born + relating to"; definition "made by nature, not by people"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. naturel, F. naturel, fr. L. naturalis, fr. natura. See Nature.

## nautical

- Record: `naut|ical` = naut + -al; literal "sailor + relating to"; definition "to do with ships, sailors and the sea"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. nauticus, Gr. nautique. See Nave of a church.

## navigate

- Record: `nav|igate` = nav + -ate; literal "ship + to make"; definition "to find the way when traveling"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. navigatus, p.p. of navigare, v.t. & i.; navis ship + agere to move, direct. See Nave, and Agent.

## nonfiction

- Record: `non|fict|ion` = non- + fict + -ion; literal "not + shape + act of"; definition "writing about real people and events"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *fiction*): F. fiction, L. fictio, fr. fingere, fictum to form, shape, invent, feign. See Feign.

## nonverbal

- Record: `non|verb|al` = non- + verb + -al; literal "not + word + relating to"; definition "using looks, gestures or sounds instead of words"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *verbal*): F., fr. L. verbalis. See Verb.

## nonviolent

- Record: `non|viol|ent` = non- + viol + -ent; literal "not + force + being"; definition "peaceful; not hurting anyone, even when trying to change something"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *violent*): Cf. F. violenter.

## normal

- Record: `norm|al` = norm + -al; literal "rule + relating to"; definition "usual and ordinary"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. normalis, fr. norma rule, pattern, carpenter's square; prob. akin to noscere to know; cf. Gr. normal. See Known, and cf. Abnormal, Enormous.

## notable

- Record: `not|able` = not + -able; literal "mark + able to be"; definition "important enough to be noticed"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. notable, L. notabilis, fr. notare to mark, nota mark, note. See 5th Note.

## notice

- Record: `not|ice` = not + -ice; literal "know + act of"; definition "to see something, or a sign that tells people something"
- Reference: Webster's Revised Unabridged Dictionary (1913): F., fr. L. notitia a being known, knowledge, fr. noscere, notum, to know. See Know.

## notify

- Record: `not|ify` = not + -fy; literal "know + to make"; definition "to tell someone about something officially"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. notifier, L. notificare; notus known (p. p. of noscere to known) + -ficare (in comp.) to make. See Know, and -fy.

## numeral

- Record: `numer|al` = numer + -al; literal "number + relating to"; definition "a sign that stands for a number, such as 7 or VII"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. numeralis, fr. numerus number: cf. F. numéral. See Number, n.

## numerator

- Record: `numer|ator` = numer + -or; literal "number + that which"; definition "the top number in a fraction"
- Reference: Online Etymology Dictionary, [numerator](https://www.etymonline.com/word/numerator): from numerus "a number", with an agent suffix.

## numerical

- Record: `numer|ical` = numer + -al; literal "number + relating to"; definition "shown or written in numbers, such as a score of 95"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *number*): OE. nombre, F. nombre, L. numerus; akin to Gr. Numb, Nomad, and cf. Numerate, Numero, Numerous.

## nutrient

- Record: `nutri|ent` = nutr + -ent; literal "feed + that which"; definition "something in food that helps living things grow"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. nutriens, p. pr. of nutrire. See Nourish.

## nutrition

- Record: `nutr|ition` = nutr + -ion; literal "feed + act of"; definition "the food your body needs to grow and stay healthy"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *nutritious*): L. nutricius, nutritius, from nutrix, -icis, a nurse, nutrire to nourish. See Nurse, Nourish.

## observatory

- Record: `ob|serv|atory` = ob- + serv + -ory; literal "toward + watch + place for"; definition "a building where people study stars and planets"
- Reference: Online Etymology Dictionary, [observatory](https://www.etymonline.com/word/observatory): Latin ob- + servare "to watch, keep safe".

## observer

- Record: `ob|serv|er` = ob- + serv + -er; literal "toward + watch + one who"; definition "a person who watches something"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *observe*): L.observare, observatum; ob (see Ob-) + servare to save, preserve, keep, heed, observe: cf.F. observer. See Serve.

## obvious

- Record: `ob|vi|ous` = ob- + via + -ous; literal "against + way + having"; definition "easy to see or understand"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. obvius; ob (see Ob-) + via way. See Voyage.

## omnivore

- Record: `omn|ivore` = omni + -vore; literal "all + eater of"; definition "an animal that eats both plants and meat"
- Reference: Online Etymology Dictionary, [omnivore](https://www.etymonline.com/word/omnivore): formed from omnivorous on the model of carnivore.

## option

- Record: `opt|ion` = opt + -ion; literal "choose + act of"; definition "something you can choose"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. optio; akin to optare to choose, wish, optimus best, and perh. to E. apt: cf. F. option.

## oral

- Record: `or|al` = or + -al; literal "mouth + relating to"; definition "spoken, or to do with the mouth"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. os, oris, the mouth, akin to Skr. as. Cf. Adore, Orison, Usher.

## orderly

- Record: `order|ly` = ordin + -ly; literal "order + in this way"; definition "neat and well arranged"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *order*): OE. ordre, F. ordre, fr. L. ordo, ordinis. Cf. Ordain, Ordinal.

## pacify

- Record: `pac|ify` = pac + -fy; literal "peace + to make"; definition "to make someone calm and quiet"
- Reference: Online Etymology Dictionary, [pacify](https://www.etymonline.com/word/pacify): Latin pacificare "to make peace", from pax "peace".

## partial

- Record: `part|ial` = part + -al; literal "share + relating to"; definition "not complete"
- Reference: Webster's Revised Unabridged Dictionary (1913): F., fr. LL. partials, fr. L. pars, gen. partis, a part; cf. (for sense 1) F. partiel. See Part, n.

## partly

- Record: `part|ly` = part + -ly; literal "share + in this way"; definition "to some degree, but not completely"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *part*): F. part, L. pars, gen. partis; cf. parere to bring forth, produce. Cf. Parent, Depart, Parcel, Partner, Party, Portion.

## pathetic

- Record: `path|etic` = path + -ic; literal "feeling + relating to"; definition "making you feel pity"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. patheticus, Gr. pathétique. See Pathos.

## perceive

- Record: `per|ceive` = per- + cap; literal "through + take"; definition "to notice or understand something"
- Reference: Webster's Revised Unabridged Dictionary (1913): OF. percevoir, perceveir, L. percipere, perceptum; per (see Per-) + capere to take, receive. See Capacious, and cf. Perception.

## perfectly

- Record: `per|fect|ly` = per- + fac + -ly; literal "through + make + in this way"; definition "without any mistake"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *perfect*): OE. parfit, OF. parfit, parfet, parfait, F. parfait, L. perfectus, p.p. of perficere to carry to the end, to perform, finish, perfect; per (see Per-) + facere to make, do. See Fact.

## perimeter

- Record: `peri|meter` = peri- + meter; literal "around + measure"; definition "the distance around the outside of a shape"
- Reference: Online Etymology Dictionary, [perimeter](https://www.etymonline.com/word/perimeter): peri- "around, about" + metron "measure".

## periscope

- Record: `peri|scope` = peri- + scop; literal "around + look"; definition "a tube with mirrors for seeing over or around things"
- Reference: Webster's Revised Unabridged Dictionary (1913): Pref. peri- + -scope.

## persuade

- Record: `per|suade` = per- + suad; literal "through + urge"; definition "to get someone to agree or do something"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. persuadere, persuasum; per + suadere to advise, persuade: cf. F. persuader. See Per-, and Suasion.

## persuasive

- Record: `per|suas|ive` = per- + suad + -ive; literal "through + urge + tending to"; definition "good at getting people to agree"
- Reference: Etymological Wordnet (from Wiktionary): traced to *persuasivus*.

## photograph

- Record: `photo|graph` = photo- + graph; literal "light + draw"; definition "a picture made with a camera"
- Reference: Webster's Revised Unabridged Dictionary (1913): Photo- + -graph.

## photographer

- Record: `photo|graph|er` = photo- + graph + -er; literal "light + draw + one who"; definition "a person who takes pictures with a camera"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *photograph*): Photo- + -graph.

## photography

- Record: `photo|graph|y` = photo- + graph + -y; literal "light + draw + act of"; definition "the art of taking pictures with a camera"
- Reference: Webster's Revised Unabridged Dictionary (1913): Photo- + -graphy: cf. F. photographie.

## placement

- Record: `place|ment` = plac + -ment; literal "spot + result of"; definition "where something is put"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *place*): F., fr. L. platea a street, an area, a courtyard, from Gr. platei^a a street, properly fem. of platys, flat, broad; akin to Skr. prsthu, Lith. platus. Cf. Flawn, Piazza, Plate, Plaza.

## polygon

- Record: `poly|gon` = poly- + gon; literal "many + angle"; definition "a flat shape with three or more straight sides"
- Reference: Online Etymology Dictionary, [polygon](https://www.etymonline.com/word/polygon): Greek polys "many" + -gōnos "angled".

## polyphonic

- Record: `poly|phon|ic` = poly- + phon + -ic; literal "many + sound + relating to"; definition "having many sounds playing at once"
- Reference: Online Etymology Dictionary, [polyphonic](https://www.etymonline.com/word/polyphonic): Greek polys "many" + phōnē "voice, sound".

## popular

- Record: `popul|ar` = popul + -al; literal "people + relating to"; definition "liked by many people"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. popularis, fr. populus people: cf. F. populaire. See People.

## population

- Record: `popul|ation` = popul + -ion; literal "people + state of"; definition "all the people who live in a place"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. populatio: cf. F. population.

## possible

- Record: `poss|ible` = pot + -ible; literal "able + able to be"; definition "able to happen or be done"
- Reference: Webster's Revised Unabridged Dictionary (1913): F., fr. L. possibilis, fr. posse to be able, to have power; potis able, capable + esse to be. See Potent, Am, and cf. Host a landlord.

## postscript

- Record: `post|script` = post- + scrib; literal "after + write"; definition "a note added after the end of a letter"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. postscriptus, (assumed) p. p. of postscribere to write after; post after + scribere to write: cf. F. postscriptum. See Post-, and Scribe.

## precious

- Record: `preci|ous` = prec + -ous; literal "price + having"; definition "worth a lot, or loved very much"
- Reference: Webster's Revised Unabridged Dictionary (1913): OF. precious, precius, precios, F. précieux, L. pretiosus, fr. pretium price, worth, value. See Price.

## prediction

- Record: `pre|dict|ion` = pre- + dict + -ion; literal "before + say + act of"; definition "a statement about what will happen later"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. praedictio: cf. F. prédiction.

## preference

- Record: `pre|fer|ence` = pre- + fer + -ence; literal "before + carry + state of"; definition "something you like more than something else"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *prefer*): F. préférer, L. praeferre; prae before + ferre to bear or carry. See 1st Bear.

## preparation

- Record: `pre|par|ation` = pre- + par + -ion; literal "before + get ready + act of"; definition "the things you do to get ready"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. préparation, L. praeparatio. See Prepare.

## prepare

- Record: `pre|pare` = pre- + par; literal "before + get ready"; definition "to make something ready"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. préparer, L. praeparare; prae before + parare to make ready. See Pare.

## prevention

- Record: `pre|vent|ion` = pre- + ven + -ion; literal "before + come + act of"; definition "stopping something before it happens"
- Reference: Webster's Revised Unabridged Dictionary (1913): Cf. F. prévention.

## previous

- Record: `pre|vi|ous` = pre- + via + -ous; literal "before + way + having"; definition "happening before now"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. praevius going before, leading the way; prae before + via the way. See Voyage.

## privacy

- Record: `priv|acy` = priv + -cy; literal "separate + state of"; definition "being alone and not watched or disturbed"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *private*): L. privatus apart from the state, peculiar to an individual, private, properly p. p. of privare to bereave, deprive, originally, to separate, fr. privus single, private, perhaps originally, ...

## program

- Record: `pro|gram` = pro- + gram; literal "forward + written"; definition "a set of instructions for a computer, or a show"
- Reference: Etymological Wordnet (from Wiktionary): traced to *programma*.

## programmer

- Record: `pro|gramm|er` = pro- + gram + -er; literal "forward + written + one who"; definition "a person who writes instructions for computers"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *programme*): L. programma a public proclamation, manifesto, Gr. programme. See Graphic.

## progression

- Record: `pro|gress|ion` = pro- + grad + -ion; literal "forward + step + act of"; definition "moving forward step by step"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. progressio: cf. F. progression.

## progressive

- Record: `pro|gress|ive` = pro- + grad + -ive; literal "forward + step + tending to"; definition "moving forward or getting better step by step"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *progress*): L. progressus, from progredi, p. p. progressus, to go forth or forward; pro forward + gradi to step, go: cf. F. progrès. See Grade.

## projectile

- Record: `pro|ject|ile` = pro- + ject + -ile; literal "forward + throw + able to be"; definition "an object that is thrown or shot through the air"
- Reference: Online Etymology Dictionary, [projectile](https://www.etymonline.com/word/projectile): pro- "forward" + iacere "to throw" + -ile (ability or capacity).

## projector

- Record: `pro|ject|or` = pro- + ject + -or; literal "forward + throw + that which"; definition "a machine that shines pictures onto a screen"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *project*): OF. project, F. projet, fr. L. projectus, p. p. of projicere to project; pro forward + jacere to throw. See Jet a shooting forth, and cf. Projet.

## prologue

- Record: `pro|logue` = pro- + log; literal "forward + word"; definition "an opening part of a book or play"
- Reference: Webster's Revised Unabridged Dictionary (1913): F., fr. L. prologus, fr. Gr. Logic.

## propel

- Record: `pro|pel` = pro- + pel; literal "forward + drive"; definition "to push something forward"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. propellere, propulsum; pro forward + pellere to drive. See Pulse a beating.

## propeller

- Record: `pro|pell|er` = pro- + pel + -er; literal "forward + drive + that which"; definition "a set of spinning blades that moves a boat or plane"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *propel*): L. propellere, propulsum; pro forward + pellere to drive. See Pulse a beating.

## protect

- Record: `pro|tect` = pro- + tect; literal "forward + cover"; definition "to keep someone or something safe"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. protectus, p. p. of protegere, literally, to cover in front; pro before + tegere to cover. See Tegument.

## protection

- Record: `pro|tect|ion` = pro- + tect + -ion; literal "forward + cover + act of"; definition "keeping someone or something safe"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. protectio: cf. F. protection.

## protective

- Record: `pro|tect|ive` = pro- + tect + -ive; literal "forward + cover + tending to"; definition "keeping someone or something safe"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *protect*): L. protectus, p. p. of protegere, literally, to cover in front; pro before + tegere to cover. See Tegument.

## protector

- Record: `pro|tect|or` = pro- + tect + -or; literal "forward + cover + one who"; definition "a person or thing that keeps others safe"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *protect*): L. protectus, p. p. of protegere, literally, to cover in front; pro before + tegere to cover. See Tegument.

## protest

- Record: `pro|test` = pro- + test; literal "forward + witness"; definition "to show that you strongly disagree"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. protester, L. protestari, pro before + testari to be a witness, testis a witness. See Testify.

## protractor

- Record: `pro|tract|or` = pro- + tract + -or; literal "forward + drag + that which"; definition "a tool for measuring and drawing angles"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *protract*): L. protractus, p. p. of protrahere to forth, protract; pro forward + trahere to draw. See Portrait, Portray.

## public

- Record: `publ|ic` = popul + -ic; literal "people + relating to"; definition "open to everyone"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. publicus, poblicus, fr. populus people: cf. F. public. See People.

## punctual

- Record: `punct|ual` = punct + -al; literal "point + relating to"; definition "arriving at the right time"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. ponctuel (cf. Sp.puntual, It. puntuale), from L. punctum point. See Point.

## punctuate

- Record: `punct|uate` = punct + -ate; literal "point + to make"; definition "to add marks such as periods and commas to writing"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *punctual*): F. ponctuel (cf. Sp.puntual, It. puntuale), from L. punctum point. See Point.

## punctuation

- Record: `punct|uation` = punct + -ion; literal "point + act of"; definition "the marks used in writing, such as periods and commas"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *punctuate*): Cf. F. ponctuer. See Punctual.

## pursue

- Record: `pur|sue` = pro- + sequ; literal "forward + follow"; definition "to chase or follow something in order to get it"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. pursuen, porsuen, OF. porsivre, poursuivre, poursuir, F. poursuivre, fr. L. prosequi; pro forward + sequi to follow. See Sue, and cf. Prosecute, Pursuivant.

## quietly

- Record: `quiet|ly` = quiet + -ly; literal "rest + in this way"; definition "without making much noise"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *quiet*): L. quietus, p. p. pf quiescere to rest, keep quiet; akin to quies rest, and prob. to E. while, n. See While, and cf. Coy, a., Quiesce, Quietus, Quit, a., Quite, Requiem.

## radiate

- Record: `radi|ate` = radi + -ate; literal "ray + to make"; definition "to send out light or heat"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. radiatus, p. p. of radiare to furnish with spokes or rays, to radiate, fr. radius. See Radius, Ray a divergent line.

## radiation

- Record: `radi|ation` = radi + -ion; literal "ray + act of"; definition "energy sent out as rays, such as light or X-rays"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. radiatio: cf. F. radiation.

## radiator

- Record: `radi|ator` = radi + -or; literal "ray + that which"; definition "a metal heater that warms a room"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *radiate*): L. radiatus, p. p. of radiare to furnish with spokes or rays, to radiate, fr. radius. See Radius, Ray a divergent line.

## react

- Record: `re|act` = re- + act; literal "back + do"; definition "to act because of something that happened"
- Reference: Online Etymology Dictionary, [react](https://www.etymonline.com/word/react): re- "back" + act.

## reaction

- Record: `re|act|ion` = re- + act + -ion; literal "back + do + act of"; definition "what you do or feel because of something else"
- Reference: Webster's Revised Unabridged Dictionary (1913): Cf. F. réaction.

## realism

- Record: `real|ism` = real + -ism; literal "true + belief in"; definition "showing things in art or stories as they really are"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *real*): Sp., fr. real royal, L. regalis. See Regal, and cf. Ree a coin.

## realist

- Record: `real|ist` = real + -ist; literal "true + one who"; definition "a person who sees things as they really are"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *real*): Sp., fr. real royal, L. regalis. See Regal, and cf. Ree a coin.

## reality

- Record: `real|ity` = real + -ity; literal "true + state of"; definition "what is true and really exists"
- Reference: Webster's Revised Unabridged Dictionary (1913): Cf. F. réalité, LL. realitas. See 3d Real. and cf. 2d Realty.

## realize

- Record: `real|ize` = real + -ize; literal "true + to make"; definition "to suddenly understand something"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *real*): Sp., fr. real royal, L. regalis. See Regal, and cf. Ree a coin.

## really

- Record: `real|ly` = real + -ly; literal "true + in this way"; definition "truly, or very much"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *real*): Sp., fr. real royal, L. regalis. See Regal, and cf. Ree a coin.

## receive

- Record: `re|ceive` = re- + cap; literal "back + take"; definition "to get something that is given or sent to you"
- Reference: Webster's Revised Unabridged Dictionary (1913): OF. receiver, recevoir, F. recevoir, fr. L. recipere; pref. re- re- + capere to take, seize. See See Capable, Heave, and cf. Receipt, Reception, Recipe.

## reclaim

- Record: `re|claim` = re- + clam; literal "back + shout"; definition "to get back something that was yours"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. réclamer, L. reclamare, reclamatum, to cry out against; pref. re- re- + clamare to call or cry aloud. See Claim.

## recognize

- Record: `re|cogn|ize` = re- + cogn + -ize; literal "again + know + to make"; definition "to know someone or something you have seen before"
- Reference: Webster's Revised Unabridged Dictionary (1913): From Recognizance; see Cognition, and cf. Reconnoiter. Written also recognise.

## recreation

- Record: `re|cre|ation` = re- + cre + -ion; literal "again + make + act of"; definition "fun things you do when you are not working"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. récréation, L. recreatio.

## recycle

- Record: `re|cycle` = re- + cycl; literal "again + circle"; definition "to use something again instead of throwing it away"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *cycle*): F. ycle, LL. cyclus, fr. Gr. cakra wheel, circle. See Wheel.

## refract

- Record: `re|fract` = re- + fract; literal "back + break"; definition "to bend light as it passes through glass or water"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. refractus, p. p. of refringere; pref. re- re- + frangere to break: cf. F. réfracter. SEe FRacture, and cf. Refrain, n.

## refraction

- Record: `re|fract|ion` = re- + fract + -ion; literal "back + break + act of"; definition "the bending of light as it passes through glass or water"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. réfraction.

## refund

- Record: `re|fund` = re- + fus; literal "back + pour"; definition "money given back to you"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. refundere; pref. re- re- + fundere to pour: cf. F. refondre, refonder. See Fuse to melt, and cf. Refound to cast again, 1st Refuse.

## relate

- Record: `re|late` = re- + lat; literal "back + carry"; definition "to connect one thing with another"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. relater to recount, LL. relatare, fr. L. relatus, used as p. p. of referre. See Elate, and cf. Refer.

## relative

- Record: `re|lat|ive` = re- + lat + -ive; literal "back + carry + relating to"; definition "a member of your family"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. relatif, L. relativus. See Relate.

## relieve

- Record: `re|lieve` = re- + lev; literal "back + lift"; definition "to make pain or worry go away"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. releven, F. relever to raise again, discharge, relieve, fr. L. relevare to lift up, raise, make light, relieve; pref. re- re- + levare to raise, fr. levis light. See Levity, and cf. ...

## relocate

- Record: `re|loc|ate` = re- + loc + -ate; literal "again + place + to make"; definition "to move to a new place"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *locate*): L. locatus, p. p. of locare to place, fr. locus place. See Local.

## renovate

- Record: `re|nov|ate` = re- + nov + -ate; literal "again + new + to make"; definition "to repair a building and make it like new"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. renovatus, p. p. of renovare;pref. re- re- + novare to make new, fr. novus new. See New, and Renew.

## repair

- Record: `re|pair` = re- + par; literal "again + get ready"; definition "to fix something that is broken"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. réparer, L. reparare; pref. re- re- + parare to prepare. See Pare, and cf. Reparation.

## repeat

- Record: `re|peat` = re- + pet; literal "again + seek"; definition "to say or do something again"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. répéter, L. repetere; pref. re- re- + petere to fall upon, attack. See Petition.

## repel

- Record: `re|pel` = re- + pel; literal "back + drive"; definition "to push something away"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. repellere, repulsum; pref. re- re- + pellere to drive. See Pulse a beating, and cf. Repulse, Repeal.

## repetition

- Record: `re|petit|ion` = re- + pet + -ion; literal "again + seek + act of"; definition "saying or doing something again and again"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. repetitio: cf. F. répétition. See Repeat.

## replace

- Record: `re|place` = re- + plac; literal "back + spot"; definition "to put something new in the place of another thing"
- Reference: Webster's Revised Unabridged Dictionary (1913): Pref. re- + place: cf. F. replacer.

## reputation

- Record: `re|put|ation` = re- + put + -ion; literal "again + think + act of"; definition "what people think about someone"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. réputation, L. reputatio a reckoning, consideration. See Repute, v. t.

## respectful

- Record: `re|spect|ful` = re- + spec + -ful; literal "back + look + full of"; definition "polite and showing respect"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *respect*): L. respectare, v. intens. from respicere, respectum, to look back, respect; pref. re- re- + specere, spicere, to look, to view: cf. F. respecter. See Spy, and cf. Respite.

## restrict

- Record: `re|strict` = re- + strict; literal "back + tighten"; definition "to put a limit on something"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. restrictus, p. p. of restringere. See Restrain.

## resume

- Record: `re|sume` = re- + sum; literal "again + take"; definition "to begin again after a stop"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. resumere, resumptum; pref. re- re- + sumere to take: cf. F. résumer. See Assume, Redeem.

## retain

- Record: `re|tain` = re- + ten; literal "back + hold"; definition "to keep something"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. retainir, L. retinere; pref. re- re- + tenere to hold, keep. See Tenable, and cf. Rein of a bridle, Retention, Retinue.

## retroactive

- Record: `retro|act|ive` = retro- + act + -ive; literal "backward + do + tending to"; definition "taking effect from a date in the past"
- Reference: Webster's Revised Unabridged Dictionary (1913): Cf. F. rétroactif.

## retrospect

- Record: `retro|spect` = retro- + spec; literal "backward + look"; definition "a look back at the past"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. retrospicere; retro back + specere, spectum, to look. See Spy, and cf. Expect.

## revival

- Record: `re|viv|al` = re- + vit + -al; literal "again + life + act of"; definition "when something becomes popular or active again"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *revive*): F. revivere, L. revivere; pref. re- re- + vivere to live. See Vivid.

## revolve

- Record: `re|volve` = re- + volv; literal "back + roll"; definition "to turn around a center point"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. revolvere, revolutum; pref. re- re- + volvere to roll, turn round. See Voluble, and cf. Revolt, revolution.

## sanitary

- Record: `sanit|ary` = san + -ary; literal "healthy + relating to"; definition "clean and free from germs"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. sanitas health: cf. F. sanitaire. See Sanity.

## sanitize

- Record: `sanit|ize` = san + -ize; literal "healthy + to make"; definition "to clean something so that it has no germs"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *sanity*): L. saniras, from sanus sound, healthy. See Sane.

## secure

- Record: `se|cure` = se- + cur; literal "without + care"; definition "safe and well protected"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. securus; pref. se- without + cura care. See Cure care, and cf. Sure, a.

## segment

- Record: `seg|ment` = sect + -ment; literal "cut + result of"; definition "one of the parts into which something is divided"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. segmentum, fr. secare to cut, cut off: cf. F. segment. See Saw a cutting instrument.

## semicircle

- Record: `semi|circle` = semi- + circ; literal "half + circle"; definition "half of a circle"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *circle*): OE. cercle, F. cercle, fr. L. circulus (Whence also AS. circul), dim. of circus circle, akin to Gr. Circus, Circum- .

## senseless

- Record: `sense|less` = sens + -less; literal "feel + without"; definition "having no meaning or purpose"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *sense*): L. sensus, from sentire, sensum, to perceive, to feel, from the same root as E. send; cf. OHG. sin sense, mind, sinnan to go, to journey, G. sinnen to meditate, to think: cf. F. sens. For ...

## service

- Record: `serv|ice` = serv + -ice; literal "serve + act of"; definition "work done to help others"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. servise, OF. servise, service, F. service, from L. servitium. See Serve.

## similar

- Record: `simil|ar` = simil + -al; literal "like + relating to"; definition "almost the same"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. similaire, fr. L. similis like, similar. See Same, a., and cf. Simulate.

## simulate

- Record: `simul|ate` = simil + -ate; literal "like + to make"; definition "to copy how something looks, feels or works"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. simulatus, p. p. of simulare to simulate; akin to simul at the same time, together, similis like. See Similar, and cf. Dissemble, Semblance.

## simulation

- Record: `simul|ation` = simil + -ion; literal "like + act of"; definition "a model that copies how something real works"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. simulation, L. simulatio.

## simulator

- Record: `simul|ator` = simil + -or; literal "like + that which"; definition "a machine that copies the feel of something, such as flying a plane"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *simulate*): L. simulatus, p. p. of simulare to simulate; akin to simul at the same time, together, similis like. See Similar, and cf. Dissemble, Semblance.

## social

- Record: `soci|al` = soci + -al; literal "companion + relating to"; definition "to do with people living or being together"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. socialis, from socius a companion; akin to sequi to follow: cf. F. social. See Sue to follow.

## society

- Record: `soci|ety` = soci + -ity; literal "companion + state of"; definition "people living together with shared rules"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. societas, fr. socius a companion: cf. F. société. See Social.

## solitude

- Record: `sol|itude` = sol + -tude; literal "alone + state of"; definition "the state of being alone"
- Reference: Webster's Revised Unabridged Dictionary (1913): F., from L. solitudo, solus alone. See Sole, a.

## spectator

- Record: `spect|ator` = spec + -or; literal "look + one who"; definition "a person who watches an event"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. spectator: cf. F. spectateur. See Spectacle.

## spherical

- Record: `spher|ical` = sphere + -al; literal "ball + relating to"; definition "shaped like a ball"
- Reference: Etymological Wordnet (from Wiktionary): traced to *sphericus*.

## submarine

- Record: `sub|mar|ine` = sub- + mar + -ine; literal "under + sea + relating to"; definition "a ship that can travel underwater"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *marine*): L. marinus, fr. mare the sea: cf. F. marin. See Mere a pool.

## submerge

- Record: `sub|merge` = sub- + merg; literal "under + plunge"; definition "to go or put something under water"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. submergere, submersum; sub under + mergere to plunge: cf. F. submerger. See Merge.

## submission

- Record: `sub|miss|ion` = sub- + mit + -ion; literal "under + send + act of"; definition "giving in, or something handed in to be judged"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. submissio a letting down, lowering: cf. F. soumission.

## subscribe

- Record: `sub|scribe` = sub- + scrib; literal "under + write"; definition "to sign up to get something regularly"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. subscribere, subscriptum; sub under + scribere to write: cf. F. souscrire. See Scribe.

## substitute

- Record: `sub|stitute` = sub- + stat; literal "under + stand"; definition "a person or thing that takes the place of another"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. substitutus, p.p. of substituere to put under, put in the place of; sub under + statuere to put, place: cf. F. substitut. See Statute.

## subtract

- Record: `sub|tract` = sub- + tract; literal "under + pull"; definition "to take one number away from another"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. subtractus, p.p. of subtrahere to draw from beneath, withdraw, remove; sub under + trahere to draw. See Trace, v. t., and cf. Substract.

## subtraction

- Record: `sub|tract|ion` = sub- + tract + -ion; literal "under + pull + act of"; definition "taking one number away from another"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. subtractio a drawing back. See Subtract, and cf. Substraction.

## suburb

- Record: `sub|urb` = sub- + urb; literal "under + city"; definition "an area of homes at the edge of a city"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. suburbium; sub under, below, near + urbs a city. See Urban.

## suggest

- Record: `sug|gest` = sub- + gest; literal "under + carry"; definition "to offer an idea for someone to think about"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. suggestus, p.p. of suggerere to put under, furnish, suggest; sub under + gerere to carry, to bring. See Jest.

## suggestion

- Record: `sug|gest|ion` = sub- + gest + -ion; literal "under + carry + act of"; definition "an idea offered for someone to think about"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. suggestion, L. suggestio.

## supersonic

- Record: `super|son|ic` = super- + son + -ic; literal "above + sound + relating to"; definition "faster than the speed of sound"
- Reference: Etymological Wordnet (from Wiktionary): traced to *sonus*, *sono*.

## superstition

- Record: `super|stit|ion` = super- + stat + -ion; literal "above + stand + state of"; definition "a belief in magic, luck or the supernatural"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. superstition, L. superstitio, originally, a standing still over or by a thing; hence, amazement, wonder, dread, especially of the divine or supernatural, fr. superstare to stand over; ...

## supply

- Record: `sup|ply` = sub- + ple; literal "under + fill"; definition "to give what is needed, or an amount ready to use"
- Reference: Webster's Revised Unabridged Dictionary (1913): For older supploy, F. suppléer, OF. also supployer, (assumed) LL. suppletare, from L. supplere, suppletum; sub under + plere to fill, akin to plenus full. See Plenty.

## supporter

- Record: `sup|port|er` = sub- + port + -er; literal "under + carry + one who"; definition "a person who helps or cheers for someone"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *support*): F. supporter, L. supportare to carry on, to convey, in LL., to support, sustain; sub under + portare to carry. See Port demeanor.

## suspect

- Record: `su|spect` = sub- + spec; literal "under + look"; definition "to think someone may be guilty, or a person who may be"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. suspectus, p.p. of suspicere to look up, admire, esteem, to look at secretly or askance, to mistrust; sub under + specere to look: cf. F. suspect suspected, suspicious. See Spy, and cf. ...

## suspense

- Record: `sus|pense` = sub- + pend; literal "under + hang"; definition "worry or excitement about what will happen next"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. suspens, L. suspensus, p.p. of suspendere. See Suspend.

## suspicious

- Record: `su|spic|ious` = sub- + spec + -ous; literal "under + look + full of"; definition "feeling or causing distrust"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. suspecious; cf. L. suspiciosus. See Suspicion.

## symmetry

- Record: `sym|metr|y` = syn- + meter + -y; literal "together + measure + state of"; definition "when two halves match exactly"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. symmetria, Gr. symétrie. See Syn-, and Meter rhythm.

## sympathy

- Record: `sym|path|y` = syn- + path + -y; literal "together + feeling + state of"; definition "a feeling of sorrow for someone else's trouble"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. sympathie, L. sympathia, Gr. Syn-, and Pathos.

## symphony

- Record: `sym|phon|y` = syn- + phon + -y; literal "together + sound + state of"; definition "a long piece of music for an orchestra"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. symphonie (cf. It. sinfonia), L. symphonia, Gr. Phonetic.

## synonym

- Record: `syn|onym` = syn- + nym; literal "together + name"; definition "a word that means the same as another word"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. synonyme, L. synonyma, pl. of synonymum, Gr. Synonymous.

## tactful

- Record: `tact|ful` = tact + -ful; literal "touch + full of"; definition "careful not to hurt someone's feelings"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *tact*): L. tactus a touching, touch, fr. tangere, tactum, to touch: cf. F. tact. See Tangent.

## tactless

- Record: `tact|less` = tact + -less; literal "touch + without"; definition "saying things that hurt feelings without meaning to"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *tact*): L. tactus a touching, touch, fr. tangere, tactum, to touch: cf. F. tact. See Tangent.

## technical

- Record: `techn|ical` = techn + -al; literal "skill + relating to"; definition "to do with machines, science or special skills"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *technic*): See Technical, a.

## telegram

- Record: `tele|gram` = tele- + gram; literal "far + written"; definition "a message sent by electric signals over a wire"
- Reference: Webster's Revised Unabridged Dictionary (1913): Gr. -gram.

## telegraph

- Record: `tele|graph` = tele- + graph; literal "far + write"; definition "an old machine that sent messages along a wire"
- Reference: Webster's Revised Unabridged Dictionary (1913): Gr. toli) + -graph: cf. F. télégraphe. See Graphic.

## telepathy

- Record: `tele|path|y` = tele- + path + -y; literal "far + feeling + state of"; definition "reading another person's thoughts in stories"
- Reference: Online Etymology Dictionary, [telepathy](https://www.etymonline.com/word/telepathy): tele- + -pathy "feeling": "feeling from afar".

## telephone

- Record: `tele|phone` = tele- + phon; literal "far + sound"; definition "a machine that lets you talk to someone far away"
- Reference: Online Etymology Dictionary, [telephone](https://www.etymonline.com/word/telephone): from télé- "far" + phōnē "sound, voice".

## teleport

- Record: `tele|port` = tele- + port; literal "far + carry"; definition "to move someone instantly to a distant place, in stories"
- Reference: Online Etymology Dictionary, [teleport](https://www.etymonline.com/word/teleport): tele- "far" + the ending of transport.

## telescope

- Record: `tele|scope` = tele- + scop; literal "far + look"; definition "a tool that makes far things look closer and bigger"
- Reference: Webster's Revised Unabridged Dictionary (1913): Gr. télescope. See Telegraph, and -scope.

## television

- Record: `tele|vis|ion` = tele- + vid + -ion; literal "far + see + act of"; definition "a machine that shows pictures and sound sent from far away"
- Reference: Online Etymology Dictionary, [television](https://www.etymonline.com/word/television): tele- "far" + vision, from Latin visionem "sight, thing seen".

## tendency

- Record: `tend|ency` = tend + -cy; literal "stretch + state of"; definition "a habit of acting or happening in a particular way"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. tendents, -entis, p.pr. of tendere: cf. F. tendance. See Tend to move.

## terminate

- Record: `termin|ate` = term + -ate; literal "end + to make"; definition "to bring something to an end"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. terminatus, p.p. of terminare. See Term.

## terrarium

- Record: `terr|arium` = terr + -arium; literal "land + place for"; definition "a glass box for growing plants or keeping small animals"
- Reference: Online Etymology Dictionary, [terrarium](https://www.etymonline.com/word/terrarium): Latin terra "land", with -arium taken from aquarium.

## testify

- Record: `test|ify` = test + -fy; literal "witness + to make"; definition "to say in court what you saw or know"
- Reference: Webster's Revised Unabridged Dictionary (1913): OF. testifier, L. testificari; testis a witness + -ficare (in comp.) to make. See -fy, and cf. Attest, Contest, Detest, Protest, Testament.

## texture

- Record: `text|ure` = text + -ure; literal "weave + result of"; definition "the way something feels when you touch it"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. textura, fr. texere, textum, to weave: cf. F. texture. See Text.

## thermal

- Record: `therm|al` = therm + -al; literal "heat + relating to"; definition "relating to heat, or made to keep heat in, like thermal socks"
- Reference: Online Etymology Dictionary, [thermal](https://www.etymonline.com/word/thermal): Greek thermē "heat".

## thermometer

- Record: `thermo|meter` = thermo- + meter; literal "heat + measure"; definition "a tool that measures temperature"
- Reference: Online Etymology Dictionary, [thermometer](https://www.etymonline.com/word/thermometer): Greek thermos "hot" + metron "measure".

## thermostat

- Record: `thermo|stat` = thermo- + stat; literal "heat + stand"; definition "a switch that keeps a room at a set temperature"
- Reference: Online Etymology Dictionary, [thermostat](https://www.etymonline.com/word/thermostat): thermo- "temperature, heat" + -stat "device for stabilizing or regulating".

## tradition

- Record: `tra|dit|ion` = trans- + dit + -ion; literal "across + give + act of"; definition "something people have done for a long time and pass on"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. tradicioun, L. traditio, from tradere to give up, transmit. See Treason, Traitor.

## trajectory

- Record: `tra|ject|ory` = trans- + ject + -ory; literal "across + throw + relating to"; definition "the curved path of something moving through the air"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *traject*): L. trajectus, p. p. of trajicere to throw across; trans across + jacere to throw. See Jet a shooting forth.

## transcribe

- Record: `tran|scribe` = trans- + scrib; literal "across + write"; definition "to write down spoken words"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. transcribere, transcriptum; trans across, over + scribere to write. See Scribe.

## transit

- Record: `trans|it` = trans- + it; literal "across + go"; definition "the act of moving people or things from place to place"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. transitus, from transire to go over: cf. F. transit. See Transient.

## transition

- Record: `trans|it|ion` = trans- + it + -ion; literal "across + go + act of"; definition "a change from one state to another"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. transitio: cf. F. transition. See Transient.

## translate

- Record: `trans|late` = trans- + lat; literal "across + carry"; definition "to change words from one language into another"
- Reference: Webster's Revised Unabridged Dictionary (1913): f. translatus, used as p. p. of transferre to transfer, but from a different root. See Trans-, and Tolerate, and cf. Translation.

## translation

- Record: `trans|lat|ion` = trans- + lat + -ion; literal "across + carry + act of"; definition "words changed from one language into another"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. translation, L. translatio a transferring, translation, version. See Translate, and cf. Tralation.

## translator

- Record: `trans|lat|or` = trans- + lat + -or; literal "across + carry + one who"; definition "a person who changes words from one language into another"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. translator: cf. F. translateur.

## translucent

- Record: `trans|luc|ent` = trans- + luc + -ent; literal "across + light + being"; definition "letting some light through, but not clear"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. translucens, -entis, p. pr. of translucere to shine through; trans across, through = lucere to shine. See Lucid.

## transplant

- Record: `trans|plant` = trans- + plant; literal "across + plant"; definition "to move a plant or body part to a new place"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. transplanter, L. transplantare; trans across, over + plantare to plant. See Plant.

## tremor

- Record: `trem|or` = trem + -or; literal "shake + that which"; definition "a small shaking movement"
- Reference: Webster's Revised Unabridged Dictionary (1913): L., from tremere to tremble. See Tremble, v.

## triangle

- Record: `tri|angle` = tri- + angul; literal "three + corner"; definition "a shape with three sides and three corners"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. triangulum, fr. triangulus triangular; tri- (see Tri-) + angulus angle: cf. F. triangle. See Angle a corner.

## triangular

- Record: `tri|angul|ar` = tri- + angul + -al; literal "three + corner + relating to"; definition "shaped like a triangle"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. triangularis: cf. F. triangulaire.

## tricycle

- Record: `tri|cycle` = tri- + cycl; literal "three + wheel"; definition "a vehicle with three wheels that you pedal"
- Reference: Webster's Revised Unabridged Dictionary (1913): Pref. tri- + cycle as inbicycle.

## trident

- Record: `tri|dent` = tri- + dent; literal "three + tooth"; definition "a spear with three points"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. tridens, -entis; tri- (see Tri-) + dens tooth: cf. F. trident. See Tooth.

## trivial

- Record: `tri|vi|al` = tri- + via + -al; literal "three + road + relating to"; definition "not important"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. trivialis, properly, that is in, or belongs to, the crossroads or public streets; hence, that may be found everywhere, common, fr. trivium a place where three roads meet, a crossroad, ...

## unclear

- Record: `un|clear` = un- + clar; literal "not + clear"; definition "hard to see or understand"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *clear*): OE. cler, cleer, OF. cler, F. clair, fr.L. clarus, clear, broght, loud, distinct, renownwd; perh. akin to L. clamare to call, E. claim. Cf. Chanticleer, Clairvoyant, Claret, Clarufy.

## uncover

- Record: `un|cover` = un- + cover; literal "opposite of + cover"; definition "to take the cover off, or to find out a secret"
- Reference: Webster's Revised Unabridged Dictionary (1913): 1st pref. un- + cover.

## unicycle

- Record: `uni|cycle` = uni- + cycl; literal "one + wheel"; definition "a vehicle with one wheel that you pedal"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *cycle*): F. ycle, LL. cyclus, fr. Gr. cakra wheel, circle. See Wheel.

## uniform

- Record: `uni|form` = uni- + form; literal "one + shape"; definition "special clothes worn by all the members of a group"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. uniformis; unus one + forma from: cf. F. uniforme.

## unison

- Record: `uni|son` = uni- + son; literal "one + sound"; definition "saying or doing something together at the same time"
- Reference: Webster's Revised Unabridged Dictionary (1913): LL. unisonus having the same sound; L. unus one + sonus a sound: cf. F. unisson, It. unisono. See One, and Sound a noise.

## universal

- Record: `uni|vers|al` = uni- + vert + -al; literal "one + turn + relating to"; definition "true for or shared by everyone everywhere"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. universalis: cf. F. universel, OF. also universal. See Universe.

## universe

- Record: `uni|verse` = uni- + vert; literal "one + turn"; definition "everything that exists, including all stars and planets"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. universum, from universus universal; unus one + vertere, versum, to turn, that is, turned into one, combined into one whole; cf. F. univers. See One, and Verse.

## unjust

- Record: `un|just` = un- + just; literal "not + right"; definition "not fair or right"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *just*): F. juste, L. justus, fr. jus right, law, justice; orig., that which is fitting; akin to Skr. yu to join. Cf. Injury, Judge, Jury, Giusto.

## unreal

- Record: `un|real` = un- + real; literal "not + true"; definition "so strange that it does not seem real"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *real*): Sp., fr. real royal, L. regalis. See Regal, and cf. Ree a coin.

## unusual

- Record: `un|us|ual` = un- + us + -al; literal "not + use + relating to"; definition "not common or ordinary"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *usual*): L. usualis, from usus use: cf. F. usuel. See Use, n.

## usage

- Record: `us|age` = us + -age; literal "use + result of"; definition "the way something is used, or how much"
- Reference: Webster's Revised Unabridged Dictionary (1913): F. usage, LL. usaticum. See Use.

## useful

- Record: `use|ful` = us + -ful; literal "use + full of"; definition "helping you do or get something"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *use*): OE. us use, usage, L. usus, from uti, p. p. usus, to use. See Use, v. t.

## useless

- Record: `use|less` = us + -less; literal "use + without"; definition "not helping at all"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *use*): OE. us use, usage, L. usus, from uti, p. p. usus, to use. See Use, v. t.

## usual

- Record: `us|ual` = us + -al; literal "use + relating to"; definition "happening most of the time"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. usualis, from usus use: cf. F. usuel. See Use, n.

## vacuum

- Record: `vacu|um` = vac + -um; literal "empty + thing"; definition "a space with nothing in it, not even air"
- Reference: Webster's Revised Unabridged Dictionary (1913): L., fr. vacuus empty. See Vacuous.

## variable

- Record: `vari|able` = var + -able; literal "change + able to be"; definition "likely to change, or something that can change"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. variabilis: cf. F. variable.

## variation

- Record: `vari|ation` = var + -ion; literal "change + act of"; definition "a slightly different form of something"
- Reference: Webster's Revised Unabridged Dictionary (1913): OE. variatioun, F. variation, L. variatio. See Vary.

## variety

- Record: `vari|ety` = var + -ity; literal "different + state of"; definition "a number of different kinds of things"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. varietas: cf. F. variété. See Various.

## various

- Record: `vari|ous` = var + -ous; literal "different + having"; definition "several different"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *vair*): F. vair, from OF. vair, a., L. varius various, variegated. See Various, and cf. Menivel.

## vertical

- Record: `vert|ical` = vert + -al; literal "turn + relating to"; definition "going straight up and down"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *vertex*): L. vertex, -icis, a whirl, top of the head, top, summit, from vertere to turn. See Verse, and cf. Vortex.

## violation

- Record: `viol|ation` = viol + -ion; literal "harm + act of"; definition "the breaking of a rule or law"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. violatio: cf. F. violation.

## violence

- Record: `viol|ence` = viol + -ence; literal "force + state of"; definition "the use of force to hurt others"
- Reference: Webster's Revised Unabridged Dictionary (1913): F., fr. L. violentia. See Violent.

## violent

- Record: `viol|ent` = viol + -ent; literal "force + being"; definition "using force to hurt others, or very strong"
- Reference: Webster's Revised Unabridged Dictionary (1913) (entry *viol*): F. viole; cf. Pr. viola, viula, Sp., Pg., & It. viola, LL. vitula; of uncertain origin; perhaps from L. vitulari to celebrate a festival, keep holiday, be joyful, perhaps originally, to ...

## visual

- Record: `vis|ual` = vid + -al; literal "see + relating to"; definition "to do with sight"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. visualis, from visus a seeing, sight: cf. F. visuel. See Vision.

## vocation

- Record: `voc|ation` = voc + -ion; literal "call + act of"; definition "the work a person feels called to do"
- Reference: Webster's Revised Unabridged Dictionary (1913): L. vocatio a bidding, invitation, fr. vocare to call, fr. vox, vocis, voice: cf. F. vocation. See Vocal.

## Quarantined

Words held back from teaching modes, with the reason.

- seduce — the decomposition is sound (*sē-* + *dūcō*, "lead astray"), but the main modern sense is sexual, which doesn't suit a kids' game ([Wiktionary](https://en.wiktionary.org/wiki/seduce))
- perform — folk etymology: not from Latin *forma*; from Old French *parfournir* "to complete, accomplish", from Frankish *\*frummjan*, so no honest `per-` + `form` reading exists ([Wiktionary](https://en.wiktionary.org/wiki/perform))
- performance — same as *perform*: *perform* + *-ance*, and *perform* is not from *forma* ([Wiktionary](https://en.wiktionary.org/wiki/performance))
- performer — same as *perform*: *perform* + *-er* ([Wiktionary](https://en.wiktionary.org/wiki/performer))
- mobile — Latin *mōbilis* is *moveō* + *-bilis*, which fits the `mot` family but not the recorded `-ile` suffix; definition corrected to "able to move or be moved easily" but held back until the suffix can be represented accurately ([Wiktionary](https://en.wiktionary.org/wiki/mobilis#Latin))
- static — Greek *statikós*, from *hístēmi* "to make stand"; cognate with Latin *stāre* but not derived from it, so the `stat` (Latin) decomposition is not supported; definition corrected to "not moving or changing" ([Wiktionary](https://en.wiktionary.org/wiki/static))
- advise — comes via Late Latin *advisō* = *ad* + *vīsō*; Wiktionary disagrees on whether *vīsō* derives from *videō* (English *visit* entry) or is a sister formation from the same root (Latin *viso* entry), so the `vid` mapping is unresolved; definition corrected ([Wiktionary](https://en.wiktionary.org/wiki/viso#Latin))
- advisor — *advise* + *-or*; inherits the unresolved `vid` mapping of *advise*; definition corrected ([Wiktionary](https://en.wiktionary.org/wiki/advisor))
- visitor — *visit* + *-or*, from Latin *vīsitō*, frequentative of *vīsō*; same unresolved *vīsō*/*videō* conflict as *advise*; definition corrected ([Wiktionary](https://en.wiktionary.org/wiki/visit))
- interference — not a *ferō* ("carry") word: from *interfere*, from Old French *entreferir*, *entre-* + *ferir* "to hit, to strike", from Latin *feriō*; no `strike` stem exists ([Wiktionary](https://en.wiktionary.org/wiki/interfere))
- factory — the English entry gives "probably *factor* + *-y*", so the recorded `-ory` suffix is not supported (Latin *factōrium* "oil press" is only a comparison); definition corrected to "a building where goods are made" ([Wiktionary](https://en.wiktionary.org/wiki/factory))
- complex — from Latin *complector* (*com-* + *plectō* "to weave, braid"), a different verb from *plicō* "fold" though from the same root; held back for consistency with other sister-verb cases ([Wiktionary](https://en.wiktionary.org/wiki/complex))
- intercourse — the decomposition is sound (*intercursus*, "running between"), but the main modern sense is sexual, which doesn't suit a kids' game ([Wiktionary](https://en.wiktionary.org/wiki/intercourse))
- victory — the English entry gives *victor* + *-y* and the Latin gives *victōria* = *victor* + *-ia*; neither supports the recorded `-ory` ("place for; relating to") suffix, matching the *factory* case; definition corrected to "the act of winning a battle or contest" ([Wiktionary](https://en.wiktionary.org/wiki/victory))
- refuse — origin disputed in the source: Vulgar Latin *\*refūsāre*, either a blend of *refūtāre* and *recūsāre* or from *refūsus*, past participle of *refundere* "to pour back"; the `fus` (pour) mapping is unresolved ([Wiktionary](https://en.wiktionary.org/wiki/refuse))
- pervert — the decomposition is sound (*pervertō*, *per-* + *vertō*), but the common modern noun sense doesn't suit a kids' game ([Wiktionary](https://en.wiktionary.org/wiki/pervert))
- tribal — from Latin *tribālis* (*tribus* "tribe" + *-ālis*); the `trib` tile is taught as "give, pay" (from *tribuō*), which misstates the meaning of *tribal*; definition corrected to "relating to a tribe" ([Wiktionary](https://en.wiktionary.org/wiki/tribal))
- resemblance — the ancestry *re-* + Old French *sembler* (< Late Latin *similāre*) is supported, but the sources do not establish the sense of *re-* here, so the literal "like back" is unsupported; definition corrected to "the way two things look or seem alike" ([Wiktionary](https://en.wiktionary.org/wiki/resemble))
- torture — the split is sound (*tort* "twist"), but cruelty as a vocabulary item doesn't suit a kids' game; held back 2026-12-27
- revolver — the split is sound, but it names a handgun; *revolve* teaches the same parts instead; held back 2026-12-27
- corporal — a child meets the army rank first, which is a different word (from Italian *capo* "head"), so the "body" reading would mislead; held back 2026-12-27
