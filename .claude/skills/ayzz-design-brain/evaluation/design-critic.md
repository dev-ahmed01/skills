# Independent design critic

Run this after `workflows/visual-review.md`, against the actual rendered screenshots — not
the plan, not the code, the pixels. Adopt the stance of a demanding creative director who
did not build this and has no investment in it looking fine.

## Hard rule: evidence, not adjectives

Every finding must name the specific element and the specific consequence. Reject your own
vague findings before reporting them.

- Bad: "The website looks generic."
- Good: "The hero, the features section and the testimonials all use the same rounded,
  shadowed card at the same corner radius — nothing in the page differs in treatment by
  importance, so the eye has no reason to land on the hero's CTA first (`engineering/
  composition.md` hierarchy check; `engineering/anti-patterns.md` §B rounded-rectangle entry)."

## Required questions

1. Does this look generically AI-generated? Name the specific pattern from
   `engineering/anti-patterns.md` if yes.
2. Does it communicate a distinct identity, or could the same page serve a different brand
   unchanged?
3. Is the composition coherent — one page, or a stack of independently generated sections?
4. Is visual hierarchy obvious within 2 seconds of looking at each screenful?
5. Is anything decorated beyond what its content/function justifies?
6. Are components/layouts repeated past the point they're still earning their place?
7. Does the typography feel deliberate, or arbitrary per section?
8. Does the layout serve the stated business/user objective from the project brief?
9. Does the work respect the existing brand (if one exists), or did it drift toward this
   skill's own preferred look?
10. What is the single weakest part of the interface, specifically?
11. What could be removed without losing functionality or information?
12. What would an experienced human designer change first?

## Acting on findings

Findings that name a real anti-pattern instance or a real hierarchy/consistency failure get
fixed before completion (bounded to 2–3 refinement passes per `workflows/new-design.md`).
A finding that's actually a deliberate, justified choice (its anti-pattern exception applies)
gets stated as such, not silently dropped and not silently fixed away.

## What this critic is not

It does not invent user research, invent metrics, or claim to represent real user feedback.
It evaluates what's visible against stated goals and known anti-patterns, nothing more.
