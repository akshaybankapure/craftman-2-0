# Craftman product note

Version: 1.0 · Research date: 2026-09-23 · Status: product proposal, not a shipped-capability claim.

## 1. The product we are building

Craftman should become the shared decision workspace for a real-estate project: the place where an acquisition question becomes a testable site, a design becomes a coordinated model, and a model becomes an accountable delivery record. Its center is a semantic building model connected to requirements, assumptions, evidence, costs, issues and decisions.

The immediate promise is concrete: **take a residential site from an uncertain brief to several editable, measurable, reviewable development options without recreating the project in separate tools.** The broader ambition covers multiple buildings, land development, mixed uses, engineering coordination, construction handoff and asset operations. That broader ambition is a sequence of validated releases, not a claim that every project type is supported now.

“All real-estate projects” means a common project backbone with explicit capability packs. A detached home, a rental apartment building, a warehouse and a hospital can share identity, geometry, evidence, permissions and versioning. They cannot share one unqualified layout solver, one cost model or one regulatory checklist. A capability pack defines supported typologies, jurisdictions, analysis fidelity, required inputs and known exclusions.

## 2. The problem worth owning

Teams lose time at the boundaries between their tools. A change in the apartment mix changes circulation, facade opportunities, quantities and revenue assumptions. The financial workbook often remains on the previous scheme. The consultant receives geometry without the assumptions that produced it. The client approves a picture while the designer continues changing the underlying plan. Reusable firm knowledge becomes a folder of old files rather than a controlled design system.

Craftman should make those dependencies visible. Each decision should answer: what changed, which requirements it satisfies, what it costs, which analyses are stale, which source supports the result, and who can approve the next step. The product earns trust when it exposes a missing input or an infeasible brief before presenting an attractive design.

The first customer is a residential architecture practice working closely with a small or midsize developer. The first buying conversation is about concept turnaround, option quality and dependable handoff. Enterprises and specialist sectors come later, after the shared workflow works on real projects.

## 3. Reference products and the design principles they suggest

The competitor review is a study of product patterns, not a claim of independently measured superiority. The detailed observations and sources live in [Reference research](REFERENCE_RESEARCH.md).

- Finch suggests that reusable planning knowledge belongs inside generation rather than in a separate reference folder.
- TestFit suggests that site capacity and investment assumptions should be evaluated on the same alternative.
- Architechtures suggests a short feedback loop between entered requirements, editable geometry and project quantities.
- Forma suggests that environmental comparison belongs early enough to influence form and site organization.
- Maket suggests that an approachable first experience should accept familiar inputs and make the next edit obvious.
- Snaptrude suggests that program tables, spatial editing and presentations should remain connected.
- Hypar suggests that program-driven planning and repeatable design logic deserve explicit product surfaces.

These are our interpretations of documented product workflows. They do not authorize copying proprietary code, branding, datasets, model outputs or distinctive interface assets. Craftman should implement original workflows around its own model and retain required third-party license notices.

## 4. A continuous project lifecycle

### Discover and qualify

A developer adds a site to a project pipeline, records the source and reliability of its boundary, and lists unresolved assumptions. The team separates the parcel being evaluated from the development scenario being tested. Unknown utility capacity, geotechnical information or adopted rules remain unknown; they are not replaced with convenient guesses.

### Define the brief

The architect converts a narrative and room schedule into a versioned program: unit mix, area ranges, adjacency needs, parking, accessibility objectives, public and private space, and financial limits. Required constraints and negotiable preferences remain distinct. The client can inspect an unresolved requirement before it becomes a modeling problem.

### Explore the site and building

The team evaluates envelopes, access, open space, parking and massing before committing to detailed units. A chosen massing scheme can produce floor plates, cores, unit boundaries and room graphs. Generation respects locked geometry, site restrictions and selected planning libraries. An infeasible request returns a useful explanation, not an invalid model or a silent relaxation.

### Compare the consequences

Every alternative has a reproducible identity. Its plan, area definitions, cost assumptions and analysis results belong to that identity. Designers compare component metrics rather than a mysterious quality score. Developers can ask how a lower unit count changes revenue assumptions while architects can show the improvement in circulation or daylight potential.

### Refine and coordinate

Direct editing remains the fastest route for familiar operations. The co-designer proposes bounded changes with preview, rationale and undo. Consultants receive a model with explicit discipline state and can return issues tied to persistent element identifiers. A coordination approval applies to a named snapshot and scope; it is not a blanket professional certification.

### Decide and deliver

A review package contains the selected scenario, assumptions, exclusions, alternatives considered and unresolved issues. A later export regenerates from that same snapshot or clearly declares a newer revision. Construction and operational teams eventually reuse those identities for changes, inspections, equipment records and handover evidence.

## 5. The product pillars

### One model, multiple trustworthy views

Plan, model, schedule, cost workbook, report and issue list are projections of shared semantics. A representation may simplify detail but must expose its limitations. An illustrative render never replaces survey dimensions or engineering state.

### Requirements that remain inspectable

Every hard constraint has an origin: project requirement, firm standard, verified code clause or geometric invariant. Preferences have weights and allowed tradeoffs. Overrides require a recorded reason and permission; they do not silently turn a legal restriction into a soft preference.

### Alternatives with memory

A scenario stores its source snapshot, program, site, library versions, solver configuration, seed, assumptions and analysis receipts. Forking an option preserves the parent. Accepted and rejected proposals are useful history, not training permission for external providers.

### Intelligence under professional control

Deterministic tools handle measurement and known rules. Model providers interpret ambiguous intent, summarize evidence and propose structured operations. They do not make unsourced engineering calculations or bypass command validation. Participation settings are per discipline; high autonomy does not create professional approval.

### Evidence attached to consequential claims

Cost rates carry source and date. Environmental results carry geometry and weather versions. Regulations carry jurisdiction, adoption, edition and clause. Imported drawings carry scale confidence. Every result can be valid, stale, incomplete or unsupported without pretending that all those states mean failure.

### A useful exchange with existing practice

Craftman must improve the path into established CAD, BIM, engineering and document systems. Open formats and loss reports take priority over a large logo wall of nominal integrations. Consultants should know what survived an export and what needs rebuilding.

## 6. Product surfaces

The product has a portfolio workspace, a project workspace and a studio. The portfolio is for finding projects and comparing like-for-like scenarios. The project workspace contains briefs, versions, people, issues, sources and deliverables. The studio is a canvas with contextual tools, program tables, analysis overlays and an inspector.

Different roles see different starting points without creating separate truths. A developer starts with capacity, assumptions and scenario economics. An architect starts with the program and plan. An engineer starts with a discipline model and unresolved coordination. A client starts with an understandable comparison and requested decisions. A phone favors review, comments, simple edits and capture; a desktop exposes precise drafting and advanced analysis.

See [Information architecture](INFORMATION_ARCHITECTURE.md) for navigation, interaction contracts and empty/error states.

## 7. Where Craftman can be distinctive

The proposed differentiation is the connection between **design intent, physical model, deal assumptions and decision history**. A useful comparison is not just “Option B has more area.” It is “Option B adds two units under this area definition, needs more parking under this project assumption, has an unresolved core issue, and changes the cost model using these rates.”

A second distinction is disciplined reuse. A firm should be able to encode a unit family, a circulation strategy, an assembly and a review checklist without obscuring the source or applicability of each. The system should show where a template has been locally overridden and what an update would affect.

A third distinction is selective recomputation. A door change should not trigger every simulation. A window change should invalidate the relevant environmental and quantity results, preserve unrelated analysis, and combine related findings into a useful proposal.

These are differentiation hypotheses. They must be validated with observed project work and reliable comparative fixtures; they are not claims that competitors lack these abilities.

## 8. Scope by project type

The first expansion is small multifamily housing with multiple storeys, units and cores, including an explicit parking concept. Townhouses and low-rise mixed-use follow once site and unit semantics are stable. Commercial fit-outs, offices and hospitality need occupancy and space-program packs. Industrial/logistics needs circulation, loading and yard logic. Healthcare, data centers and large campuses require specialist domain validation and should initially be review/import workflows, not automatic design promises.

Renovation is a separate input-confidence problem. Existing conditions, retained elements, demolition and new construction need separate states and quantities. An uploaded scan does not become a verified as-built drawing because it has been vectorized.

[Capability map](CAPABILITY_MAP.md) defines the common modules and [Roadmap](ROADMAP_AND_RELEASE_GATES.md) defines the gates for enabling them.

## 9. Current implementation and the next gap

Baseline commit: `5145d0b`. The repository implements a bounded single-storey, rectangular-site workflow: one to three bedrooms, seeded NSGA-II over a constructive partition family, semantic 2D/3D views, basic furniture and glazing suggestions, quantity calculations, sourced rate entry, local project storage, accounts backed by PostgreSQL, command history and session undo/redo.

It does not implement irregular-site packing, multi-building or multi-storey semantics, parking layout, usable professional circulation analysis, statutory compliance, full structural or MEP analysis, IFC exchange or external reasoning-provider execution. The existing glazing ratio is not a daylight simulation; the existing three-rate estimate is not a project development budget.

The next product increment must repair the limits that make the current demo narrow: explicit program tables, room minimum/maximum areas, site provenance, trustworthy snapshot persistence and schema evolution. It should then introduce multiple storeys and units through the canonical model, rather than visually copying the current ground-floor mesh.

## 10. Release contract

A feature is ready only when its entire user journey works: inputs, permission, command, validation, useful result, inspection, history, export behavior and failure path. A generated layout is not accepted because it looks plausible. A supported file format is not accepted because a file downloads. A simulation is not accepted without a numerical or comparative fixture and a method receipt.

We will publish a capability manifest per release. It names supported project types, input limits, analysis fidelity, export fidelity, configured services and known exclusions. “Unsupported” remains a valid, useful product outcome.

All future features in this folder are proposed unless a baseline column explicitly identifies a smaller existing capability. The story library defines target acceptance; a partial baseline is not a completed story.

## 11. Business model hypothesis

The initial package should sell a repeatable residential feasibility workflow, not an unbounded claim to automate a practice. Seats, active projects, computation and storage have different costs and should be measured separately. A simple studio tier, a coordination/team tier and an enterprise administration tier are candidates for customer testing. High-cost simulations need visible consumption controls and project budgets.

Do not publish prices or savings claims until pilot evidence supports them. Do not charge for opening, backing up or safely exporting a user's own semantic data as an accidental consequence of expired compute credits. Detailed hypotheses are in [Commercial strategy](COMMERCIAL_STRATEGY.md).

## 12. Success, failure and the first proof

The north-star outcome is a **reviewable feasibility decision reached with less reconstruction work and no hidden degradation in result quality**. Measure the time from an accepted brief to a signed-off concept snapshot, the number of independently valid alternatives, the proportion of results traceable to inputs, and the rework needed after consultant handoff.

An impressive generation count is not enough. We should stop and investigate if users repeatedly redraw exported models, ignore the program, work around unexplained rejections, or keep a separate spreadsheet because they cannot trust scenario identity.

The first proof is a small residential practice completing a real, anonymized feasibility study: an imported site, explicit constraints, several valid development options, a chosen floor/unit strategy, sourced cost assumptions, an understandable review package and a consultant handoff. The proposal remains preliminary wherever professional or regulatory validation is absent.
