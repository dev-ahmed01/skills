# Design evaluation rubric (100 points)

Structured judgment, not objective proof of taste — treat scores as a disciplined checklist,
and never adjust the rubric to make a design pass. Award points only for what the critic
(`evaluation/design-critic.md`) and visual review (`workflows/visual-review.md`) actually
observed; a category with no real evidence gets no points, not a default middle score.

| Parameter | Max | Evidence required |
|---|---:|---|
| Project and audience alignment | 10 | Project brief exists; layout/tone matches the stated audience and category pack, not a generic default |
| Creative direction and originality | 12 | One stated, justified direction (workflow step 3); doesn't read as the most common AI default for this category |
| Composition and spatial intelligence | 15 | Passes the composition self-check in `engineering/composition.md`; one clear focal point per screenful; sections read as one page |
| Visual hierarchy | 10 | Primary action/content unambiguous within 2 seconds in the actual screenshot |
| Typography | 10 | Passes the self-check in `engineering/typography.md`; scale is deliberate, not ad hoc |
| Color and visual restraint | 8 | No unjustified instance from `engineering/anti-patterns.md` §C; palette has a stated role structure |
| Component quality | 10 | Each component's purpose stated (`engineering/components.md`); required states actually implemented, not just default state |
| UX and functionality | 10 | Core task actually completable in the rendered build; forms/nav/interactions actually work |
| Responsive design and accessibility | 10 | Real screenshots at 1440/768/390px show no breakage; keyboard/contrast/reduced-motion checked where applicable |
| Implementation quality | 5 | No dead code, no placeholder content shipped as final, matches the stated stack |

## Scoring rule

- Each cell's points require the stated evidence to exist in this session's actual review —
  not an assumption that it's probably fine.
- A category score above 0 but below evidence-supported confidence should round down, not up.

## Acceptance criteria (internal gate, not a guarantee of taste)

- Total ≥ 90/100
- No individual category below 75% of its max
- No critical functional defect
- No severe accessibility defect
- No unresolved major visual defect from visual review
- No fabricated content (testimonials, metrics, reviews, logos)
- No unexplained brand inconsistency on an existing-brand project

If these aren't met, report the actual score and the specific unresolved weaknesses — do not
hold completion hostage to an arbitrary number of extra passes beyond the 2–3 bound in
`workflows/new-design.md`; report honestly and let the user decide whether to continue.
