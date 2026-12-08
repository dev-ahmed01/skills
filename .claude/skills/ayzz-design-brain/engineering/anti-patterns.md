# Anti-pattern knowledge (independent engineering layer)

Not AyzZ-attributed. This file exists because the AyzZ evidence in `knowledge/` is almost
entirely *positive* instruction ("do X"), and an LLM's default training-distribution
aesthetic will still leak through even when the right evidence IDs were retrieved. These are
the defaults to actively override. Every entry has a **trigger** (when it is slop) and an
**exception** (when the same pattern is a legitimate choice) — the goal is judgment, not a
ban list. Evaluate by purpose, frequency and context, never by a fixed blocklist.

Cross-reference: where an AyzZ ID already argues against the same failure, it's noted — that
stays AyzZ's evidence; the trigger/exception framing here is independent engineering judgment.

## A. Layout slop

| Pattern | Trigger (slop) | Exception (legitimate) |
|---|---|---|
| Split hero (text left, image right) | Used because it's the default, with a stock/generic image and no real content reason for the split | The product genuinely has a visual (real screenshot, real photography) that needs to sit beside the value prop — see `AY-021` |
| 3-column feature grid | Exactly 3 generic icon+heading+paragraph cards, same weight, no hierarchy among them | Content is genuinely 3 parallel, equal-weight items and a grid is the clearest way to compare them |
| Every section = same layout (container → heading → row of cards) | Scrolling the page feels like clicking "next template section" — no rhythm | — (this is never a good default; vary density and structure, see `engineering/composition.md`) |
| Cards inside cards | A card with its own border/shadow sits inside another bordered/shadowed container for no reason | Genuinely nested, independently-selectable units (e.g. a selectable item inside a scrollable panel) |
| Bento grid | Used to make an otherwise flat feature list look "designed" via arbitrary cell sizes | Content has real size disparity (one hero stat, several small ones) that the grid communicates |
| Dashboard-style composition on a marketing page | KPI tiles, stat cards and widget framing applied to content that isn't actually operational data | The page *is* reporting real metrics/status |
| Everything wrapped in a container/card | Plain text and simple lists get boxed just to "feel designed" | The boxed content is a distinct, actionable unit (a form, a price) |
| Excessive symmetry | Perfectly mirrored columns/spacing used regardless of content weight | Content genuinely has equal weight and a formal/corporate tone calls for it |
| Centered heading + 3 cards (repeated per section) | This exact shape recurs section after section | Fine once, wrong as the page's only vocabulary |
| Sections read as disconnected templates | No visual or compositional link between adjoining sections — each could be swapped with a stock template section | See page-rhythm rules in `engineering/composition.md` |

## B. Component slop

| Pattern | Trigger (slop) | Exception |
|---|---|---|
| Rounded rectangles everywhere | Every card/button/input uses the same large radius regardless of brand | Radius is a deliberate brand token applied consistently, not just "rounded = friendly" |
| Pill-shaped labels/badges | "New", "Popular", category tags rendered as pills because that's the template default | A real filter/status chip the user interacts with |
| Decorative icon beside every heading | Generic outline icon (lightning bolt, checkmark, gear) added to headings with no information content | The icon disambiguates a category in a list the user scans quickly |
| Repeated icon containers (icon in a colored circle/square) | Same container shape repeated under every feature, no variation, no real differentiation | — |
| Excessive badges | Multiple badges per item diluting which one actually matters | One badge carrying real, singular meaning (e.g. "sold out") |
| Unnecessary borders | 1px borders added to everything "to define" sections that already have spacing/contrast | Borders separating genuinely adjacent, similarly-colored regions |
| Generic testimonial cards (avatar circle + 5 stars + quote, repeated 3x) | Fabricated or decontextualized quotes, identical layout per quote — see `AY-022`, proof pack | Real, attributed testimonials with real photos/context; vary layout/weight by who's most credible |
| Feature cards that just restate the heading in the paragraph | Card content adds no information beyond the icon+heading | Card body explains the *mechanism or benefit*, not a synonym of the title |
| Nested containers (card > card > card) | See layout slop above | — |
| Identical hover effect on unrelated components | Every button/card/link scales or lifts the same way regardless of role | Deliberate, role-consistent interaction language (see `engineering/motion.md`) |
| Components added to fill space | A testimonial carousel, logo strip, or stat band exists because the section "felt empty" rather than to carry real content | Same component with real content it was missing |

## C. Visual slop

| Pattern | Trigger (slop) | Exception |
|---|---|---|
| Unmotivated gradient | Gradient on hero/buttons with no relation to brand palette or content | Gradient derived from brand/content colors with a reason (depth cue, time-of-day, product color) — see `AY-049` 60:30:10 and `engineering/typography.md`/palettes |
| Purple/blue "AI-startup" palette | Default violet-to-blue gradient used because it reads as "modern tech," unrelated to the brand | Brand's actual primary is genuinely in that range and it's used with real hierarchy, not just as decoration |
| Random floating shapes | Blurred circles/blobs scattered for texture, unrelated to content | Shape echoes a real brand motif (see `V-006`, `V-024`) consistently across sections |
| Decorative glow effects | Glow on buttons/icons with no state meaning | Glow indicates an actual state (active/focus/selected) |
| Excessive shadows | Heavy shadow on every card/button regardless of elevation logic | Shadow communicates genuine elevation (modal above page, dragged item above list) |
| Artificial glassmorphism | Frosted-glass panels used decoratively with no layering purpose | Content genuinely overlays a background that needs to stay partially visible (nav over hero media) |
| Excessive background patterns | Dot grids/noise/texture filling empty space to avoid "looking empty" | Intentional negative space is itself a valid choice — don't default to filling it; see `AY-051` |
| Decorative lines placed randomly | Diagonal/zigzag lines with no structural role | Lines that actually trace a process/path (`V-020`) |
| Excessive contrast between adjoining sections | Alternating stark black/white bands with no narrative reason | Contrast marking a genuine shift in content (problem → solution) |
| Unnecessary animated backgrounds | Constant motion behind static content, competing for attention | Background motion directly supports the content's subject (e.g. a motion-focused portfolio) |
| Generic illustrations with no brand relevance | Stock-style blob illustrations/people-vector art unrelated to the actual business | Custom or licensed imagery tied to the real product/service |
| Decorative treatment overpowering content | Effects make the actual message harder to read, not easier | — |

## D. Typography slop

See `engineering/typography.md` for the full decision system; the recurring failures:

- Oversized headline with no proportional relationship to body/eyebrow sizes (jump isn't a *scale*, just one big number and one small one).
- Same font-weight/size treatment reused for unrelated content types (every subheading identical regardless of role).
- Bold applied to scattered words within a sentence for emphasis with no consistent rule.
- Uppercase, letter-spaced "eyebrow" label above every single heading by default — see `AY-052`, `AY-054`.
- Line length exceeding ~75-90 characters in body copy (poor measure).
- More than 2–3 weight/size combinations used across a page without a defined scale (`AY-056`, `AY-084`).
- Headings and body copy from unrelated type families/moods with no pairing logic.
- Typography that ignores an existing brand's established type choices when one exists — redesign tasks preserve the brand unless changing it was requested.

## E. Content slop

Phrases to avoid by default (flag and ask for real specifics instead of writing around them):
"Unlock your potential," "Elevate your experience," "Seamlessly transform," "Built for the
future," "Revolutionize your workflow," and other interchangeable superlatives that could be
pasted onto any product unchanged.

- Never fabricate testimonials, named customers, metrics, review counts or logos — this is a
  hard rule, not a style preference (`AY-022`, `proof` pack, `AY-068`).
– Don't write a throwaway "introduction" paragraph before a section when the heading already
  states the section's purpose.
- Don't repeat the same claim in three different sections in slightly different words.
- Prefer one concrete, specific sentence over three generic ones (`AY-023`, `AY-030`).

## How to apply this file

1. Retrieve this file for any build task (it belongs in every project-category pack).
2. Before implementing a section, check candidate layouts/components against the relevant
   table. If a flagged pattern is the chosen approach, the exception must be stated explicitly
   — "using X because Y," not silence.
3. During the visual-review step (`workflows/visual-review.md`) and critic step
   (`evaluation/design-critic.md`), re-check the rendered output against this file, not just
   the plan — slop frequently gets introduced during implementation even when the plan was
   clean.
