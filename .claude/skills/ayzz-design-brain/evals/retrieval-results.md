# Retrieval and knowledge validation — 2026-12-02

Historical note (2026-12-08 rebuild): these 14 checks were run once, ad hoc, and narrated
here — not committed as runnable code. `tests/test_retrieval.mjs` now encodes the same checks
(plus new ones for the `retrieval/packs.json` project-category packs and the `engineering/`
layer) as a real, repeatable test against the actual CLI. Run `node tests/test_retrieval.mjs`
rather than trusting this file going forward.

Passed using the actual repository ledgers, newly authored index and the same pure JavaScript selection functions embedded in retrieve.mjs:
- PASS: baseline IDs
- PASS: recording IDs
- PASS: all pack references resolve
- PASS: property task retrieves T-010, T-011, T-012
- PASS: hero fixes direct evidence
- PASS: art direction five explicit styles
- PASS: motion visual inference retained
- PASS: palettes selectively enabled
- PASS: explicit ID priority and deduplication
- PASS: bounded retrieval reports omissions
- PASS: unknown pack rejected
- PASS: eight palettes and 32 valid hex values
- PASS: legacy archive includes all 91 numbered detailed records
- PASS: legacy 15 recipes preserved

Scope: in-session selector and data checks only. Node CLI wrapper, live Claude skill activation, generated site behavior and source accuracy beyond inspected evidence have not been tested. Historical tests are scenarios, not completed executions. Evidence kinds remain distinct; no guessed creator parameters.
