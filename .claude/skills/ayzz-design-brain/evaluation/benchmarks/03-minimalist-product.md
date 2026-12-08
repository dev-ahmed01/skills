# Benchmark 3 — minimalist product landing page

**Brief:** "Fielding No. 2" — a single-SKU machined-brass mechanical pencil landing page.
Audience: buyers who value durability/craft over price. Primary action: buy; no search, no
account, minimal nav surface by design.

**Retrieval used:** `minimalist` pack — `AY-051` (breathing room), `AY-052`/`AY-053` (limit
typefaces/palette), `T-019` (minimal style: reduce decorative display scale, increase space).

**Direction chosen:** maximum restraint — one typeface, ink-on-paper only with *no* separate
accent color at all (the previous two benchmarks each used one accent hue; this one tests
whether the pipeline can go further and still hold hierarchy through type/space alone).

**What was actually built:** single column, generous whitespace, one asymmetric meta-stats
row instead of icon cards, one large product-photo band, a short two-paragraph statement, a
text-led specification table (label/value rows, not icon tiles), a plain price/buy row.

**Visually reviewed:** rendered and screenshotted at 1440px and 390px via Playwright MCP.
No defects found this pass — small nav surface (one wordmark, one link) sidesteps the
nav-collapse failure mode seen in benchmarks 1-2 by construction, not by luck: there was
never a multi-item nav row to hide.

**Rubric score: 83/100** — the best so far. Strong: composition 14/15, color/restraint 8/8,
hierarchy 9/10. Still honestly weak on component quality (6/10) and UX/functionality (4/10)
for the same static-mockup reason as the other benchmarks.

**Takeaway:** confirms the system doesn't need decoration to carry hierarchy — restraint
itself was the deliverable here, and it scored higher than the two more decorated builds
specifically because there was less surface area to get wrong.
