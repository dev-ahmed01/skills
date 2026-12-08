# Composition and spatial intelligence (independent engineering layer)

Decision rules, not textbook theory. Apply during Layer 5 (composition) of
`workflows/new-design.md`, after art direction is chosen and before implementation.

## Layout selection — decide before building

Don't default to two columns, three cards, or a bento grid. Ask in this order:

1. **How many distinct items of content actually exist, and are they equal weight?**
   - One dominant item + supporting items → asymmetric layout (one large area, smaller
     satellites), not a uniform grid.
   - Genuinely equal items (3–6, same type) → a grid is honest; keep cards undecorated unless
     each needs independent affordance.
   - A sequence/process → a path or numbered flow (`V-020`), not a grid.
2. **Does this content need to be scanned (compared) or read (narrated)?**
   - Scanned → grid/table, strong alignment, minimal per-item decoration.
   - Read → single column, generous measure, editorial rhythm (see typography).
3. **Is density itself part of the brand promise?**
   - Dashboards/operational tools: justify density; don't force whitespace that hides
     information the user needs at a glance.
   - Premium/luxury/editorial: justify restraint; don't fill space to "look complete."

Never choose a split-hero, 3-card grid or bento layout because it is the fastest thing to
produce. If that's the actual best structure for the content, state why; see
`engineering/anti-patterns.md` §A.

## Visual weight and balance

- Weight comes from size, contrast, color saturation, and isolation (negative space around an
  element increases its weight) — not from decoration.
- Balance a strong element on one side with either an equally strong element, or deliberate
  negative space — never with a weaker decorative filler (`AY-051`, anti-patterns §A/§C).
- Reading order follows weight; if the eye should land on the CTA first, nothing on the page
  should out-weigh it (`AY-020`, `AY-054`).

## Page rhythm (section-to-section)

- Alternate density deliberately: a dense, information-rich section followed by a quieter one
  gives the page a pulse. Repeating the same density/structure section after section is the
  single most common tell of templated AI output (anti-patterns §A).
- Each section transition should have a reason: a shift in background value, a change in
  column structure, or a narrative beat (problem → proof → action) — not just a new container
  with the next topic (`AY-024`, `AY-028`).
- The footer is a designed section, not leftover space (`AY-058`) — give it the same
  intentionality as the hero, scaled to its lower priority.

## Hierarchy

- Primary: the one thing the page most needs the visitor to notice or do. Only one thing holds
  this rank per screenful.
- Secondary: content that supports the decision (proof, detail) — visually present but
  clearly subordinate (smaller scale, lower contrast, or positioned after the primary).
- Tertiary: everything else (footnotes, legal, secondary nav) — lowest contrast, smallest
  scale, last in reading order.
- Progressive disclosure: anything not needed for the primary decision can be behind a tab,
  accordion, or secondary page rather than flattened onto the main view (`AY-074`).

## Gestalt shortcuts actually worth using

- **Proximity**: group related controls/content by spacing, not borders — a box around
  something is a weaker and noisier signal than consistent spacing (`AY-076`).
- **Common region**: use background-color shifts instead of borders when you do need to mark
  a region, since a filled region reads before a 1px line does.
- **Continuity**: align baselines and edges across adjacent elements even when they're
  different components — misalignment is one of the most visible "looks off" signals in a
  review.

## Composition self-check before moving to implementation

- [ ] Is there one clear focal point per screenful, not two competing ones?
- [ ] Would removing the current layout's decoration (cards, borders, icons) still leave the
      hierarchy legible from structure and type alone? If not, the hierarchy is decoration-
      dependent and will read as slop.
- [ ] Does the sequence of sections read as one argument, or as a stack of independent
      templates?
- [ ] Is at least one anti-pattern-table entry from `engineering/anti-patterns.md` §A being
      used — and if so, is its exception condition actually true here?
