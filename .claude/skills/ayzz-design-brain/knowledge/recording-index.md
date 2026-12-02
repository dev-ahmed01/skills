# Recording-derived implementation index
AY-REC-001 — preliminary text and visual research, 2026-12-02. This index supplements the existing 91 source-linked principles. T IDs are readable text or visible documented practice; V IDs are visual inferences. Some entries corroborate existing principles; do not add all 36 to the baseline rule count. Use evidence notes for exact timestamps, context, limitations, and tests.

Evidence files:
- B1: recordings/AY-REC-001-batch-0001-0002.md
- B2: recordings/AY-REC-001-batch-0003-0006.md
- B3: recordings/AY-REC-001-batch-0007-0016.md

| ID | Category | Actionable adaptation | Evidence |
|---|---|---|---|
| T-001 | Agency | Select client acquisition activities based on time, budget and comfort; examples: design posts or content plus ads. | B2 R007 |
| T-002 | Color | Extract coordinated hues from natural objects; map them to brand roles and validate contrast. | B2 R009; B3 R021/R024 |
| T-003 | AI handoff | Specify each section and its intended behavior separately. Corroborates AY-005/006. | B2 R013 |
| T-004 | Agency | Track lead origin and first-contact channel separately; distinguish inquiries from signed clients. | B3 R016 |
| T-005 | Research | Document target customer, differentiation, desired emotional impression, voice and sources. | B3 R022 |
| T-006 | Architecture | For local-service sites, plan proof, services, differentiation, price explanation, service geography, FAQs and booking. | B3 R022 |
| T-007 | Audit | Review AI output critically before redesign. | B3 R025 |
| T-008 | Brand | Ask for 3–5 admired brands or sites, reasons, desired feelings and personality. | B3 R028 |
| T-009 | Hero audit | Check missing focal point and visual imbalance before changing styling. | B3 R030 |
| T-010 | Property hero | Communicate property variety, city/area, reason to choose and primary/secondary actions. | B3 R032 |
| T-011 | Property cards | Include location, unit type, status and representative visual. | B3 R032 |
| T-012 | Property architecture | Observed partial order: hero, social proof, featured projects, process. End of lesson not captured. | B3 R032 |
| V-001 | Motion | Keep recognisable focal asset across scene changes. | B1 R001 |
| V-002 | Architecture | Alternate expressive storytelling with functional product grids and trust. | B1 R001 |
| V-003 | Components | Explore selectable testimonial avatars with readable active review. | B1 R001 |
| V-004 | Product | Coordinate variant, product imagery and background color states. | B1 R002 |
| V-005 | Product | Position contextual feature callouts around relevant product visual. | B1 R002 |
| V-006 | Brand | Repeat a distinctive motif across different content sections. | B1 R004 |
| V-007 | Architecture | Brand story, portfolio proof, testimonials and closing contact. | B1 R004 |
| V-008 | Art direction | Generate controlled design alternatives from the same asset. | B1 R005; B2 R005; B3 R027/R031 |
| V-009 | Brand | Preserve identity while varying composition and stage colors. | B2 R006 |
| V-010 | Motion | Separate background, focal asset, typography and decorative layers. | B2 R008 |
| V-011 | Brand | Preserve art direction across expressive and utilitarian sections. | B2 R008 |
| V-012 | Hero | Integrate subject and headline via safe overlap/negative space. | B2 R010 |
| V-013 | Type | Adapt type shape, weight and palette to subject and brand mood. | B2 R010; B3 R027 |
| V-014 | Handoff | Provide separate branded mockup, desktop spec, motion reference, mobile spec. | B2 R012 |
| V-015 | Motion | Maintain focal portrait while changing secondary content around it. | B2 R013 |
| V-016 | Components | Replace generic team section appearance with brand-specific portraits and composition while retaining role information. | B3 R015 |
| V-017 | Research | Study physical affordances and interaction constraints outside digital screens. | B3 R019 |
| V-018 | Workflow | Structured brief → sitemap → wireframe → styled layout → review. | B3 R022 |
| V-019 | Hierarchy | Use a contrasting focal element amid neutral repetitions to communicate differentiation. | B3 R025 |
| V-020 | Process | Explain numbered stages using a branded visual path plus semantic text. | B3 R025/R029/R030 |
| V-021 | UX | Preserve essential service tasks alongside expressive hero storytelling. | B3 R028 |
| V-022 | Editorial | Use visual pathways and selective emphasis for service/manifesto copy. | B3 R029 |
| V-023 | Proof | Pair contextual case-study metrics with relevant work imagery. | B3 R030 |
| V-024 | Brand | Carry a coherent metaphor through hero, process and footer, without blocking content. | B3 R030 |

## Execution recipes (independent engineering adaptations)
### Property discovery hero — T-010–012, AY-018–023
1. Specify offering, geography, differentiator and desired next action. For listings, use actual search as primary action when suitable; secondary may be browse or consult, not an equally prominent duplicate.
2. Design one coherent focal area; use real representative property imagery, no false trust indicators.
3. Put authentic proof and project/property cards below hero. Fields: location, unit/room type, current status, representative image. For student accommodation optionally add verified price and availability as project requirements, not creator claims.
4. Validate desktop/mobile search, card fields, current status, primary CTA visibility, keyboard interactions and accessible labels.
### Brand-led hero redesign — T-008/009, V-008/012/013/019
1. Obtain references plus reasons, emotional targets and personality. Audit offer, focal point, balance, reading order and proof.
2. Make 3 distinct original art-direction alternatives from one licensed asset; vary crop, type weight/width, contrast, background and placement deliberately. Select based on brief, not decorative complexity.
3. Build selected visual state, retain real task access, and keep key text readable at all widths. Never copy example artwork or invent exact sizes.
### Layered motion — V-001/010/014/015, T-003, AY-032–036
1. Separate independent assets, document final scene and prior states. Provide per-section trigger, layers, direction, timing, easing and responsive fallback as project choices; recording does not establish exact values.
2. Pass screenshots/state descriptions and mobile design to implementation; use CSS or appropriate existing libraries rather than requiring a demonstrated vendor.
3. Validate reduced motion, no clipping or dead scroll, keyboard usability, stable layout, loading and visual match.
### Brand-led proof and process — V-006/007/020/023/024
1. Assign real case-study results to corresponding work, client-approved visuals and contextual metrics. No invented numbers.
2. Use one brand motif across hero, numbered process and footer where useful; keep decorative paths separate from semantic ordered content.
3. Validate each metric against provided evidence, each process step understandable without animation, and real CTA behavior.
### Brief-first service site — T-005/006/008, V-018/021
1. Capture audience, pain points, differentiation, desired emotional response, brand personality, admired references and why, voice, evidence.
2. Build sitemap and low-fidelity sections before styling; ensure core action, trust, service content, price/terms where relevant, coverage and FAQs.
3. Implement consistent brand tokens and responsive layouts, then test actual service task and publish only after review.
