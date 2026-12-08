# How to actually design like AyzZ

This is the practical synthesis for "design this like AyzZ would" requests — pulling the
`ayzz-signature` pack's scattered evidence IDs into one worked sequence. Read this when no
other specific direction is given; still cite the underlying `T-*`/`V-*` IDs in your report,
don't just cite this file. Everything here is attributed, evidence-backed AyzZ practice —
nothing in this file is independent engineering judgment (that's `engineering/*.md`).

## The actual recipe, in order

**1. Get the brief's real inputs before touching color or layout.**
Ask for (or infer from context, and say you inferred it): what the brand does, who it's for,
and 2-3 real comparable or aspirational brand names (`T-008`, `T-028`). "Comparable to DP
World" tells you more about intended tone than "make it look professional" does.

**2. Turn the reference brands into a named, exact-hex palette.**
Not a mood — a deliverable. Four roles is typical: a dark neutral, one saturated action
color, one supporting brand color, one light neutral (`T-028`; e.g. `Dark Charcoal #1B1F2A`,
`Action Orange #FF6420`, `Primary Navy #233D8B`, `Light Gray #F5F7FA`). Name each role, don't
just list hex codes. `knowledge/palettes.json`'s eight nature palettes are optional
inspiration for the hue relationships, not a replacement for this step.

**3. Pick exactly one of the five style directions.**
Bold, minimal, brutalist, cinematic, editorial (`T-018`-`T-022`) — see
`engineering/composition.md` for how to actually pick one for a given brief; the point here
is AyzZ's own five-style study is the reference vocabulary, not an open-ended "be creative"
brief. Don't blend two; the study's whole point is picking one and committing (`art-direction`
pack notes).

**4. Make the hero visual a constructed metaphor, not a stock photo.**
This is the single most recognizable move across real AyzZ client work (`V-030`): the image
*is* the argument. A logistics brand's hero was the shipping container itself, carrying the
headline. An ad agency's hero was a person wrapped in tape labelled "ADVERTISEMENT" — visually
*being* the problem the product solves, before the copy resolves it. Before accepting a
generic photo or illustration, ask: does this image argue the brand's actual value prop, or
could it be swapped onto any other brand's site unchanged? If the latter, it's not there yet.

**5. If proof numbers exist, make them specific and state they're real.**
`T-029`: "$18 cost per acquisition — 290 sign-ups a month at 13.5% CTR" is the actual
recorded example — note the time window, the channel, and the basis, all in one line, not a
bare percentage. Never invent the numbers (`AY-022`/`AY-068`, hard rule regardless of style).

**6. Choose at most one signature flourish — don't stack them.**
Real AyzZ builds use these, but one at a time, not all together on one page:
- A pull-quote in italic serif framed by oversized decorative parentheses (`T-030`) — for one
  standout testimonial or philosophy line, not every quote on the page.
- An organic, winding (occasionally looping) line connecting a numbered process, instead of a
  straight connector (`V-029`) — when the brand tone is warm/playful; a straight line
  (`V-020`) reads more corporate/serious, pick accordingly.
- Proof stats as small, individually-rotated "pinned note" cards over a dark hero, instead of
  a uniform stat bar (`V-031`).
- Exactly one word (or part of one word) in a headline gets a distinct treatment — italic, or
  a partial color change on part of a word — as the *only* emphasis device in that statement
  (`V-032`). This only works because it's singular; doing it to multiple words in the same
  block is the generic-AI pattern this is supposed to avoid
  (`engineering/anti-patterns.md` §D).

Picking more than one flourish per page is how this stops looking like AyzZ and starts
looking like a checklist — the actual signature is restraint plus one deliberate move, not
a kit of parts applied everywhere.

## What this is not

This guide does not override an existing client brand (if one exists, follow it — see
`workflows/new-design.md` step 1) or the anti-pattern knowledge in `engineering/`. It also
isn't a claim that every AyzZ project uses every technique above — these are the concrete,
repeated patterns actually observed across the sampled recording and reel evidence
(`knowledge/recordings/AY-REC-001-drive-pass-04.md`, `-05.md`, `-caption-pass-02.md`), not an
exhaustive style system. If a brief calls for something none of this covers, say so and fall
back to `engineering/composition.md` and the relevant project-category pack instead of
forcing a fit.
