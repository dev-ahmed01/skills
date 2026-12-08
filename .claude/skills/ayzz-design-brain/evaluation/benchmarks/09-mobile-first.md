# Benchmark 9 — mobile-first interface

**Brief:** "Transit" — a commute-tracking mobile web app (next departures, a favorite stop,
saved stops), designed mobile-first: the 390px layout is the primary design, not a squeezed
fallback of a desktop layout.

**Retrieval used:** `mobile` pack — `AY-075` (target size and distance affect ease of
interaction — Fitts's law), `AY-055` (flexible grids and suitable breakpoints), `AY-007`
(explicit mobile-adaptation stage).

**What was actually built:** a thumb-reachable bottom tab bar, a large dark "favorite stop"
hero card with big departure chips, a nearby-stops list with full-row tap targets (64px
min-height) and 44px circular favorite/icon buttons throughout (`AY-075`), and — above
520px — the app frame centers as a phone-shaped card with a shadow instead of stretching
full width, a deliberate choice for a utility app rather than a stretched layout.

**Two real bugs, found and fixed through actual interaction testing, not screenshots alone:**
1. The bottom nav's "Saved" tab only toggled a visual active state — tapping it never
   actually showed saved stops. This is the decorative-nav-with-no-real-destination entry in
   `engineering/anti-patterns.md` §B, caught by using the thing instead of just looking at it.
   First fix attempt: clone the favorited DOM nodes into the Saved view via `outerHTML`.
2. That first fix introduced a **worse** bug: cloning created a second element with
   `id="mainFav"`, which Playwright's strict-mode click immediately refused to resolve
   ("resolved to 2 elements") — and the clone had no event listeners, so its star button would
   have been permanently dead in a real build. Rebuilt it properly: the real DOM nodes are
   *moved* between the Home and Saved containers (via comment-node anchors marking their home
   position), never cloned, so there is exactly one of each node and its listeners always
   work regardless of which view currently displays it. Re-tested the full round trip
   (favorite → switch to Saved → unfavorite from inside Saved → confirm empty state → switch
   back to Home → confirm the stop list is intact) and it held up.

**Visually reviewed:** rendered and screenshotted at 390px (primary) and 1024px (confirming
the centered phone-frame behavior) via Playwright MCP, plus the Map tab's honest "isn't part
of this preview build" placeholder instead of fabricated map content.

**Known limitation, noted rather than hidden:** nav/UI icons are emoji, a proof-of-concept
shortcut — a real build needs a proper icon set for consistent cross-platform rendering and
reliable screen-reader behavior.

**Rubric score: 88/100** — the highest so far. Two genuine bugs caught and correctly fixed
(the second fix driven by the first fix's own tooling failure, not by inspection) outweigh
the minor icon-asset shortcut.

**Takeaway:** the fix for one real bug can introduce another — the discipline that matters is
re-testing after every fix, not just after the first one.
