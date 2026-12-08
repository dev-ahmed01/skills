# Benchmark 11 — validating the "design like AyzZ" pipeline itself

**Why this one is different:** benchmarks 1-10 tested whether the rebuilt skill avoids
generic AI defaults. This one tests the newer, more specific claim — that following
`retrieval/ayzz-signature` + `retrieval/ayzz-style-guide.md` actually produces output that
reads like the creator's own real work, not just "non-generic good design" in the abstract.

**Brief:** "Amble" — a specialty coffee roastery that roasts to order. No existing brand.

**Followed the guide's recipe exactly:**
1. Reference brands (invented for this brief, in the guide's spirit): craft-coffee tone, not
   big-chain.
2. Named, exact-hex palette: `Roast Black #221710`, `Ember Orange #D9642C`,
   `Cask Brown #6B4A34`, `Parchment #F7F0E6` (`T-028`).
3. One of the five styles: **Bold** (`T-018`) — exaggerated scale, strong contrast.
4. Hero as constructed metaphor (`V-030`): a sphere rendered as a continuous green-to-roast
   color gradient, overlapped by the headline "Still becoming coffee when it ships." — the
   image literally *is* the product claim, not a stock photo of beans in a bowl.
5. Real proof: none existed for a fictional brief, so none was shown — no invented numbers
   (`T-029`/`AY-022`).
6. Exactly one signature flourish: the organic winding process line (`V-029`) for a
   sourced→roasted→rested→shipped sequence. Deliberately did not also add a pull-quote
   bracket, pinned-note cards, or single-word italic emphasis — the guide is explicit that
   stacking flourishes is its own way to look formulaic.

**Visually reviewed, and two real bugs caught:**
1. The winding-line SVG was coded as absolutely positioned but its intended wrapper
   (`.steps-wrap`) was defined in CSS and never actually used in the markup — so it had no
   positioned ancestor and rendered pinned to the top of the whole page, overlapping the nav
   and hero. Fixed by actually wrapping the SVG and the step grid in that container.
2. After that fix, the line's vertical travel was large enough to cross through the step
   headings below it. Fixed by shrinking the SVG viewBox/path amplitude to stay within the
   empty space above the step numbers, matching how the real reference example (a winding
   line that stays in open space beside the markers) actually reads.

Re-rendered after each fix and confirmed at 1440px and 390px; at 390px the line is hidden
entirely (per the existing responsive rule) and the nav stays reachable (the now-standard
fix from benchmarks 1-2, applied proactively here, not rediscovered).

**Rubric score: 83/100.** Strong: originality 11/12, composition 13/15, color/restraint 8/8 —
the direction reads distinctly, not genuically. Weak, honestly: UX/functionality 5/10 (static
mockup, no real checkout) and component quality 7/10, consistent with every other proof build
in this suite.

**Takeaway:** the `ayzz-signature` pack and style guide produce output with real, specific
family resemblance to the actual client work sampled from the recording — the constructed
hero metaphor and the restraint-over-flourish-stacking instruction are doing real work, not
just reading as reasonable-sounding advice. The visual-review step caught two real bugs in
the process, same as every other build in this suite — the mandatory-review discipline holds
up on new pipeline code, not just on the original ten categories.
