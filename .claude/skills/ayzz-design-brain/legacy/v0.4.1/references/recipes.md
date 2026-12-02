# Implementation recipes — v0.2
All code, numerical settings, accessibility checks and design choices below are original operational adaptations, not measured creator settings. Select only relevant recipes; never copy a creator's exact artwork or templates. The source-linked principle index is the attribution authority.

## R01 — Conversion hero (AY-018–023)
Inputs: audience, offer, customer outcome, primary destination, optional secondary destination, real proof, licensed visual assets and brand tokens. Produce a single H1, plain-language description, distinct primary action, quieter alternative if needed, relevant visual, and evidence near the decision point. For services, show actual work or customer outcome. For products, show the product. Do not invent logos, review counts or outcomes. When proof is absent, omit the proof component or use verifiable non-numerical facts. Mobile: preserve reading and focus order; no decorative motion delaying CTA. Validate headline clarity, CTA routing, proof provenance and 390/768/1440px renders if possible.

## R02 — Persuasive landing page (AY-024–028)
Create a table with section, audience question, copy, visual, evidence, action and mobile layout. Starting order: hero / problem / solution / benefits / proof / main action / optional alternative. Merge sections for simple offers; add meaningful details for complex ones. Treat sequence as a creator recommendation, not experimentally proven universal ordering. Respect a supplied page structure. Primary and secondary routes must actually work. A/B test with consented analytics if appropriate; never promise uplift.

## R03 — Design-to-code handoff (AY-001–007, AY-010–017)
Read repo, constraints and approved design references. Produce: objective, sitemap, competitor notes, token map, section map, asset manifest and motion storyboard. Choose static or code prototype if Figma is unavailable. Use existing design system. Implement final readable state first, then responsive behavior, then motion. CSS for standard states; use GSAP or existing tooling only for needed multi-element choreography. Compare screenshot to the approved spec, record mismatches, revise and retest. Preserve working forms, routes and integrations.

## R04 — Reverse-state motion (AY-032–036)
1. Define the resting scene. 2. Define start and optional intermediate states for each element. 3. Define trigger and timing. 4. Check interruptibility and navigation. 5. Implement with baseline content always visible. 6. Test reduced motion. Example original JavaScript using Web Animations API; no dependency required:
```js
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce && typeof Element.prototype.animate === 'function') {
  document.querySelectorAll('[data-enter]').forEach((el, i) => {
    el.animate([{ opacity: 0, transform: 'translateY(16px)' },
                { opacity: 1, transform: 'translateY(0)' }],
      { duration: 480, delay: Math.min(i * 60, 240), easing: 'cubic-bezier(.22,1,.36,1)' });
  });
}
```
Original default values; not attributed. Avoid animating essential controls from hidden states if that harms immediate access. Test keyboard and JS-disabled states; do not globally hide baseline content.

## R05 — Sequential category reveal (AY-038–039)
Use data-driven categories with one active index; derive visible panel, index number and preview rail from it. Use real buttons for next/previous and accessible labels; choose wrap or disabled endpoints explicitly. Preserve focus and allow rapid repeated actions. Use distinct active and inactive styles. Keep inactive content out of keyboard navigation; announce meaningful updates if appropriate. Optional transition via opacity/transform and reduced motion fallback. Implement native controls and original content, not the tutorial's product design. Test one item, zero items, first/last, keyboard, touch, rapid selection and 320px overflow.
```js
function step(index, delta, count) {
  return count > 0 ? (index + delta + count) % count : -1;
}
```

## R06 — Glass surface (AY-043)
Original example; adapt to brand contrast. Prefer solid fallback and enhance only if supported. The tutorial evidence supports gradient fill, outline and background blur; not these exact colors or values.
```css
.glass { background: #f7f7fa; color: #171717; border: 1px solid #d4d4db; border-radius: 16px; }
@supports (backdrop-filter: blur(12px)) {
  .glass { background: linear-gradient(135deg, rgba(255,255,255,.92), rgba(255,255,255,.76));
    border: 1px solid rgba(255,255,255,.75); backdrop-filter: blur(12px); }
}
```
For gradient outline, use a background-clip or pseudo-element approach without blocking interaction. Test real backgrounds, contrast, fallback and scrolling performance. Avoid indiscriminate blur.

## R07 — System consistency (AY-041–042)
Inspect existing tokens before writing CSS. Maintain semantic roles for surface, text, border, brand, action and focus; typography scale; spacing; layout grid; border radii and effects. Create reusable component variants and document hover, focus, disabled, loading and error states. Keep user brand decisions authoritative. Do not claim specific creator font, spacing scale, palette or numeric grid without evidence.

## R08 — Reference breakdown and depth (AY-014, AY-017, AY-031–034, AY-040)
For each authorised visual reference, note focal point, hierarchy, layout, layer order, negative space, media, start/end states, timing and likely technique. Mark visual measurements and observations separately from interpretation. Create a new composition using project assets. Prefer layered 2D media when equivalent; justify actual 3D by purpose, performance and accessibility. Never reuse assets without permission.

## R09 — Review and quality gate (AY-006–007, AY-029–030, AY-044–046)
Use the actual project test suite. Compare before/after renders if browser tools exist; capture desktop/mobile and representative interactive states. Report tests, console errors, overflow, contrast, focus, reduced motion, fallback and broken flows. For client feedback, deliver a concise annotated walkthrough and changes. Record known gaps and do not deploy unless asked. All quality gates are independently authored; cite creator rules only for underlying methodology.

## R10 — Colour, layout and typography (AY-047–056)
Start with the approved brand palette, not an invented AyzZ palette. Choose dominant/support/accent roles, inspect balance using the 60:30:10 heuristic, and test contrast. Reuse brand typefaces; normally use at most 2–3 families. Create grid and spacing tokens; a 12-column wide grid is a source-backed option, not a mandatory mobile grid. Set breakpoints from content; test narrow screens. Example CSS (skill-authored):
```css
.page-grid { display:grid; grid-template-columns:repeat(12,minmax(0,1fr)); gap:var(--gutter,24px); }
.page-grid > * { grid-column:span 6; min-width:0; }
@media(max-width:720px){ .page-grid > * { grid-column:1/-1; } }
```
## R11 — Motion review and footer (AY-057–059)
List each animation, trigger, start/end state, purpose, easing, duration and fallback. Inspect the transition in-browser rather than trusting code alone. Remove gratuitous motion; keep footer links and actions accessible without animation. Timing and curve values are project-specific engineering defaults until measured from authorised evidence.
## R12 — Product redesign and case study reasoning (AY-060–073)
Map users, tasks, business outcomes, observed friction and hypotheses. Choose research scope based on risk and constraints. For checkout or multi-actor workflows, test completion, error recovery and accessibility. Track baseline and post-release metrics separately; do not extrapolate creator-reported outcomes to the current project. If no user testing is possible, label results as heuristic checks, not observed user behaviour.

## R13 — Pricing comparison (AY-080)
Use semantic plan headings, consistent feature rows, truthful prices and one action per plan. Emphasise a recommended plan only with stated suitability. Test mobile stacking, keyboard order and readability. Original skill recipe; exact creator attachment unavailable.

## R14 — Hover-state handoff (AY-085, AY-087)
Define rest, hover, focus and reduced-motion states; identify independent child layers. Keep the parent fixed when only an icon changes. Use CSS transitions for simple cases and test via keyboard as well as pointer. Secondary-informed original recipe; not a copy of the demo.

## R15 — Scroll sequence boundary (AY-086, AY-088)
Specify scene entry, intermediate states, end condition and following section. Prefer native scrolling. Check at narrow and wide viewports, including reduced motion and keyboard navigation. Avoid blank pinned regions and accidental overlap. Secondary-informed original recipe.
