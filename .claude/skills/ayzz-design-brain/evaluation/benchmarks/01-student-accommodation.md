# Benchmark 1 — student accommodation / property discovery

**Brief:** "Haven Rooms" — student room search/booking landing page for Leeds. Audience:
students booking a room before a viewing. Primary action: search by area + move-in date.

**Retrieval used:** `property-hero`, `art-direction`, `nature-palettes` packs (post-merge,
these now also carry `T-023`/`T-024` from the targeted-pass-03 evidence update —
re-verified against the merged `retrieval/packs.json`, still resolves cleanly).

**Direction chosen:** Minimal style (`T-019`: reduce decorative display scale, increase
breathing room) + the recording's "Mango" nature palette (gold/orange/vanilla/espresso) —
deliberately not the default purple/blue AI palette.

**What was actually built:** single-page static HTML/CSS. Asymmetric hero (headline + a
real-looking area/move-in search control + a stat column), an asymmetric "why" section
(statement + numbered list, not three icon cards), an asymmetric room grid (one featured
listing + a compact list, not a uniform grid), a numbered 3-step booking process (not
repeated icon circles), a fully designed footer.

**Visually reviewed:** rendered and screenshotted at 1440px, 768px, 390px via Playwright MCP.

**Finding (real, not hypothetical):** at ≤860px, `.navlinks{display:none}` removed the only
way to reach in-page nav destinations, with no replacement. Fixed by wrapping the nav links
to their own row below the primary CTA instead of hiding them; re-screenshotted and confirmed
at 390px.

**Rubric score: 80/100.** Strong: composition 13/15, hierarchy 9/10, typography 9/10, color
8/8, originality 10/12. Weak: component quality 6/10 and UX/functionality 4/10 — this is a
static mockup with no real search backend, scored down honestly rather than inflated.
Responsive/accessibility 7/10 (viewports verified; keyboard/contrast not numerically checked).

**Takeaway:** the anti-pattern knowledge successfully kept this off the generic
split-hero/3-card/purple-gradient defaults; the mandatory visual-review step caught a real,
specific defect a plan-only review would have missed.
