# Benchmark 2 — premium corporate homepage

**Brief:** "Halloway Vantage" — a structural/facade engineering consultancy homepage for
architects (B2B, Seattle). Audience: architects deciding whether to bring the firm onto a
project. Primary action: start a conversation about a project; secondary: read a case study.

**Retrieval used:** `corporate`, `art-direction` packs — `AY-010/011` (business purpose and
page scope before arranging the site), `AY-041` (consistent system), `T-021` (cinematic
style).

**Direction chosen:** Cinematic (`T-021`: darken the photographic field, one bright
contrasting accent) deliberately *not* paired with heavy motion or glass — restraint was the
actual premium signal here (`engineering/composition.md`: "premium corporate... quiet
typography and restrained composition," not gradients/glass by default).

**What was actually built:** dark/light alternating sections, one warm amber accent used
only for the primary CTA and eyebrows; a real-operating-facts proof band (headcount, founding
year, project count, safety record) instead of a fabricated client-logo wall; an asymmetric
text-led capabilities list (not a 3-icon-card grid); one large single case-study feature
(not a grid of case cards); a numbered, text-led process section.

**Visually reviewed:** rendered and screenshotted at 1440px and 390px via Playwright MCP.

**Finding (real):** the exact same mobile-nav-hidden-with-no-replacement defect as benchmark
1, independently reintroduced in a freshly written file — confirming this is a real, recurring
default to guard against, not a one-off typo. Fixed the same way, re-verified at 390px.
Logged into `engineering/components.md`'s Navigation row as a named, prone anti-pattern so
future builds are told about it directly instead of relying on this benchmark catching it
again each time.

**Rubric score: 81/100.** Strong: composition 13/15, hierarchy 9/10, color/restraint 8/8,
originality 10/12 (reads distinctly from benchmark 1's warm/light palette and asymmetric-but-
busier layout — same pipeline, genuinely different output). Weak: component quality 6/10 and
UX/functionality 5/10 (static mockup; in-page anchors work, CTAs aren't wired to anything
real). Responsive/accessibility 7/10.

**Takeaway:** confirms the pipeline doesn't collapse two different project categories into
the same look, and that recurring defects get written back into the knowledge base rather than
just fixed and forgotten.
