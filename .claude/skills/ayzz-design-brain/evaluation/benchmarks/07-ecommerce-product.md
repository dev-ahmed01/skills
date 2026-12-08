# Benchmark 7 — e-commerce product page

**Brief:** "Rowan Trail Jacket" — a single product detail page for an outdoor-apparel brand,
with real color/size variants and stock status.

**Retrieval used:** `ecommerce` pack — `V-004` (coordinate variant, imagery and background
color states), `V-005` (contextual feature callouts around the product visual), `AY-022`
(credibility signals near the first decision point), `AY-080` (pricing/tier clarity).

**Direction chosen:** olive/slate/rust palette (not a generic storefront blue), and —
different from every other benchmark so far — real client-side interactivity instead of a
static mockup, since variant switching is core, expected PDP behavior that doesn't need a
backend to be genuine.

**What was actually built and actually tested (not just screenshotted):** clicked the "Rust"
color swatch — gallery image, caption, and selected states all updated correctly; clicked
size "L" — selection state updated and the stock note correctly changed to an honest "Low
stock — 4 left in this size" (not a manufactured countdown/urgency pattern,
`engineering/anti-patterns.md` §E); clicked "Add to bag" — the cart count in the nav
incremented for real.

**Visually reviewed:** rendered and screenshotted at 1440px (including mid-interaction
states) and 390px via Playwright MCP, with real clicks, not just static captures.

**Two investigations, one real defect:**
1. At 390px, the shipping/returns/warranty rows and the colour-value label appeared to clip
   at the right edge in a screenshot. The shipping/returns/warranty rows were a **real**
   defect — `justify-content:space-between` with no wrap was pushing long values past the
   viewport edge — fixed by stacking them on narrow widths, re-verified.
2. The colour-value label ("Moss"/"Rust") still looked flush against the edge after that fix.
   Rather than "fixing" it again, measured it in the DOM
   (`getBoundingClientRect` / `scrollWidth` vs `clientWidth`): it wasn't actually overflowing,
   just touching the edge with no margin. Logged this DOM-measurement cross-check into
   `workflows/visual-review.md` alongside the viewport-screenshot re-check from benchmark 6 —
   a screenshot that merely looks clipped at an edge isn't proof by itself.

**Rubric score: 86/100** — the highest so far, specifically because component quality (9/10)
and UX/functionality (8/10) scored well above every prior benchmark: this is the first one
with real, verified interactivity instead of a static-mockup ceiling.

**Takeaway:** a backend isn't required for a PDP to be "real" — variant switching, stock
state, and cart count are all legitimately client-side, and building them for real (then
actually clicking through them) produced a measurably better and more honestly-scored result
than describing the same behavior in a static comp.
