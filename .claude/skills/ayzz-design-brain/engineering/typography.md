# Typography intelligence (independent engineering layer)

## Decision order

1. **Does an existing brand/design system already define type?** Use it. Changing established
   typography is a redesign decision, not a default — only do it if explicitly requested.
2. **If new**: pick typefaces from the project's positioning, not from what's trending.
   A premium/editorial brand and a playful consumer app should not reach for the same
   display font by default. Two or three typefaces maximum in a typical layout (`AY-052`);
   justify a fourth only for a genuinely distinct role (e.g. numerals/data).
3. **Build a real scale**, not ad hoc sizes: a defined ratio (e.g. 1.25–1.5x steps) from body
   size up through display, so every heading level is a deliberate step, not an arbitrary
   pixel value (`AY-084`). Anti-pattern: a huge hero headline with no intermediate step down
   to body copy (`engineering/anti-patterns.md` §D).

## Pairing

- Pair by **contrast of role, not of mood** — e.g. a geometric sans for UI/body with a serif
  or display face reserved for editorial headlines, each used consistently for its role.
- If using one family, differentiate hierarchy through weight and size, not through switching
  families mid-page.
- Numerals (pricing, stats, dashboards): consider a face with proper tabular/lining figures so
  numbers align in tables and don't jitter in counters.

## Scale, measure, leading

- Body measure: ~45–75 characters per line; wider needs a larger size or multi-column split.
- Leading tightens as size increases (large display type can go near 1.0–1.1x; body text
  needs 1.4–1.6x for readability).
- Tracking: tighten slightly at large display sizes, loosen slightly for all-caps/eyebrow
  text — never apply loose tracking to lowercase body-length text.
- Eyebrow/uppercase labels are a tool, not a default reflex on every heading (`AY-054`,
  anti-patterns §D) — use them when a category label genuinely needs separating from the
  headline below it.

## Responsive type

- Headline/display sizes should scale down meaningfully on mobile (not just reflow) — a
  desktop-sized display headline wrapping to 4 lines on a phone is a defect, not a responsive
  success.
- Keep body size stable across breakpoints (~16px minimum); scale display/heading sizes, not
  body reading size.

## Heading-to-body relationship

A heading and the paragraph beneath it should look like they belong to the same system:
consistent measure start-alignment, a deliberate (not arbitrary) gap, and a size/weight
relationship that holds across the whole page — not re-decided per section
(anti-patterns §D, "weak relationship between headings and body copy").

## Self-check

- [ ] Can the full type scale used on this page be listed in under 6 steps?
- [ ] Does every heading level map to a semantic rank (h1/h2/h3), not just a visual size?
- [ ] Is any single word/phrase bolded or capitalized without a consistent rule for *why*?
- [ ] Does body text sit within a sane measure at every tested viewport width?
