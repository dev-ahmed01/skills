# Benchmark 5 — administrative dashboard / complex operational software

**Brief:** the internal reconciliation queue for Ledgerline itself (same fictional product as
benchmark 4, now as the logged-in app view rather than the marketing site) — an operator
reviewing today's transaction matches and resolving exceptions before a Friday close.

**Retrieval used:** `dashboard` pack — explicitly notes "density is a feature here, justify
whitespace rather than density." `AY-076` (spatial closeness communicates relationships),
`AY-074` (reduce unnecessary simultaneous choices), `AY-077` (familiar patterns: sidebar +
table + filters, not reinvented navigation).

**Direction chosen:** the opposite instinct from every marketing-page benchmark so far —
dense, minimal decoration, no generous whitespace for its own sake. Dark sidebar for
wayfinding, light dense content area for scanning.

**What was actually built:** sidebar nav with real item counts (not decorative icons); a
plain-number KPI row (no icon tiles); a transaction table with semantically real status
badges (matched/review/flagged — flagged shows 0 because nothing is actually flagged, not
hidden or faked); a filter-pill row; a small honestly-labeled bar chart with a one-line
caption explaining the pattern instead of a decorative sparkline.

**Visually reviewed:** rendered and screenshotted at 1440px and 390px via Playwright MCP. At
390px the sidebar correctly converts to a horizontally-scrollable top bar (not hidden, per
the nav-collapse lesson from benchmarks 1-2) and the table reflows without clipping or page
overflow.

**Rubric score: 81/100.** Strong: composition 14/15 (density is justified, not accidental),
color/restraint 8/8 (status colors are semantic, not decorative), hierarchy 9/10. Weak:
component quality 6/10 and UX/functionality 4/10 — filters, search, and row actions are all
static in this mockup.

**Takeaway:** confirms the system doesn't treat "more whitespace" as universally better — a
dashboard that artificially spaced itself out to look like a marketing page would be the
actual failure here, and this build correctly didn't do that.
