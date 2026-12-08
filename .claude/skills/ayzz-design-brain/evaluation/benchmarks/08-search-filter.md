# Benchmark 8 — complex search and filtering interface

**Brief:** "Fernweave" — a remote-jobs search page with multi-facet filtering (role,
seniority, minimum salary), free-text search, sort, and real faceted counts.

**Retrieval used:** `ux` + `components` packs — `AY-074` (reduce unnecessary simultaneous
choices), `AY-076` (spatial closeness communicates relationships), `AY-077` (leverage
patterns users already know — a sidebar-filters + result-list layout is the right convention
here, not a novelty opportunity), `AY-075` (target size for checkboxes/chips).

**What was actually built:** real client-side faceted search over an embedded dataset —
checkboxes for role/seniority/minimum-salary, free-text search (button + Enter key), a sort
dropdown, removable active-filter chips, and faceted counts next to each filter option that
recompute based on the *other* active filters (not static labels).

**A real bug, found and fixed through actual interaction testing, not just screenshots:**
checked "Junior" + "$160k+" to trigger the empty state (by design, no Junior role pays that
much in the sample data) — the empty state rendered correctly, but the sidebar's per-option
counts stayed at their *previous* stale values (e.g. "Product: 2") instead of updating to 0.
Traced it with `browser_evaluate` (comparing a standalone recomputation of the count formula,
which correctly returned `0`, against the live DOM value, which still read `2`) to an early
`return` inside `render()`'s empty-state branch that skipped the facet-count update loops
entirely whenever the result list was empty. Moved the facet-count loops above the
empty-state check, reloaded, repeated the exact same two clicks, and confirmed all counts
now correctly read 0. Also verified "Clear all filters" correctly resets everything, and
reran a few other filter combinations and chip-removal clicks to confirm no second instance
of the same class of bug (empty-state-only staleness) remained elsewhere.

**Visually reviewed:** rendered and screenshotted at 1440px (default, empty, and cleared
states) and 390px via Playwright MCP — filters convert from a sticky sidebar to a static
stacked block below 900px, no overflow.

**Rubric score: 87/100** — the highest so far. Strong: UX/functionality 9/10 and component
quality 9/10, both earned by a genuine functional bug being caught and fixed through real
interaction rather than static review.

**Takeaway:** this is the clearest evidence in the whole benchmark sweep that "actually click
through it" catches a different, often more serious, class of defect than visual review
alone — a logic bug in when a UI updates, not just how it looks.
