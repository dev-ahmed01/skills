# Research checkpoint — 2026-12-02
- Baseline: 91 AY rules, 64 public source records, 55 historic text-level reviews. Restored 16 historical detailed files under legacy/v0.4.1, including all 91 detailed principle records, 15 earlier recipes, source notes, learning and implementation playbooks, templates and evals. Current checkpoint supersedes historic status. Obsolete duplicate ledgers and private intake metadata intentionally excluded.
- AY-REC-001: private screen recording; 1918.770295s; 16 clips; 959 originally prepared 2-second frame samples. User confirms no meaningful audio; on-screen text and visuals are the relevant evidence. All 16 clips accessible. No private URL, raw media or personal data committed.
- Initial review: all 16 clips sampled, 310 initial stills plus 24 targeted close-ups in final reel. Targeted dense pass 01: 68 one-second contact-sheet cells, 14 palette crops and a full blueberry frame; 32 labelled hex values from eight palette examples recorded in palettes.json. Additional full frame spot checks; overlapping samples not unique coverage.
- Dense caption pass 02: 240 crops at 5 samples/second over 226–251s and 420–443s. Ten explicit on-screen style/fix instructions recovered as T-013–022, with evidence notes and practical tests. Five styles: bold, minimal, brutalist, cinematic, editorial. Five hero defects: clutter, low impact, flatness, plainness, missing personality.
- Targeted pass 03: 164 additional frame inspections (119 two-second samples and 45 five-fps overview crops, overlap prior samples). Recovered all eight visible real-estate overview labels, numerical proof examples, and refined team/agency/service workflows. D3 evidence notes preserve limitations.
- Index: 51 recording-derived records (24 T text/visible practice, 27 V visual inference); some corroborate existing rules. Not 51 independent new rules. 91 baseline AY IDs unchanged. Nine recording implementation recipes plus 15 historic recipes. 14 bounded retrieval packs.
- Validation: 14 in-session JavaScript structural/retrieval assertions passed using repository contents and exact selector logic. Node CLI wrapper and live Claude/browser design implementation not executed in this run; source claims not independently reverified by structural checks.
- Remaining: initial scan 16/16, full clip text/visual coverage 0/16; two identified short tutorials received targeted dense instruction review. Remaining fast captions outside those windows, full 2-second sample inspection and dense temporal review of other reels pending; do not inflate coverage. Exact motion durations/easing/coordinates and exact universal font/spacing values not established. Full real-estate overview is recovered from the opening animation; detailed reel explanation is truncated during Process and cannot be recovered from missing footage. Prior web archive gaps remain. Project execution guide added for safe Claude Code use and verified existing Contabo workflow. Resume at 0s for unreviewed ranges and skip already reviewed dense windows where appropriate.

## Architecture rebuild — 2026-12-08
- Root cause of "implementations still look like AI slop" (verified, not assumed): the skill had zero negative/anti-pattern knowledge, no mandatory render-and-compare step, and no independent critique mechanism. Every AY/T/V rule is a positive instruction; nothing overrode default LLM design defaults even when the right evidence was retrieved.
- Added `engineering/` (anti-patterns, composition, typography, components, motion) as an independent-engineering layer, explicitly not attributed to AyzZ — kept separate from `knowledge/` by design.
- Moved `knowledge/retrieval-packs.json` → `retrieval/packs.json`. Merged with the parallel evidence update landed directly on `origin/main` (targeted pass 03: T-023/T-024/V-025/V-026/V-027, D3, the new `property-page` pack) rather than overwriting it — all 14 original packs preserved with their updated IDs, plus 10 new project-category packs (saas, dashboard, ecommerce, editorial, luxury, minimalist, portfolio, mobile, educational, corporate), 24 packs total. `scripts/retrieve.mjs` now resolves D3 and always includes `engineering/anti-patterns.md` in every pack's output.
- Added `workflows/new-design.md` (project brief → retrieval → art direction → composition/implementation → visual review → critique) and `workflows/visual-review.md` (mandatory real-browser render/screenshot step — hard rule: never claim a visual check that didn't happen).
- Added `evaluation/design-critic.md` and `evaluation/rubric.md` (100-point rubric, evidence-gated, not a default-pass score).
- Added `tests/test_retrieval.mjs`: turns the previously-narrated retrieval checks into a real, passing, runnable regression test; also validates the new packs/engineering references and the merged evidence IDs. `scripts/validate.py` still passes unchanged (91 principles, 64 sources).
- `legacy/v0.4.1/**` and all `knowledge/` evidence content (principles.tsv, sources.tsv, recording-index.md, palettes.json, recordings/, project-execution.md) untouched/preserved from the parallel update.
- Noted via `knowledge/project-execution.md`: there is a real, separate website repo (`dev-ahmed01/Clone`, live at skillsalazar.com, deployed via a Contabo GitHub Actions workflow). This skills repo is knowledge only — it does not contain that website's code and this rebuild did not touch it. Any future "implement/upgrade/deploy" request against that real site is a separate, explicitly-scoped engagement in that repo, not an extension of this one.
## Google Drive follow-up — resolved, partially — 2026-12-08
User authenticated the Google Drive connector (`/mcp` → "claude.ai Google Drive"). Inspected
the folder: it is **the same AY-REC-001 recording**, not new/different source material —
16 numbered batch folders (0001-0016), each with a `clip.mp4` and a `frames/` folder of
original-resolution 2-second samples, structurally identical to and consistent in count with
the already-indexed local `prepare_recording.py` output (16 clips, ~959 frames total). This
is the user's own backup/access copy, not a separate recording.
Spot-checked batch 0001 (frames 1-23, t=0-44s), the start of the recording and the one range
never touched by any prior pass (batch-review, dense-pass-01, caption-pass-02, or
targeted-pass-03 all sampled later batches). Found one substantive, previously-unindexed
case-study clip (a luxury skincare e-commerce brief: competitor analysis → research moodboard
→ "Colors & Fonts" deliverable slide → sitemap slide → built result) and recorded it as
`knowledge/recordings/AY-REC-001-drive-pass-04.md` — new IDs `T-025`, `T-026`, `T-027`,
`V-028`, wired into the `ecommerce`, `design-system`, and `service-site` retrieval packs and
covered by a new `tests/test_retrieval.mjs` check.
**Honest scope statement**: this was a bounded spot-check (23 of ~959 frames, under 2.5%),
not a resumed dense pass. The remaining frames in batch 0001 (24-59) and all of batches 0002,
0005, 0008, 0010-0014 (the ranges no prior pass covered) are still unreviewed. A full dense
pass across all 16 batches remains the same "pending" item already on record below, now
confirmed accessible via Drive as an alternative to local ffmpeg processing — not a new
requirement, just a note that the access blocker is gone.
- Benchmark sweep complete: all 10 project categories from the original benchmark brief
  (property/accommodation, premium corporate, minimalist product, SaaS, admin dashboard,
  editorial, e-commerce, complex search/filter, mobile-first, scoped component redesign) each
  got a real build, real Playwright screenshots, and an honest rubric score — see
  `evaluation/benchmarks/README.md` for the full table and `evaluation/benchmarks/01-10` for
  each one's detail. Scores ranged 80-90/100. Five real, non-hypothetical defects were found
  and fixed through actual interaction testing, not visual inspection alone: mobile nav
  collapsing with no replacement (found twice, then proactively avoided on the 3rd+ build
  once it was written into `engineering/components.md`), stale faceted-search counts in an
  empty-result state, a decorative bottom-nav tab with no real destination, and a
  clone/duplicate-ID bug introduced while fixing that last one. Three capture/tooling
  false-positives were investigated and correctly ruled out rather than "fixed": a full-page
  screenshot stitching artifact, an edge-flush element wrongly read as clipped (resolved via
  DOM measurement), and a stale browser HTTP cache serving pre-edit markup.
- Deliberately not attempted: deployment of any build (none of these are real client work;
  see the `project-execution.md` note on the separate live site above).

## Visual-signature sweep and "design like AyzZ" guide — 2026-12-08 (same day, follow-up)
User asked explicitly to be able to "design like ayzz" using this skill, now that Drive
access works. Ran a second, broader bounded sweep: 6 frames at ~20s spacing across each of 5
previously-untouched batches (0002, 0005, 0008, 0012, 0014) — 7 of ~660 frames in those
batches, still a small fraction, but this time deliberately looking for concrete visual
technique rather than process/workflow. Found real, recognizable, repeated signature moves
across actual client work (a logistics brand, an ad agency, others) — recorded as
`knowledge/recordings/AY-REC-001-drive-pass-05.md`, new IDs `T-028`-`T-030` and
`V-029`-`V-032`: reference-brand-to-named-hex-palette calibration, transparently-real proof
numbers, decorative bracket pull-quotes, organic winding process lines, conceptual/surreal
hero imagery that embodies the value prop, pinned-note proof cards, and single-word emphasis
via italic or partial color.
Synthesized all of it (plus the existing five-style and hero-fix evidence) into
`retrieval/ayzz-style-guide.md` — a practical, ordered recipe, not just another pile of IDs —
and added a new `ayzz-signature` retrieval pack (25 packs total now) that `SKILL.md` and
`workflows/new-design.md` now point to first whenever a request asks for AyzZ's own style
specifically, or gives no other direction. The guide explicitly warns against stacking every
signature flourish onto one page — picking all of them at once is its own new way to look
formulaic.
**Honest scope statement, again**: batches 0003, 0004, 0006, 0007, 0010, 0011, 0013 remain
completely unsampled; the ~650 unsampled frames across the batches that were touched are still
open. This is a second targeted sweep, not a dense pass, and should not be read as broader
coverage than that.
