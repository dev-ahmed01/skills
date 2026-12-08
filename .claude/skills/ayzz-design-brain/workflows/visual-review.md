# Workflow: mandatory visual inspection

Code that compiles is not a finished design. This step is the actual fix for "the output
doesn't look like the design" — nothing else in this skill catches that without someone
looking at real pixels.

## Hard rule

Never claim a page was visually inspected unless a browser tool actually rendered it in this
session. If no browser tool is available, write exactly that — "visual validation not
performed, no browser tool available in this session" — instead of describing an inspection
that didn't happen.

## Procedure

1. Start or access the actual running app (dev server, preview build, or the static file).
2. Navigate to the affected page(s) with whichever browser tool is available this session
   (Playwright MCP, chrome-devtools MCP, or claude-in-chrome — use what's loaded; load via
   `ToolSearch` if deferred).
3. Capture real screenshots at, at minimum: 1440px, 768px, and 390px. Add 1280px/1024px for
   anything with an intermediate layout change.
4. Inspect meaningful interaction states (hover, focus, open/expanded, loading, error, empty)
   where the component actually has them — not just the default resting state. For anything
   with real client-side logic (filters, search, variant selectors), deliberately trigger the
   edge cases — an empty-result state, an incompatible filter combination, a boundary value —
   not just a comfortable middle case. A filter-and-search page in this rebuild's benchmarks
   had a real bug (stale facet counts) that only showed up when the result list hit zero; the
   default/populated state looked completely correct.
5. Compare against the retrieved evidence for this task: does the rendered result actually
   resemble the chosen art direction (`T-018`–`T-022` style definitions, `palettes.json`
   examples if used), or did implementation quietly default back to generic patterns from
   `engineering/anti-patterns.md`?
6. Check specifically for: overflow, misalignment, broken section spacing, bad text wrapping,
   component proportion issues, hierarchy that doesn't read, nav behavior, sticky-position
   bugs, contrast failures, content clipping, and visual inconsistency between sections.
7. Fix what's actually broken, re-screenshot the changed areas, and re-check — don't declare
   done on the first pass.
8. Confirm functionality survived the visual changes (the things that worked before still
   work — forms submit, nav still navigates, etc.).

## Known false-positive: full-page screenshot stitching artifacts

On long pages, a full-page screenshot can show faint ghost text or image content from a
different scroll position bled into an unrelated section (observed during this rebuild's
benchmarking: text from a footer grid appearing faintly inside a hero image box, reproducible
across repeated full-page captures of the same unchanged page). This is a capture-time
compositing artifact in the browser tool, not a CSS/layout bug in the page. Before reporting
a visual defect that looks like misplaced or overlapping content with no plausible CSS cause,
re-check it with a normal (non-full-page) viewport screenshot scrolled to that exact region —
if the artifact disappears, it was a stitching glitch, not a real defect. Don't silently
assume this on every odd-looking screenshot; only invoke it when you've actually re-verified
with a viewport-only capture, and say so.

A second, complementary check for anything that merely *looks* clipped at an edge (text
sitting flush against a boundary, ambiguous in a screenshot alone): measure it in the DOM
(`browser_evaluate`, `el.getBoundingClientRect()` and `el.scrollWidth > el.clientWidth`)
before calling it a defect. Observed during this rebuild: a product-page option label looked
cut off at the exact right edge of a 390px screenshot; DOM measurement showed
`scrollWidthOverflow: false` and the element's right edge exactly at the viewport width — it
fit, it wasn't clipped. Treat a screenshot as the trigger to investigate, not the final
verdict, when the apparent defect is "something touching an edge."

## Output

State plainly: which viewports were actually captured, what was found, what was fixed, and
what (if anything) remains unresolved. This feeds directly into `evaluation/design-critic.md`
— don't re-describe the same findings twice, reference them.
