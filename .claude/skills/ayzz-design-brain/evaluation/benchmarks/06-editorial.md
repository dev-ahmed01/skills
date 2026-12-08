# Benchmark 6 — editorial website

**Brief:** "Fathom" — a long-form magazine feature ("The Last Watch") about lighthouse
keepers kept on after automation, for a general-interest culture/essay audience. Clearly
framed as a fictional magazine piece for this proof-of-concept, not presented as fact-checked
journalism about a real, named place.

**Retrieval used:** `editorial` pack — `T-022` (pair a serif with a display typeface, layer
display composition behind the subject), `V-022` (visual pathways and selective emphasis for
manifesto/service copy), `V-013` (adapt type shape/weight/palette to subject and mood).

**Direction chosen:** narrative rhythm over grid-of-cards: a masthead, a large lead image, a
drop-capped serif body at editorial measure, one pull-quote, a second in-line image, and an
asymmetric "more from this issue" layout (one lead item larger than the other two, not three
identical cards).

**Visually reviewed:** rendered and screenshotted at 1440px and 390px via Playwright MCP —
**with one real investigation worth recording**: the first full-page 1440px capture showed
faint "More from this issue" text bleeding into the hero image box. Reproduced it on a second
full-page capture (same artifact, same position), which would normally read as a genuine CSS
stacking bug. Before reporting it as a defect, re-checked with a plain (non-full-page)
viewport screenshot scrolled to that region — the artifact was gone. Concluded it's a
full-page-screenshot stitching artifact in the browser tool, not a bug in the page, and wrote
this failure mode into `workflows/visual-review.md` so a future review doesn't either miss a
real defect that looks like this, or wrongly "fix" a page that was never broken.

**Rubric score: 85/100** — the highest so far. Strong: originality 11/12, composition 13/15,
color/restraint 8/8. Component quality (7/10) and UX/functionality (6/10) score relatively
better than other benchmarks because this project category genuinely needs less interactive
machinery (no search, no cart, no dashboard) — the honest ceiling for a content page is just
higher than for a product.

**Takeaway:** a visual-review step is only as good as its ability to tell a real defect from
a capture artifact — this benchmark is the record of that distinction actually being made,
not assumed.
