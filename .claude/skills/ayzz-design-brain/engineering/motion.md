# Motion intelligence (independent engineering layer)

Complements `AY-004,005,032-036,057,059,081,085-088` (motion must have a purpose, be designed
as discrete states, and use real easing) and `V-001,010,014,015` (layered assets, final-state
first). This file adds the negative rules those don't cover.

## Motion must justify itself

For every animated element, state what it communicates: state change, spatial continuity,
emphasis of something that just became true, or feedback on an action. "It would look cool"
is not a justification (anti-patterns §C, "unnecessary animated backgrounds").

## Defaults to avoid

- **Scroll-triggered animation on every element.** Reserve scroll reveal for content where
  appearance timing actually matters (a sequence, a reveal that supports the narrative);
  don't fade/slide-in every paragraph and image by default.
- **Excessive bounce/spring overshoot** on content that isn't playful by brand (a corporate or
  luxury site using bouncy easing undercuts the tone it's trying to set).
- **Parallax** used decoratively with no depth relationship between the layers that move at
  different speeds.
- **Constant background motion** behind static reading content — it competes for attention
  with the thing the user is supposed to read.
- **Slow transitions that delay the user's next action** (a 600ms+ page/section transition
  the user has to wait through every time is a usability cost, not polish).
- **Hover transforms applied identically everywhere** regardless of whether the element is
  interactive, clickable, or just decorative (anti-patterns §B).

## Required for any motion that ships

- Define the final resting state before the entry/trigger state (`AY-035`) — design backward
  from where it lands.
- Define trigger, intermediate states, order, and easing explicitly; don't leave exact
  duration/curve to be guessed per `AY-057`/the recording's acknowledged lack of exact values
  — pick real values and state them.
- Respect `prefers-reduced-motion`: provide an equivalent state change with no/minimal motion,
  not just a faster version of the same animation.
- No motion should clip content, create dead scroll space (`AY-086`), or block interaction
  while playing beyond what's functionally necessary.
- Verify keyboard and focus behavior is unaffected by the animation (focus order must not
  depend on animation timing).

## Self-check

- [ ] Could this animation be deleted without losing any information the user needs?
- [ ] Does every animated element have a stated, specific communicative purpose?
- [ ] Is there a reduced-motion fallback that preserves the same information?
- [ ] Is total motion on first load bounded — does the page feel ready quickly, not like it's
      performing for several seconds before becoming usable?
