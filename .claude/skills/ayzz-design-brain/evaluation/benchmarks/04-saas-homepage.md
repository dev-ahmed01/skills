# Benchmark 4 — SaaS homepage

**Brief:** "Ledgerline" — a focused reconciliation tool for agency finance teams (matches bank
feed, PSA, and invoicing records). Audience: finance ops at 10-50 person agencies. Primary
action: start a trial; secondary: watch a walkthrough.

**Retrieval used:** `saas` pack — `AY-074` (reduce simultaneous choices), `AY-080` (pricing
tier hierarchy helps comparison), `AY-041`/`042` (consistent system, reusable components),
`AY-063` (visual appeal doesn't compensate for confusing navigation).

**Direction chosen:** slate/teal palette (deliberately not the default SaaS purple/blue), a
drawn product-preview panel beside the hero instead of a generic illustration or a fabricated
screenshot claiming to be the real product, one emphasized pricing tier with a stated reason
for the emphasis instead of an unearned "Recommended" badge (`engineering/anti-patterns.md`
§B — badges need real basis).

**What was actually built:** nav with the nav-collapse fix applied proactively this time
(wrapped to its own row under 920px, learned from benchmarks 1-2 rather than reintroduced a
third time); asymmetric feature section (one large capability + two smaller supporting ones,
not three identical cards); three-tier pricing with the middle tier visually emphasized and a
footnote explaining why, not a decorative badge.

**Visually reviewed:** rendered and screenshotted at 1440px and 390px via Playwright MCP. No
nav defect this time. One minor accessibility-adjacent note: the preview panel's tabs
("This week"/"Unmatched"/"All") are visually tab-like but non-interactive — acceptable for a
static mockup but would need real `role="tab"`/keyboard behavior if this became a real build.

**Rubric score: 80/100.** Strong: composition 13/15, color/restraint 8/8, hierarchy 9/10.
Weak: component quality 6/10, UX/functionality 4/10 — same static-mockup ceiling as the other
benchmarks, plus the non-interactive preview tabs noted above.

**Takeaway:** the engineering/anti-patterns.md fix from benchmark 2 (nav collapse) was
actually applied proactively here instead of being rediscovered — evidence the knowledge
feedback loop works, not just the initial build quality.
