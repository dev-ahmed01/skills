# Benchmark 10 — redesign of an existing brand-specific component

**Brief:** test the skill's redesign discipline specifically — given an existing page and one
documented defect, fix *only* that component and leave everything else (brand, copy, layout,
functionality) untouched. This is the opposite test from benchmarks 1-9: those measured
whether new work avoids generic defaults; this measures whether a scoped change stays scoped.

**Target:** the Ledgerline SaaS homepage from benchmark 4. Its own write-up had already
flagged a real, specific defect: the product-preview panel's tabs ("This week" / "Unmatched" /
"All") were "visually tab-like but non-interactive."

**Retrieval used:** `components` pack — `AY-038`/`AY-039` (distinct expanded/collapsed
states, coordinated with category selection; coordinate the displayed count with active
category) map directly onto "a tab control whose displayed rows and count must track the
selected tab."

**What was actually changed — and, as importantly, what wasn't:**
- Changed: the `.tab` elements became real `<button>`s with `role="tablist"/"tab"`,
  `aria-selected`, a visible `:focus-visible` outline using the existing teal token (not a new
  color), and a click handler that swaps the displayed rows and the "N transactions" count to
  real, distinct per-tab data.
- Untouched: hero headline/copy, primary/secondary CTA, nav, the three-stat proof band,
  features section, pricing, footer — verified by screenshotting the default state after the
  edit and comparing it against benchmark 4's original screenshot: pixel-identical.

**Visually and functionally reviewed:** clicked all three tabs at 1440px — "This week" shows
the original 3 rows at "42 transactions," "Unmatched" correctly narrows to the single
Review-status row at "3 transactions," "All" shows 5 distinct rows at "61 transactions" — then
repeated the check at 390px to confirm no regression at the width where the original
responsive behavior (hiding the Source/Status columns) was already established; it still
holds, unmodified.

**One procedural note:** the first post-edit screenshot showed the *old* non-interactive
markup rendering despite the file being correctly saved — traced to the local HTTP server
re-serving a cached response to a plain re-navigation. Resolved with a cache-busting query
string, not a page or code fix. A third instance of "verify before concluding," alongside the
screenshot-stitching check (benchmark 6) and the DOM-measurement check (benchmark 7) — this
time about tooling/caching rather than the page itself.

**Rubric score: 90/100.** This benchmark's rubric fit is imperfect — "creative direction and
originality" (9/12) isn't really the right axis for a task whose entire point is *not*
introducing a new direction, and the score there should be read as "no unwanted drift," not
"insufficiently original." Composition/hierarchy/typography/color all score high specifically
because they're unchanged from an already-reviewed page.

**Takeaway:** the hardest part of this task wasn't the component fix — it was confirming
nothing else moved. That confirmation (the pixel-identical default-state comparison) is the
actual deliverable for this category, not the tab markup itself.
