# How retrieval mixes evidence and engineering knowledge

`retrieval/packs.json` replaces the old `knowledge/retrieval-packs.json` (moved, not
duplicated — the 14 original packs preserved, including `property-page` added by a parallel
evidence update on `origin/main` the same day this rebuild merged in, plus 10 project-category
packs added here: `saas`, `dashboard`, `ecommerce`, `editorial`, `luxury`, `minimalist`,
`portfolio`, `mobile`, `educational`, `corporate`, plus `ayzz-signature` — 25 packs total).

Each pack has two kinds of content, and they must not be presented as the same kind of
claim:

- **`ids`** — AyzZ-attributed evidence (`AY-*`/`T-*`/`V-*`). Resolve exact rule text,
  evidence kind and source via `scripts/retrieve.mjs`. This is what the creator said, showed,
  or what was visually inferred from their recording — never treat it as universal truth
  beyond what its `evidence_kind` claims.
- **`engineering`** — files under `engineering/`. This is independent engineering judgment,
  not attributed to AyzZ. `scripts/retrieve.mjs` always includes `engineering/anti-patterns.md`
  regardless of pack, because negative/anti-pattern knowledge is the thing most likely to be
  silently skipped, and skipping it is exactly how output regresses to generic AI defaults.

## Choosing packs for a request

0. If the request is specifically to "design like AyzZ" / match the creator's own style (not
   just "design something good"), pull `ayzz-signature` first and read
   `retrieval/ayzz-style-guide.md` — it's the worked sequence (reference-brand calibration →
   named hex palette → one of the five styles → a conceptual hero metaphor → real proof
   numbers → at most one signature flourish), not just a pile of IDs to skim.
1. Otherwise, identify the project category (SaaS, dashboard, e-commerce, editorial, luxury,
   minimalist, portfolio, mobile, educational, corporate, real estate/property, agency/service,
   generic conversion) and pull the matching category pack(s).
2. Add a task-shaped pack on top when relevant: `hero-fixes` when diagnosing a specific
   defect, `motion` when designing interaction states, `handoff` when preparing a build spec,
   `proof`/`conversion` when the page's job is to convert, `design-system` when establishing
   tokens.
3. Default retrieval limit stays bounded (12 evidence records) — this is deliberate context
   discipline, not a bug. If a pack is cut off (`omitted` in the CLI output), that's a signal
   to split the task rather than raise the limit by default.
4. If no category pack fits well (a genuinely novel project type), say so explicitly rather
   than forcing a mismatched pack, and fall back to `engineering/*.md` plus the most general
   evidence (`ux`, `components`, `design-system`) directly.

## Resolving contradictions

When two retrieved rules conflict (e.g. a `nature-palettes` example vs. an established brand
palette), the decision order in `SKILL.md` governs: explicit project/brand constraints beat
AyzZ examples, which are illustrative, not mandatory tokens. When an `engineering/` rule and
an `AY-*` rule appear to conflict, they usually don't — the engineering layer exists to fill
gaps the evidence doesn't cover (negative patterns, general composition/typography mechanics),
not to override what the creator actually said.
