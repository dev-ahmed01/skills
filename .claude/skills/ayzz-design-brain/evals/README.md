## Runnable test cases (new, 2026-12-08)
`evals/<case-name>/` folders (`student-accommodation-landing`, `premium-corporate-homepage`,
`minimalist-product-landing`, `saas-homepage-with-preview`, `admin-dashboard-density`,
`editorial-longform-feature`, `ecommerce-product-variants`, `search-filter-faceted-jobs`,
`mobile-first-transit-app`, `scoped-redesign-existing-component`) are real, runnable test
cases in the format `claude plugin eval` reads, backfilled from the 10-category benchmark
sweep recorded in `evaluation/benchmarks/`. Each has a `prompt.md` (the task, as a real user
would phrase it), a `case.yaml` (what success looks like), and `graders/*.md` (specific,
checkable assertions — not vague "looks good" checks). Run them with
`claude plugin eval . --allow-tools Write,Edit,Bash` from this skill's directory (add
`--scaffold` since `scoped-redesign-existing-component` has input files), or hand one of the
`prompt.md` bodies to a fresh session with this skill loaded.

## Acceptance checks (historical, AyzZ-evidence-scoped)
Superseded as the primary acceptance gate by `evaluation/rubric.md` + `evaluation/design-critic.md`
(broader, covers independent-engineering checks too) and `tests/test_retrieval.mjs` (persisted,
runnable). Kept as the original, narrower, evidence-specific checklist.
- Hero: establish audience-specific value, explicit CTA, visual hierarchy, relevant imagery and real trust evidence (AY-018–023); never invent proof.
- Motion: identify final/resting states, trigger, intermediate states, order and easing; inspect desktop/mobile, reduced motion, clipping and scroll gaps (AY-032–036, AY-085–088).
- System: inspect reusable tokens, aligned grid, typography hierarchy and responsive behavior (AY-041, AY-050–056).
- Knowledge: every rule has evidence kind and resolvable source ID; visually inferred/secondary guidance is not directly attributed; incomplete footage remains incomplete.
- Review: verify working interactions and actual renders where tools allow, record untested checks.
