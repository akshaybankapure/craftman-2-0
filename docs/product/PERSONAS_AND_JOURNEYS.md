# Personas, jobs and end-to-end journeys

Status: proposed discovery hypotheses. Role labels are not assumptions about any individual person's competence. Validate them through observed work and artifact review.

## People and their decisions

| Persona                           | Primary job                                           | Inputs they trust                                        | Result they need                                       | Main failure to avoid                                   |
| --------------------------------- | ----------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------- |
| Developer / acquisition lead      | Decide whether a site merits further investment       | Survey, program, assumptions, comparable scenario data   | Capacity range and explicit unresolved risks           | Attractive plans detached from the deal                 |
| Architect / project lead          | Create and defend a coherent design                   | Brief, geometry, firm knowledge, consultant feedback     | Editable options and a controlled baseline             | Repeated rebuilding after each iteration                |
| Design architect / technician     | Make precise spatial changes                          | Dimensions, constraints, references                      | Fast canvas editing and predictable regeneration       | Losing carefully edited geometry                        |
| Civil / site engineer             | Test access, levels, drainage and servicing           | Survey and terrain with datum                            | Site constraints and civil quantities                  | Treating low-resolution context as survey data          |
| Structural engineer               | Understand load path and coordinate a reviewed system | Explicit geometry, loads, materials and code context     | Traceable preliminary analysis and issues              | Implied approval from an unverified solver              |
| MEP engineer                      | Coordinate connected services and maintenance space   | Fixtures, demand inputs, shafts and obstacles            | Alternative routes, calculations and clash evidence    | A route that fits geometrically but fails hydraulically |
| Quantity surveyor / estimator     | Price defined scope and explain changes               | Measurement rules and sourced rates                      | Auditable quantities and delta estimates               | Double counting or unpriced scope hidden in totals      |
| Development analyst               | Compare project economics                             | Versioned areas, schedules and assumptions               | Reproducible scenario workbook                         | Mixing geometry and assumptions from different options  |
| Contractor / construction manager | Deliver the agreed scope                              | Issued revisions, RFIs, inspections and approved changes | Coordinated packages and impact records                | Building from an outdated view                          |
| Client / owner representative     | Choose between understandable alternatives            | Plain-language comparisons and review packages           | A clear decision with exclusions                       | Approving imagery as if it were a permit set            |
| BIM / practice manager            | Make project standards reusable                       | Object libraries, templates and review procedures        | Versioned templates and export quality                 | Silent library updates across active projects           |
| Facility / asset manager          | Receive a usable asset record                         | Commissioning, warranties and verified as-built data     | Searchable equipment and maintenance handover          | Inheriting an unchecked design model as an as-built     |
| Organization administrator        | Protect users, data and service consumption           | Access policy, audit and usage information               | Scoped permissions, recoverability and billing clarity | Cross-project exposure or surprise compute charges      |

## Journey J1 — Residential acquisition to concept decision

1. Create an opportunity and attach the boundary and survey source: CF-PORT-001, CF-SITE-001.
2. Record exclusions, missing context and adopted/project constraints: CF-SITE-002, CF-REG-001.
3. Translate the brief into unit mix, area ranges and adjacency requirements: CF-BRF-001, CF-BRF-003.
4. Explore buildable envelopes, massing and a parking concept: CF-MAS-001, CF-MAS-004.
5. Generate floor-plate/unit alternatives and reconcile achieved targets: CF-LAY-001, CF-LAY-002.
6. Compare named snapshots with sourced cost assumptions: CF-PORT-003, CF-QTO-002, CF-FIN-001.
7. Publish a review package and record a bounded decision: CF-DOC-001, CF-COL-004.

**Done:** a reviewer can reopen the selected scenario and reproduce the cited areas, assumptions and unresolved constraints. **Failure path:** an infeasible program stays explicit and can be negotiated; generation does not relax it silently.

## Journey J2 — Architect refines a floor while preserving intent

1. Lock the core and two accepted units: CF-EDT-003.
2. Change the target of the remaining floor region: CF-BRF-002.
3. Generate only the unlocked region: CF-LAY-004.
4. Inspect the semantic diff, analysis staleness and quantity delta: CF-EDT-004, CF-ENV-001, CF-QTO-003.
5. Preview a suggestion and choose whether to apply it: CF-AIX-001, CF-AIX-003.
6. Save a named option or undo the operation: CF-PORT-003, CF-EDT-002.

**Done:** locked entities remain unchanged and all accepted edits are reversible within the documented history policy. **Failure path:** infeasible region results explain the blocking locks and constraints without deleting them.

## Journey J3 — Consultant coordination

An architect issues a snapshot and model exchange manifest (CF-DOC-002). A structural engineer records assumptions and imports a derived analytical model (CF-STR-001). An MEP engineer proposes sanitary routes (CF-MEP-002). Both return issues tied to element IDs (CF-COL-003). The architect resolves conflicts and requests scoped review (CF-COL-004). A later geometry change invalidates affected analysis and approval scope, rather than erasing history.

**Done:** a traceable coordination package, not automatic engineering certification. Missing load, geotechnical or fixture-demand data produces an incomplete analysis state.

## Journey J4 — Client review without exposing commercial internals

The team pins two alternatives to a comparison board (CF-DOC-001), grants restricted review access (CF-COL-001), hides internal rate libraries and negotiation notes through data permissions, and asks the client to choose a concept and acknowledge exclusions (CF-COL-004). A later revision shows that the review applies to an older snapshot. Revoking the link ends access (CF-COL-006).

**Done:** the client knows what they selected and consultants know what remains unresolved. Review access cannot be used to fetch hidden model properties through an alternate endpoint.

## Journey J5 — Procurement and construction change

An issued package defines the tender baseline (CF-BLD-001). A contractor raises an RFI against an element (CF-BLD-002); the designer proposes a change; the estimator identifies affected quantities and packages (CF-BLD-003). The authorized team issues a revision with its rationale and downstream effects (CF-DOC-005). Field observations remain proposed until a reviewer accepts them (CF-BLD-004).

**Done:** a traceable design-to-delivery change. Purchasing commitments, statutory submissions and external messages require explicit authorized actions; a suggestion does not place an order.

## Journey J6 — Handover and operation

Verified equipment records and commissioning evidence are collected (CF-OPS-001, CF-OPS-002). An owner validates the handover checklist (CF-OPS-003). An issue in operation links to the installed asset and historical decisions (CF-OPS-004). A retrofit scenario branches from an accepted record without overwriting it (CF-OPS-005).

**Done:** the owner can distinguish designed, installed, inspected and commissioned states. An old concept export cannot be relabeled as an as-built by changing a display name.

## Discovery plan

Interview the developer and architect together for the first workflow. Observe one actual concept revision and one consultant handoff. Collect redacted briefs, unit schedules, feasibility workbooks and issue registers with explicit reuse permission. Ask what evidence makes a result trustworthy, where they currently redraw information, and which decisions they would never delegate. Validate the stories against these artifacts before estimating a large release.
