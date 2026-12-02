# AyzZ principle library — v0.4
Original paraphrases and skill-authored implementations. Secondary sources are provisional, not direct creator observations.

### AY-001 — Start with the client brief
- Category: direction
- Rule: Use client goals, audience and brand concept to determine the visual direction before opening the design tool.
- Evidence: [YT-009](https://www.youtube.com/watch?v=yu9f8J8SY_Y) (description, no timestamp); creator_description
- Apply: Write a brief with objective, audience, brand attributes and section purpose.
- Test: Every major section has an explicit purpose linked to the brief.
- Limits: Description/caption evidence only; no full audio or frame inspection. Application and acceptance are skill-authored.

### AY-002 — Keep creative control with the designer
- Category: workflow
- Rule: Make visual choices intentionally rather than allowing a generic AI prompt or template to determine the identity.
- Evidence: [YT-001](https://designtubes.com/watch/cMeq99fUCao) (description; chapter 00:00); [YT-002](https://designtubes.com/watch/kau9QOV1G8E) (description; chapter 00:00); creator_description
- Apply: Specify an original visual direction, then use AI for implementation.
- Test: Identify the design decisions made before generating code.
- Limits: Description/caption evidence only; no full audio or frame inspection. Application and acceptance are skill-authored.

### AY-003 — Design first, then hand off to code
- Category: workflow
- Rule: Use a prepared Figma design as an input to AI implementation, with Figma MCP where available.
- Evidence: [YT-001](https://designtubes.com/watch/cMeq99fUCao) (description; chapter 02:24); [YT-002](https://designtubes.com/watch/kau9QOV1G8E) (description; chapters 01:30, 02:30); creator_description
- Apply: Read available design frames, tokens and assets; otherwise use a labelled spec.
- Test: Compare the coded design to the approved specification; document mismatches.
- Limits: Description/caption evidence only; no full audio or frame inspection. Application and acceptance are skill-authored.

### AY-004 — Prototype motion before development
- Category: motion
- Rule: Show movement in the design phase to communicate the intended experience to clients and developers.
- Evidence: [YT-004](https://www.youtube.com/watch?v=E_6Z7EUSFu4) (description; chapters 00:34, 01:32, 31:17); [YT-009](https://www.youtube.com/watch?v=yu9f8J8SY_Y) (description, no timestamp); creator_description
- Apply: Prepare an original motion reference or storyboard before complex animation.
- Test: Motion specification contains start, end, trigger and reference.
- Limits: Description/caption evidence only; no full audio or frame inspection. Application and acceptance are skill-authored.

### AY-005 — Communicate animation explicitly
- Category: motion
- Rule: Describe each animation in a detailed prompt or provide an authored motion reference alongside a concise instruction.
- Evidence: [YT-001](https://designtubes.com/watch/cMeq99fUCao) (description; chapters 04:15, 05:58); [YT-002](https://designtubes.com/watch/kau9QOV1G8E) (description; chapter 05:40); creator_description
- Apply: For each moving element, write its states, trigger, order and easing or link a reference.
- Test: No major animated element has an unspecified behavior.
- Limits: Description/caption evidence only; no full audio or frame inspection. Application and acceptance are skill-authored.

### AY-006 — Iterate on concrete mismatches
- Category: workflow
- Rule: Inspect the first build and refine individual sections; use motion references to clarify missed interactions.
- Evidence: [YT-001](https://designtubes.com/watch/cMeq99fUCao) (description; chapters 11:03, 19:29); [YT-002](https://designtubes.com/watch/kau9QOV1G8E) (description; chapters 14:32, 16:26, 20:04); creator_description
- Apply: Capture first render, list visual differences and revise targeted sections.
- Test: Record at least one real visual review when browser tooling exists.
- Limits: Description/caption evidence only; no full audio or frame inspection. Application and acceptance are skill-authored.

### AY-007 — Refine mobile before release
- Category: responsive
- Rule: The published Figma-to-code workflow includes a mobile adaptation stage before deployment.
- Evidence: [YT-001](https://designtubes.com/watch/cMeq99fUCao) (description; chapters 20:31, 23:40); creator_description
- Apply: Check mobile layouts and motion adaptations before handoff.
- Test: Inspect desktop and mobile rendering; record untested widths.
- Limits: Description/caption evidence only; no full audio or frame inspection. Application and acceptance are skill-authored.

### AY-008 — Use design inspiration deliberately
- Category: research
- Rule: Treat high-quality references as a meaningful input to web and interface design.
- Evidence: [IG-001](https://imginn.com/p/DL2YdzfNLHH/) (caption, 2025-07-08); mirrored_caption
- Apply: Collect relevant references and describe transferable ideas, then make an original composition.
- Test: Each selected reference has a rationale; no wholesale copying.
- Limits: Description/caption evidence only; no full audio or frame inspection. Application and acceptance are skill-authored.

### AY-009 — Explore custom motion curves
- Category: motion
- Rule: The creator presents Figma Smart Animate with custom curves; exact values and use cases are not established by the caption.
- Evidence: [IG-002](https://imginn.com/p/DTX-32ygqKy/) (caption, 2026-01-11); mirrored_caption
- Apply: Consider tailored easing when a motion design benefits; choose and test project-specific curves.
- Test: Label chosen timing values as project defaults, not creator specifications.
- Limits: Description/caption evidence only; no full audio or frame inspection. Application and acceptance are skill-authored.

### AY-010 — Define the intended user behavior
- Category: direction
- Rule: Establish business purpose and desired user action before arranging the site.
- Evidence: [LI-007](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-webdesign-figma-activity-7433209323440373760-C-KD) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Record the primary user task and commercial goal separately.
- Test: Every key screen supports a named task.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-011 — Plan site architecture before visual polish
- Category: architecture
- Rule: Set page scope and homepage priorities during planning.
- Evidence: [LI-007](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-webdesign-figma-activity-7433209323440373760-C-KD) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Make a sitemap and rank sections by user need.
- Test: Navigation and section order match the plan.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-012 — Research competitors early
- Category: research
- Rule: Investigate competitors during discovery and use AI as a research aid.
- Evidence: [LI-007](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-webdesign-figma-activity-7433209323440373760-C-KD) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Compare three relevant experiences; distinguish verified observations from hypotheses.
- Test: Research notes explain the chosen differentiation.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-013 — Gather brand assets before composing
- Category: direction
- Rule: Prepare brand and visual resources before the design phase.
- Evidence: [LI-007](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-webdesign-figma-activity-7433209323440373760-C-KD) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Inventory licensed imagery, typography, logo and existing tokens.
- Test: No placeholder branding is mistaken for final assets.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-014 — Choose motion and depth deliberately
- Category: motion
- Rule: Decide whether depth and movement contribute to the brand; avoid unnecessary 3D.
- Evidence: [LI-007](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-webdesign-figma-activity-7433209323440373760-C-KD) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Use a static alternative first; justify each complex effect.
- Test: Every major effect has a stated purpose.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-015 — Use the simplest appropriate stack
- Category: workflow
- Rule: Select a development platform for the project rather than its prestige.
- Evidence: [LI-007](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-webdesign-figma-activity-7433209323440373760-C-KD) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Keep the current stack unless requirements justify migration.
- Test: No framework change without a concrete reason.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-016 — Separate base interactions from advanced motion
- Category: workflow
- Rule: The agency combines platform layout capabilities with specialised motion tools where needed.
- Evidence: [LI-007](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-webdesign-figma-activity-7433209323440373760-C-KD) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Prefer CSS for simple states; add a motion library for justified choreography.
- Test: Base content and controls work without animation.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-017 — Simulate depth with simpler media
- Category: motion
- Rule: Layered flat media and motion can substitute for some apparent 3D effects.
- Evidence: [LI-007](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-webdesign-figma-activity-7433209323440373760-C-KD) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Try original foreground/background layers with transform before WebGL.
- Test: Compare complexity and rendering performance.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-018 — Audience-specific headline
- Category: conversion
- Rule: Express the value proposition clearly for the intended audience.
- Evidence: [LI-008](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-webdesign-converstions-activity-7434175670101929985-7MKc) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Write a headline identifying the offer and target customer or outcome.
- Test: A reader can identify the offer without surrounding context.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-019 — Action-specific CTA label
- Category: conversion
- Rule: Use a concrete action rather than a vague link label.
- Evidence: [LI-008](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-webdesign-converstions-activity-7434175670101929985-7MKc) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Choose a verb and outcome that match the real destination.
- Test: CTA label accurately predicts its behavior.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-020 — Differentiate primary and secondary actions
- Category: conversion
- Rule: Make the main action stand out and give the alternative less visual emphasis.
- Evidence: [LI-008](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-webdesign-converstions-activity-7434175670101929985-7MKc) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Use filled and quiet/outline roles as appropriate.
- Test: Primary action remains visually dominant at mobile and desktop widths.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-021 — Make hero imagery communicate value
- Category: visual
- Rule: Show the product or the service outcome instead of unrelated decorative imagery.
- Evidence: [LI-008](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-webdesign-converstions-activity-7434175670101929985-7MKc) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Select original or licensed visuals tied to the offer.
- Test: Explain what each hero visual communicates.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-022 — Show credible trust evidence early
- Category: conversion
- Rule: Put relevant credibility signals near the first decision point.
- Evidence: [LI-008](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-webdesign-converstions-activity-7434175670101929985-7MKc) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Use verified customer proof, ratings or credentials only.
- Test: Each quantitative or testimonial claim has supplied evidence.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-023 — Keep language straightforward
- Category: content
- Rule: Avoid vague, complicated or jargon-heavy marketing language.
- Evidence: [LI-008](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-webdesign-converstions-activity-7434175670101929985-7MKc) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Edit copy for short direct phrases without removing required specificity.
- Test: A novice reader can explain the offer.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-024 — Use a persuasive landing-page progression
- Category: architecture
- Rule: The creator recommends progressing from introduction and problem to solution, reassurance and action.
- Evidence: [LI-009](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-conversions-leads-activity-7434825018322239488-iDk7) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Use the conversion-page recipe; adapt to audience and evidence.
- Test: Section map answers what, why, how, trust and next step.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-025 — Make benefits tangible
- Category: conversion
- Rule: Present what the buyer receives, not only a description of the business.
- Evidence: [LI-009](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-conversions-leads-activity-7434825018322239488-iDk7) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Pair each relevant feature with a user outcome.
- Test: No unsupported promises or vague benefit-only claims.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-026 — Repeat proof and a clear decision point
- Category: conversion
- Rule: Reinforce credibility before the closing conversion opportunity.
- Evidence: [LI-009](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-conversions-leads-activity-7434825018322239488-iDk7) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Place real testimonials or partner evidence before a closing CTA where relevant.
- Test: Closing action works and matches the page objective.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-027 — Provide a lower-commitment alternative
- Category: conversion
- Rule: Offer a secondary lead-capture route for visitors not ready to convert.
- Evidence: [LI-009](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-conversions-leads-activity-7434825018322239488-iDk7) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Use a relevant resource or enquiry alternative when requested.
- Test: Secondary path is optional and consent is explicit.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-028 — Scale detail to purchase complexity
- Category: architecture
- Rule: Adjust section count to the complexity of the offer.
- Evidence: [LI-009](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-conversions-leads-activity-7434825018322239488-iDk7) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Keep simple pages short and explain high-consideration purchases thoroughly.
- Test: Every section earns its space; no arbitrary count target.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-029 — Fit UX methods to the project
- Category: workflow
- Rule: Choose research activities according to project resources while maintaining core UX quality.
- Evidence: [LI-010](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-figma-webdesign-activity-7426587535449067520-Vnzp) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Record what research is necessary, done or deferred; never skip safety-critical validation.
- Test: Explicitly list missing evidence and validation risks.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-030 — Prioritise functional hierarchy
- Category: visual
- Rule: Clear messaging, actions, hierarchy and clean composition remain important on constrained projects.
- Evidence: [LI-010](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-figma-webdesign-activity-7426587535449067520-Vnzp) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Audit the reading order and user task completion before adding polish.
- Test: A user can navigate the primary path with motion disabled.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-031 — Study modern composition, not just effects
- Category: research
- Rule: Study layout structure and layers alongside animated references.
- Evidence: [LI-001](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-figma-webdesign-activity-7424167091643002880-v3wP) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Annotate alignment, overlap, focal point and spacing from authorised references.
- Test: Reference notes separate composition from interaction.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-032 — Model motion as states
- Category: motion
- Rule: Treat animations as transitions between defined visual states.
- Evidence: [LI-001](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-figma-webdesign-activity-7424167091643002880-v3wP) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Create a state table including position, scale, opacity and trigger.
- Test: Each animated element has a defined resting state.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-033 — Analyse ordering and easing
- Category: motion
- Rule: Study entry order, delays, timing and easing in motion examples.
- Evidence: [LI-001](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-figma-webdesign-activity-7424167091643002880-v3wP) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Build an original timing diagram and tune in preview.
- Test: Sequence is inspectable and reduced-motion variant exists.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-034 — Learn by active reproduction and experimentation
- Category: learning
- Rule: Practice motion and layout rather than only consuming tutorials.
- Evidence: [LI-001](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-figma-webdesign-activity-7424167091643002880-v3wP) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Use authorised practice assets and recreate a mechanism, then adapt it to an original project.
- Test: Demonstrate a working original variation.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-035 — Design the final state first
- Category: motion
- Rule: Finish the intended composition before constructing its preceding animation states.
- Evidence: [LI-002](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_figma-figmatutorial-uiux-activity-7300487402563801088-9dDi) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Implement the readable settled state first; derive initial transforms from it.
- Test: Content is visible and functional even if JS fails.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-036 — Build staged transitions
- Category: motion
- Rule: Use successive frame states to choreograph movement and changes in scale and color.
- Evidence: [LI-002](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_figma-figmatutorial-uiux-activity-7300487402563801088-9dDi) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Create a named timeline; map each property to a state.
- Test: No accidental snapping or inaccessible hidden content.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-037 — Prototype configurable motion components
- Category: tools
- Rule: Preview and adjust reusable motion components in design tooling.
- Evidence: [LI-003](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_design-figma-uiux-activity-7362446495578570753-DhOK) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Evaluate a plugin or local sandbox before committing; inspect permissions.
- Test: Motion parameters are editable and demonstrated.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-038 — Represent category navigation as variants
- Category: components
- Rule: Use distinct expanded and collapsed category states, coordinated with category selection.
- Evidence: [LI-004](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_webdesign-webdesigner-uidesign-activity-7435991449520865280-ZD1H) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Drive panel visibility and navigation from one active index.
- Test: Controls and visible panel agree after rapid navigation.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-039 — Synchronise visual navigation cues
- Category: components
- Rule: Coordinate the displayed category number and media with active category changes.
- Evidence: [LI-004](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_webdesign-webdesigner-uidesign-activity-7435991449520865280-ZD1H) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Bind index label, thumbnail selection and content to shared state.
- Test: Keyboard, arrows and touch all preserve state consistency.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-040 — Compose foreground and background separately
- Category: visual
- Rule: A demonstrated illustrated interface uses layered imagery, text and controls.
- Evidence: [LI-005](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_figma-figmatutorial-uichallange-activity-7296212445927206947-vyXW) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Design original foreground/background assets and navigation layers.
- Test: Text remains legible over visuals; do not copy characters or composition wholesale.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-041 — Use reusable design tokens
- Category: design-system
- Rule: Keep colour, type, spacing, grid and effects consistent through a shared system.
- Evidence: [LI-006](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_figma-figmatutorial-uichallange-activity-7297613696464281600-SMIt) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Reuse existing CSS variables or design library and define missing semantic roles.
- Test: Repeated components use tokens instead of arbitrary local values.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-042 — Customise reusable component libraries
- Category: design-system
- Rule: Configure a reusable component base for the project rather than rebuilding every piece.
- Evidence: [LI-006](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_figma-figmatutorial-uichallange-activity-7297613696464281600-SMIt) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Audit component variants and consolidate repeated patterns.
- Test: Buttons, inputs and states share consistent definitions.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-043 — Create glass using layered treatments
- Category: visual
- Rule: The tutorial combines a directional translucent fill, graduated outline and background blur.
- Evidence: [LI-011](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-uiuxdesign-uiuxdesigner-activity-7295819817532465153-LijB) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Create an original translucent surface with a subtle gradient border and backdrop-filter fallback.
- Test: Contrast remains sufficient on light and dark imagery.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-044 — Use richer motion prototypes when needed
- Category: workflow
- Rule: The agency sometimes uses dedicated motion tooling when Figma is insufficient.
- Evidence: [LI-012](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-webdesign-figma-activity-7432021482010112000-D6Zz) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Escalate to an authored video/storyboard for complex motion only.
- Test: A developer can implement from the reference without guessing.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-045 — Use asynchronous design review
- Category: workflow
- Rule: Recorded walkthroughs support client feedback and design explanations.
- Evidence: [LI-012](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-webdesign-figma-activity-7432021482010112000-D6Zz) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Provide a short annotated preview or changelog with specific questions.
- Test: Reviewer can locate each issue and proposed fix.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-046 — Systematise agency work
- Category: workflow
- Rule: Centralise timelines, operating procedures and client workflow information.
- Evidence: [LI-012](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_uiux-webdesign-figma-activity-7432021482010112000-D6Zz) (published post transcript; no verified timecode); creator_post_transcript
- Apply: Store project brief, decisions, milestones and handoff notes in one authorised workspace.
- Test: Each project has an owner and current status.
- Limits: Text transcript only; on-screen measurements and exact settings unverified. Application and acceptance are independently authored.

### AY-047 — Use purposeful colour associations
- Category: colour
- Rule: Choose colours with the intended audience and emotional direction in mind.
- Evidence: [YT-011](https://www.youtube.com/watch?v=uSbsK2KVXRA) (indexed video description; no timestamp); creator_description
- Apply: Document desired mood and compare against approved brand colours.
- Test: Colour choices support the brief; avoid claiming universal psychological effects.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-048 — Separate palette roles
- Category: colour
- Rule: Distinguish primary, secondary and neutral colours.
- Evidence: [YT-011](https://www.youtube.com/watch?v=uSbsK2KVXRA) (indexed video description; no timestamp); creator_description
- Apply: Map the approved palette to semantic tokens for brand, surface, text and support.
- Test: Roles remain consistent across components.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-049 — Use 60:30:10 as a composition guide
- Category: colour
- Rule: Use the 60:30:10 colour distribution heuristic to balance a composition.
- Evidence: [YT-011](https://www.youtube.com/watch?v=uSbsK2KVXRA) (indexed video description; no timestamp); creator_description
- Apply: Assign dominant, supporting and accent roles; inspect representative pages rather than force exact pixels.
- Test: Accent remains selective and contrast passes; exceptions explained.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-050 — Align to a responsive grid
- Category: layout
- Rule: Organise content using a twelve-column or equivalent responsive grid.
- Evidence: [LI-013](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_websitedesign-webui-uiux-activity-7299732137585352705-Ig2H) (creator post body/caption; no timestamp); creator_caption
- Apply: Define column spans, gutters and responsive layout behavior; preserve existing grid if suitable.
- Test: Related edges align across sections at each tested width.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-051 — Use intentional whitespace
- Category: layout
- Rule: Give content sufficient separation and internal breathing room.
- Evidence: [LI-013](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_websitedesign-webui-uiux-activity-7299732137585352705-Ig2H) (creator post body/caption; no timestamp); creator_caption
- Apply: Use shared spacing tokens and distinguish within-group from between-group gaps.
- Test: No accidental crowding or inconsistent peer spacing.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-052 — Limit font families
- Category: typography
- Rule: Keep the number of typefaces to two or three at most in typical clean layouts.
- Evidence: [LI-013](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_websitedesign-webui-uiux-activity-7299732137585352705-Ig2H) (creator post body/caption; no timestamp); creator_caption
- Apply: Inventory existing families; reuse brand fonts and remove unjustified extras.
- Test: Font family choices have explicit roles.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-053 — Keep the palette restrained
- Category: colour
- Rule: Limit palette variety to clear primary, secondary and accent roles.
- Evidence: [LI-013](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_websitedesign-webui-uiux-activity-7299732137585352705-Ig2H) (creator post body/caption; no timestamp); creator_caption
- Apply: Consolidate accidental hard-coded colours into existing semantic tokens.
- Test: No unexplained decorative colours.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-054 — Use visual emphasis to communicate priority
- Category: layout
- Rule: Use size, weight and placement to establish reading order.
- Evidence: [LI-013](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_websitedesign-webui-uiux-activity-7299732137585352705-Ig2H) (creator post body/caption; no timestamp); creator_caption
- Apply: Identify primary heading, secondary content and action hierarchy before styling.
- Test: A scan of the page reveals its main purpose without reading everything.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-055 — Adapt the layout across device sizes
- Category: layout
- Rule: Use flexible grids, scalable imagery and suitable breakpoints.
- Evidence: [LI-013](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_websitedesign-webui-uiux-activity-7299732137585352705-Ig2H) (creator post body/caption; no timestamp); creator_caption
- Apply: Test representative narrow, medium and wide viewports and repair overflow.
- Test: Content and primary actions remain readable and usable.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-056 — Choose type for usefulness rather than novelty
- Category: typography
- Rule: Select fonts that work across required scales and suit client contexts, rather than chasing trends.
- Evidence: [LI-014](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_media-attachment-activity-7457006156226600960-BozW) (creator post body/caption; no timestamp); [YT-015](https://www.youtube.com/watch?v=_Lu3K9GCU38) (creator description, no timestamp); creator_caption
- Apply: Test heading, body, button and small labels with actual copy.
- Test: No clipping or hard-to-read supporting text; actual creator font list remains unknown.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-057 — Tune acceleration and deceleration
- Category: motion
- Rule: Treat easing as essential to the quality of an animation.
- Evidence: [LI-016](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_media-attachment-activity-7459361672923803648-AcGf) (creator post body/caption; no timestamp); creator_caption
- Apply: Review timing curves in a prototype; choose a project-specific curve and compare with linear motion.
- Test: Motion settles naturally without accidental jumps; exact creator values not claimed.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-058 — Design the footer intentionally
- Category: layout
- Rule: Treat the footer as part of the designed experience, not leftover space.
- Evidence: [LI-017](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_media-attachment-activity-7455647367330086912-KKTi) (creator post body/caption; no timestamp); creator_caption
- Apply: Design final CTA, links and brand closure; animate only when appropriate.
- Test: Footer is coherent, navigable and responsive.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-059 — Make motion serve content
- Category: motion
- Rule: Prefer movement that reinforces the content rather than decorative spectacle.
- Evidence: [LI-018](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_media-attachment-activity-7460539454529794048-DcEu) (creator post body/caption; no timestamp); creator_caption
- Apply: Give each interaction a stated purpose; remove motion without a purpose.
- Test: Key tasks remain available with motion disabled.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-060 — Plan information architecture
- Category: ux
- Rule: Organise user flows and page structure before detailed visual work.
- Evidence: [LI-019](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_heres-a-road-map-that-top-uiux-designers-activity-7142725233672712192-6Tm6) (creator post body/caption; no timestamp); creator_caption
- Apply: Map key tasks and navigation paths; use a sitemap or flow diagram.
- Test: Each major user goal has a coherent path.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-061 — Test with representative users
- Category: ux
- Rule: Validate usability with real users and refine based on feedback.
- Evidence: [LI-019](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_heres-a-road-map-that-top-uiux-designers-activity-7142725233672712192-6Tm6) (creator post body/caption; no timestamp); creator_caption
- Apply: Define task scenarios and record observed issues when participants are available.
- Test: Report actual testing separately from heuristic review.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-062 — Prepare a clear design handoff
- Category: workflow
- Rule: Provide developers with a comprehensive design package.
- Evidence: [LI-019](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_heres-a-road-map-that-top-uiux-designers-activity-7142725233672712192-6Tm6) (creator post body/caption; no timestamp); creator_caption
- Apply: Specify components, states, assets, layouts and interaction behavior.
- Test: No unresolved critical interaction or asset ambiguity.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-063 — Prioritise task completion over style
- Category: ux
- Rule: Visual appeal does not compensate for confusing navigation or abandoned tasks.
- Evidence: [LI-020](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_ui-ux-usercentereddesign-activity-7261663958699307009-3rEy) (creator post body/caption; no timestamp); creator_caption
- Apply: Identify task failures and fix clarity before adding polish.
- Test: Critical tasks pass available usability tests; no invented user feedback.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-064 — Account for both sides of a marketplace
- Category: ux
- Rule: Address the learner and mentor problems together when designing two-sided features.
- Evidence: [WEB-005](https://ayzzthedesigner.framer.website/thought-cloud) (case study text; project process/goals/lessons); case_study_inference
- Apply: Map each actor’s tasks, constraints and incentives.
- Test: Both actor flows have explicit success conditions.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-065 — Adapt wireframing to constraints
- Category: workflow
- Rule: In the Thought Cloud project, research sketches substituted for formal wireframes under constraints.
- Evidence: [WEB-005](https://ayzzthedesigner.framer.website/thought-cloud) (case study text; project process/goals/lessons); case_study_inference
- Apply: When justified, retain sketches and task flows while skipping duplicate artifacts.
- Test: Trade-off documented; research and interaction decisions retained.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-066 — Audit accessibility as a redesign goal
- Category: ux
- Rule: Treat insufficient colour contrast as a usability issue, not just an aesthetic one.
- Evidence: [WEB-006](https://ayzzthedesigner.framer.website/dogger) (case study text; project process/goals/lessons); case_study_inference
- Apply: Check contrast with applicable accessibility thresholds and repair failures.
- Test: Actual contrast results recorded.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-067 — Remove checkout friction
- Category: ux
- Rule: Identify and streamline confusing or lengthy checkout tasks.
- Evidence: [WEB-006](https://ayzzthedesigner.framer.website/dogger) (case study text; project process/goals/lessons); case_study_inference
- Apply: Map steps, remove unnecessary inputs and preserve validation and payment safeguards.
- Test: Test completion path including errors.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-068 — Measure redesign results
- Category: ux
- Rule: Use outcome metrics and usability feedback to evaluate a redesign.
- Evidence: [WEB-006](https://ayzzthedesigner.framer.website/dogger) (case study text; project process/goals/lessons); case_study_inference
- Apply: Define baseline and target metrics before release; distinguish observed and expected outcomes.
- Test: Report only measured results; creator case metrics are self-reported, not promises.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-069 — Reduce fragmented tool workflows
- Category: ux
- Rule: Integrate related capabilities when switching between tools is a real user problem.
- Evidence: [WEB-007](https://ayzzthedesigner.framer.website/oneai) (case study text; project process/goals/lessons); case_study_inference
- Apply: Map common workflows and design a consistent path between related tools.
- Test: The integrated path removes unnecessary switching without adding clutter.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-070 — Use informal insight when formal research is constrained
- Category: ux
- Rule: Obtain feedback from potential users even when formal research is unavailable.
- Evidence: [WEB-007](https://ayzzthedesigner.framer.website/oneai) (case study text; project process/goals/lessons); case_study_inference
- Apply: Record source, sample limitations and unresolved assumptions.
- Test: No informal input is represented as rigorous validation.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-071 — Separate business and user objectives
- Category: ux
- Rule: Identify organisational outcomes and user needs independently.
- Evidence: [WEB-008](https://ayzzthedesigner.framer.website/pfand-casestudy) (case study text; project process/goals/lessons); case_study_inference
- Apply: Write both goal sets and map decisions to each.
- Test: Conflicts are explicit and prioritised.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-072 — Observe real-world tasks
- Category: ux
- Rule: Use contextual inquiry to understand existing behaviour and friction.
- Evidence: [WEB-008](https://ayzzthedesigner.framer.website/pfand-casestudy) (case study text; project process/goals/lessons); case_study_inference
- Apply: When authorised, observe task steps and identify workarounds; supplement with discussion.
- Test: Findings distinguish observation from interpretation.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-073 — Translate research into user journeys
- Category: ux
- Rule: Use research findings to define problems and map journeys.
- Evidence: [WEB-008](https://ayzzthedesigner.framer.website/pfand-casestudy) (case study text; project process/goals/lessons); case_study_inference
- Apply: Map stages, pain points and opportunities with evidence links.
- Test: Personas and journeys are evidence-based or clearly labelled hypotheses.
- Limits: Text-level evidence only. Application and acceptance are skill-authored; case study lessons are context-specific.

### AY-074 — Reduce decision complexity
- Category: ux
- Rule: Reduce unnecessary simultaneous choices to make decisions easier.
- Evidence: [LI-025](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_learndesign-designtips-ux-activity-7142527582243119105-o5BX) (caption, Hick’s law); creator_caption
- Apply: Group options; preserve access to necessary alternatives through progressive disclosure.
- Test: A first-time user can identify the next action without hiding required choices.
- Limits: Creator text only; no visual review. Application and test are skill-authored.

### AY-075 — Make targets easy to reach
- Category: ux
- Rule: Target size and distance affect ease of interaction.
- Evidence: [LI-025](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_learndesign-designtips-ux-activity-7142527582243119105-o5BX) (caption, Fitts’s law); creator_caption
- Apply: Use comfortably sized controls and position related actions near the relevant content.
- Test: Check touch and keyboard usability at narrow widths; numeric target sizes are independent accessibility defaults.
- Limits: Creator text only; no visual review. Application and test are skill-authored.

### AY-076 — Group by proximity
- Category: layout
- Rule: Spatial closeness communicates relationships.
- Evidence: [LI-025](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_learndesign-designtips-ux-activity-7142527582243119105-o5BX) (caption, proximity); creator_caption
- Apply: Use tighter gaps within groups and clearer separation between groups.
- Test: Labels, values and actions are visually associated with the right component.
- Limits: Creator text only; no visual review. Application and test are skill-authored.

### AY-077 — Retain familiar interaction conventions
- Category: ux
- Rule: Leverage patterns users already know rather than reinventing routine interactions.
- Evidence: [LI-025](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_learndesign-designtips-ux-activity-7142527582243119105-o5BX) (caption, Jakob’s law); creator_caption
- Apply: Use familiar navigation, form and control behavior; reserve novelty for noncritical visual expression.
- Test: Users can identify controls without special instructions.
- Limits: Creator text only; no visual review. Application and test are skill-authored.

### AY-078 — Explore distinct creative directions before approval
- Category: workflow
- Rule: Offer different visual directions before committing to one concept.
- Evidence: [LI-026](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_website-webdesign-smallbusinesstips-activity-7328058092552650752-rHHb) (published transcript, final segment); published_transcript
- Apply: Prepare up to three genuinely distinct concepts where scope permits; compare against brief.
- Test: Approved concept has clear rationale and no accidental mix of directions.
- Limits: Creator text only; no visual review. Application and test are skill-authored.

### AY-079 — Adapt generated wireframes to actual brand
- Category: workflow
- Rule: Use generated structure as a starting point, then apply real brand colours, type and component styling.
- Evidence: [LI-026](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_website-webdesign-smallbusinesstips-activity-7328058092552650752-rHHb) (published transcript, style-guide segment); published_transcript
- Apply: Generate or sketch sitemap and wireframes; replace placeholder style tokens and customise cards, buttons and imagery.
- Test: Final design uses approved project tokens and content.
- Limits: Creator text only; no visual review. Application and test are skill-authored.

### AY-080 — Design pricing for decision clarity
- Category: conversion
- Rule: Pricing tier presentation and hierarchy should help users compare and select an appropriate offer.
- Evidence: [LI-027](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_media-attachment-activity-7458818208289107968-Dgeu) (creator caption); creator_caption
- Apply: Use consistent comparison rows and honest emphasis for a genuinely appropriate plan.
- Test: Prices, differences and CTAs are legible; recommended labels are justified; no deceptive anchoring.
- Limits: Creator text only; no visual review. Application and test are skill-authored.

### AY-081 — Coordinate spatial relationships in motion
- Category: motion
- Rule: Consider how moving elements relate spatially, not just isolated easing or duration.
- Evidence: [LI-028](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_media-attachment-activity-7459814686524620800-yUPM) (creator captions); [LI-029](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_media-attachment-activity-7458636971813437440-WjK3) (creator captions); creator_caption
- Apply: Describe which elements move relative to each other and coordinate their timing.
- Test: Review intermediate states for accidental overlap, jumps and misleading motion.
- Limits: Creator text only; no visual review. Application and test are skill-authored.

### AY-082 — Diversify inspiration sources
- Category: direction
- Rule: Do not depend on a single repetitive algorithmic inspiration feed.
- Evidence: [LI-030](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_media-attachment-activity-7457368542724874240-aS66) (creator caption); creator_caption
- Apply: Collect relevant examples from varied, design-specific sources; record the reason for each.
- Test: Reference board contains distinct approaches, not near-duplicates.
- Limits: Creator text only; no visual review. Application and test are skill-authored.

### AY-083 — Record the motion prototype for handoff
- Category: workflow
- Rule: Use a recorded interactive prototype to communicate the intended experience.
- Evidence: [YT-007](https://designtubes.com/channel/UCgUqZ2jlP5pATbBcua4E0SA) (creator video description); creator_description
- Apply: Create a short recording or equivalent state-by-state spec for complex interactions.
- Test: Developer can identify trigger, sequence and final state without guessing.
- Limits: Creator text only; no visual review. Application and test are skill-authored.

### AY-084 — Use a defined type scale
- Category: typography
- Rule: Use a systematic type hierarchy instead of choosing font sizes ad hoc.
- Evidence: [WEB-012](https://pictame.com/en/discover/hashtag/hierarchy-typography) (indexed caption attributed to creator); secondary_index
- Apply: Define semantic type tokens and verify readable hierarchy at multiple widths.
- Test: All type roles have documented sizes; no claim of exact creator scale.
- Limits: Original reel URL and footage unavailable; rule supported by attributed indexed caption only.

### AY-085 — Show resting and interactive states explicitly
- Category: motion
- Rule: For complex hover motion, supply both designed states to avoid guessed geometry.
- Evidence: [WEB-011](https://homus.dev/talks/build-and-animate-award-winning-websites-using-claude) (secondary walkthrough section 10); secondary_summary
- Apply: Specify rest, hover and focus states; map changing properties and unchanged elements.
- Test: Rest/hover/focus match approved state spec; no unwanted child transforms.
- Limits: Secondary account of YT-002; not direct viewing; recipe is original adaptation.

### AY-086 — Keep scroll transitions connected
- Category: motion
- Rule: Avoid excessive empty scroll distance between a motion sequence and the following content.
- Evidence: [WEB-011](https://homus.dev/talks/build-and-animate-award-winning-websites-using-claude) (secondary walkthrough section 15); secondary_summary
- Apply: Specify the end of any pinned scene and entry of next section; tune in browser.
- Test: No unexplained dead scroll or inaccessible content.
- Limits: Secondary account of YT-002; not direct viewing; project-specific timing.

### AY-087 — Scope transforms to the correct element
- Category: motion
- Rule: Animate the intended subelement rather than inadvertently transforming the whole component.
- Evidence: [WEB-011](https://homus.dev/talks/build-and-animate-award-winning-websites-using-claude) (secondary walkthrough section 15); secondary_summary
- Apply: Apply transforms to icon or named layer; keep parent and unrelated decoration stable.
- Test: Inspect computed transforms and geometry of unaffected siblings.
- Limits: Secondary account of YT-002; not direct viewing.

### AY-088 — Coordinate text reveal and depth
- Category: motion
- Rule: A demonstration uses staggered text reveal and depth cues through scale and layering.
- Evidence: [WEB-011](https://homus.dev/talks/build-and-animate-award-winning-websites-using-claude) (secondary walkthrough section 6); secondary_summary
- Apply: For suitable projects, animate text groups and use independent depth layers; keep accessible text visible without animation.
- Test: Text remains readable and semantic; layers do not obscure action controls.
- Limits: Specific example, not universal creator rule; no precise measurements verified.

### AY-089 — Replace generic effects with designed references
- Category: direction
- Rule: When a generated visual effect misses the intended appearance, provide a designed reference.
- Evidence: [WEB-011](https://homus.dev/talks/build-and-animate-award-winning-websites-using-claude) (secondary walkthrough section 15); secondary_summary
- Apply: Create an original effect asset or visual spec and target the discrepancy.
- Test: Browser rendering is compared with approved reference; asset rights checked.
- Limits: Secondary account of YT-002; no source assets reproduced.

### AY-090 — Separate portfolio proof from acquisition
- Category: agency
- Rule: A portfolio helps persuade prospective clients; it does not replace a client acquisition process.
- Evidence: [LI-032](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_design-freelance-ui-activity-7434160115315941376-sow9) (published transcript, acquisition discussion); published_transcript
- Apply: Maintain proof of work alongside a permission-respecting outreach or content plan.
- Test: Define both proof and acquisition channel; no promised leads.
- Limits: Creator text only; no visual review. Application and test are skill-authored.

### AY-091 — Publish consistently on a chosen channel
- Category: agency
- Rule: Consistent organic publishing can help create opportunities beyond a static portfolio.
- Evidence: [LI-032](https://www.linkedin.com/posts/abdul-mutakabar-ayaz_design-freelance-ui-activity-7434160115315941376-sow9) (published transcript, organic content discussion); published_transcript
- Apply: Choose a relevant channel and feasible cadence; publish original work and track meaningful inquiries.
- Test: Content plan includes cadence and feedback; no guaranteed results.
- Limits: Creator text only; no visual review. Application and test are skill-authored.
