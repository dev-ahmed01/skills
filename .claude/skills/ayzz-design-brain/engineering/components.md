# Component intelligence (independent engineering layer)

Not a static component library — a decision framework per component family. A component
earns its place because it solves a real user problem on this project, not because it appears
in generic AI-generated sites. For each family: purpose, hierarchy, states, and the specific
anti-pattern it's prone to (full detail in `engineering/anti-patterns.md`).

| Family | Functional purpose | Must handle | Prone anti-pattern |
|---|---|---|---|
| Navigation | Orient + move between sections/pages | Active state, mobile collapse, keyboard/focus order, sticky behavior if used | Decorative nav items with no real destination; **also**: hiding the nav-links row below a breakpoint (`display:none`) with no replacement — observed twice in benchmark builds during this rebuild (`evaluation/benchmarks/`). If there's no room for a full inline nav at narrow widths, wrap it to its own row below the primary CTA; don't delete the only way to reach those destinations. |
| Hero | State what this is, for whom, and the one next action | One primary CTA, real supporting evidence, legible at all widths | Split hero by default; vague CTA (`AY-019`) |
| Buttons | Trigger a real action with unambiguous label | Hover/focus/active/disabled, loading state if async | Identical hover transform on every button regardless of importance |
| Forms | Collect exactly the needed data with minimal friction | Inline validation, error recovery, disabled submit state, autofill | Field count unjustified by what's actually needed (`AY-074`) |
| Search | Let the user find a real subset of real content | Empty state, loading state, no-results state, keyboard submit | Decorative search bar with nothing behind it |
| Filters | Narrow a real result set | Active-filter indication, clear/reset, result count | Filters that don't actually change results |
| Property/product cards | Let the user compare real items at a glance | Required fields for the domain (price/status/location/etc.), image fallback | Fabricated badges ("Hot deal") with no backing data |
| Tables | Let the user scan/compare structured data | Sort, responsive collapse strategy, empty/loading states | Table used for content that isn't tabular just for a "dashboard look" |
| Dashboards/widgets | Report real, current status at a glance | Loading/stale/error states per widget, real units | Widget grid filled with placeholder metrics (`AY-068`) |
| Dialogs/drawers | Focus the user on one decision without losing context | Focus trap, escape/close, return focus on close | Dialog used where inline content would do |
| Dropdowns/tabs | Let the user choose among real, mutually exclusive options | Keyboard nav, current-selection state | Tabs used to hide content that should just be visible |
| Testimonials | Transfer real trust from a real person | Name/role/photo consistency, varied layout weight by credibility | Fabricated quotes, identical 3-card layout for all (`AY-022`) |
| Pricing | Help the user compare and choose a real offer | Clear per-tier inclusion/exclusion, recommended-tier signal if real | Recommended badge with no actual basis (`AY-080`) |
| Galleries | Show real work/product at useful resolution | Lazy load, keyboard/swipe nav, alt text | Generic stock imagery standing in for real product/work |
| Footer | Close the page with real wayfinding + legal/contact | Full sitemap or a deliberate subset, real contact path (`AY-058`) | Footer treated as leftover space with minimal content |
| Empty states | Tell the user what's missing and what to do next | A real next action, not just "nothing here" | Empty state styled but functionally a dead end |
| Loading states | Signal real progress/wait | Skeletons matching actual layout, not a generic spinner on structured content | Spinner used where a skeleton would preserve layout stability |
| Error states | Let the user recover | Specific message, a real retry/alternate action | Generic "Something went wrong" with no path forward |

## When a component's content moves between views (tabs, saved/favorites lists, drag targets)

Move the real DOM node (or the real data-bound component instance) between containers; never
duplicate it via `innerHTML`/`outerHTML` cloning to "show it in two places." A clone has no
event listeners and, if it keeps the original's `id`, produces duplicate IDs that break
`document.getElementById` and any `querySelector` or automation tooling relying on uniqueness.
Observed during this rebuild's benchmarking (`evaluation/benchmarks/09-mobile-first.md`): a
"Saved" tab was first implemented by cloning favorited rows into it, which both broke the
clone's star button (dead, no listener) and produced two `id="mainFav"` elements. Anchor each
movable node's original position with a comment node (or just remember its parent) and move
the real element there and back as the active view changes.

## Applying this table

1. Before adding any component, state its functional purpose in one sentence. If the
   sentence is "it looks good here," reconsider.
2. Check its relationship to neighboring components — does it repeat a shape/treatment used
   elsewhere for an unrelated purpose (anti-patterns §B)?
3. Verify the state list above the component is actually implemented, not just the default
   visual state. A review that only ever sees the default state is not a passed review.
