# Workflow: new design (or substantial redesign)

Use for `design`/`build` mode on something non-trivial. For a small, scoped change to an
existing page/component, skip to step 4 and keep changes contained to what was asked.

## 1. Project brief (before any visual decision)

Answer, briefly, before opening an editor:
- What is being designed, for whom, and what must they be able to do?
- What should attract attention first; what can be progressively disclosed?
- What existing brand/design system exists, and what of it is fixed vs. open?
- What functional/technical constraints are non-negotiable?
- What would make this feel generic, and what would make it feel specific to this project?

If this is an existing site/app: inspect the actual repository and rendered pages first.
Extract real typography, colors, spacing, grid, nav pattern, radii, button/form style,
motion, and component density — do not replace an established identity with this skill's
own preferred aesthetic unless a redesign was explicitly requested. Redesigning one section
does not mean redesigning the whole site; leave unaffected sections and functionality alone.

## 2. Retrieval

Pick packs per `retrieval/selection-notes.md` based on the project category and task shape.
Run `node scripts/retrieve.mjs --pack <name> [--pack <name2>] [--limit N]` from the skill
directory (or read `retrieval/packs.json` + `knowledge/*` manually if Node is unavailable).
`engineering/anti-patterns.md` is always included — read it even when the task feels simple.

## 3. Art direction (substantial new work only)

If the request is specifically to design "like AyzZ," follow `retrieval/ayzz-style-guide.md`
as the direction itself — it already is the worked sequence (reference brands → named palette
→ one of the five styles → conceptual hero metaphor → real proof → one flourish), not just
background reading.

Otherwise, before building, briefly consider 2–3 plausible directions (not just the most
dramatic one): brand alignment, typography strategy, layout character, color strategy,
density, emotional register. Pick the one that best serves this project's actual audience and
purpose — a premium corporate site and a playful consumer app should not converge on the same
answer. Don't expose this exploration to the user as deliverable output unless they asked for
options; it's an internal step that produces one chosen direction plus a one-line reason.

## 4. Composition and implementation

- Apply `engineering/composition.md` before touching components — decide the structure the
  content actually needs, not the fastest template shape.
- Apply `engineering/typography.md` for the type scale and `engineering/components.md` per
  component as it's built.
- Apply `engineering/motion.md` only to motion that has a stated purpose.
- Check every major structural/component choice against `engineering/anti-patterns.md` as
  you build, not just at the end — slop is usually introduced during implementation, not
  planning.

## 5. Visual review (mandatory for anything rendered)

Run `workflows/visual-review.md` in full. Do not report a build as done without it, and do
not claim it happened if no browser tool was actually available — say so instead.

## 6. Critique and refinement

Run `evaluation/design-critic.md` against the rendered result, then `evaluation/rubric.md`.
Act on findings that cross the acceptance bar in `evaluation/rubric.md`; if a finding is
rejected, state why rather than silently dropping it. Limit to a reasonable number of
refinement passes (2–3) — report remaining weaknesses honestly rather than iterating forever
or inflating the score to pass.

## 7. Completion

Report: which packs/evidence/engineering files were used, the chosen direction and why,
what was actually visually verified (with real screenshots) vs. not, the critic's findings,
the rubric score, and any unresolved gaps. Never claim exact creator intent beyond what the
retrieved evidence_kind supports.
