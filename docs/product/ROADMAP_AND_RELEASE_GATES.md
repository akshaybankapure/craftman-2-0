# Roadmap and release gates

This is a dependency-led product roadmap, not a calendar or staffing commitment. Release numbers describe evidence gates. An increment may ship behind a capability flag before its entire release is enabled. Stories are proposed; the baseline is documented separately.

## Release overview

| Release                              | Customer outcome                                         |                            Story allocation | Enablement gate                                                                   |
| ------------------------------------ | -------------------------------------------------------- | ------------------------------------------: | --------------------------------------------------------------------------------- |
| R0 — Existing studio                 | Explore and edit one dwelling on a rectangular site      | Baseline, no target stories marked complete | Current documented validation and scope limits                                    |
| R1 — Reliable foundation             | Capture an explicit brief and recoverable project state  |                                          16 | Migration, ownership, editing, measurement and recovery evidence                  |
| R2 — Residential feasibility         | Compare site, massing, floor/unit and economic scenarios |                                          30 | Supported multifamily fixtures, reproducible comparisons and useful failure paths |
| R3 — Practice pilot and coordination | Reuse practice knowledge and exchange reviewed models    |                                          49 | Pilot completion, independent file exchange and secure shared review              |
| R4 — Validated specialist packs      | Extend typologies and selected engineering methods       |                                          13 | Pack-specific benchmarks and qualified review                                     |
| R5 — Delivery and operations         | Carry issued decisions into construction and handover    |                                          12 | Real package/change/asset lineage and controlled field workflows                  |

Counts are planning inventory, not effort estimates. In particular, R3 is a collection of gated increments, not a single large launch. Do not wait for enterprise identity or every environmental analysis to make an already validated residential workflow useful.

## R1 — Reliable foundation

**Entry:** Preserve the functioning single-dwelling workflow and its fixtures. Agree the initial ownership model, migration strategy, program fields and area definitions.

**Core scope:** Organization and project roles; recovery and audit foundations; setup templates and named snapshots; boundary intake and scale/source confirmation; structured program; precision editing and durable history; accessible synchronized views; measurement definitions; artifact inbox; action policy; schema migration and operational limits.

**Exit evidence:** Old saved projects migrate without lost identity; a saved snapshot reproduces the same model and quantities; a rejected command leaves state unchanged; unauthorized users cannot read or mutate any enabled resource class; backup restoration recovers the expected revision; malformed and oversized input fails within limits; the first workflow is usable with keyboard and numeric controls.

**Ship boundary:** The supported geometry can remain bounded. Explicitly reject unsupported boundary shapes until polygon operations pass their gate. No multistorey, code compliance, professional simulation or shared concurrent editing claim is required for R1.

## R2 — Residential feasibility

**Entry:** R1 invariants hold. Choose a documented residential pilot envelope and test corpus; define supported site complexity, building size and computation limits before enabling generation.

**Core scope:** Site exclusions, buildable envelopes, context provenance; massing, storeys, cores, multiple buildings and parking concepts; adjacency graph and requirement priorities; feasible unit mix and diverse alternatives; locks and semantic diffs; planning library foundation; analysis receipts; sourced rates and deltas; economic assumptions, sensitivity and physical/financial comparisons; regulatory source registry; scoped review access and concept reports; bounded jobs and proposal previews.

**Exit evidence:** A selected pilot scenario reconciles unit mix, areas, circulation and site constraints. No hard constraint is silently relaxed. Different seeds/configurations have reproducible receipts. Financial comparison uses the same pinned geometry and rate versions. Invalid or stale results are visible in reports. Parking and access remain explicitly preliminary until applicable detailed checks are supported.

**Demonstration:** Import a supported site → state program and assumptions → explore massing → generate a supported unit/floor strategy → refine → compare three meaningfully distinct feasible options → export one coherent review package. If only one option is feasible, explain the search coverage instead of inventing three.

**Ship boundary:** Concept feasibility with explicit exclusions. The regulation registry establishes provenance, not automated regulatory approval. Structural and MEP objects are not yet professionally analyzed.

## R3 — Practice pilot and coordination

Split this phase into independently usable tracks, all anchored to R2 snapshots:

| Track                       | Purpose                                                                              | Proof                                                                 |
| --------------------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| Practice reuse              | Unit families, library governance, firm rules and knowledge                          | Local overrides survive updates; version changes have a preview       |
| Design refinement           | Selected-region generation, vertical repetition, calibrated drawing intake           | Locks, stacking and source-confidence fixtures                        |
| Site and environment        | Terrain, access, utilities, sun/daylight methods and habitability comparison         | Method-specific validation, correct source/datum and numerical limits |
| Shared decisions            | Issues, conflict handling, presentation frames, scoped approvals and issued packages | Reconnect/conflict tests, restricted payloads and immutable approvals |
| Exchange                    | IFC/CAD subset, staged imports, independent reader validation                        | Dimensions, identities, entity counts and loss report                 |
| Commercial depth            | Cash flow, return calculations, uncertainty and workbook reconciliation              | Independent arithmetic and mapping fixtures                           |
| Intelligence and extensions | Configured providers, evaluation, typed APIs and bounded recipes                     | Permission isolation, cost controls and adversarial fixtures          |
| Organizational operations   | Retention, federated identity and connector governance                               | Recovery, revocation and lifecycle tests                              |
| Discipline coordination     | Structural model preparation and system/clash graphs                                 | Reviewed mappings without unsupported calculation claims              |

**Exit for the initial paid pilot:** At least the full residential feasibility journey, secure client review and consultant handoff work on agreed real projects. A pack can remain unavailable while its track is incomplete. Target customer-study counts and success criteria are hypotheses in [Metrics and validation](METRICS_AND_VALIDATION.md).

**Ship boundary:** Every enabled environmental or regulatory method lists its limited coverage. Real-time collaboration is advertised only after tested conflict semantics, not because a shared project URL exists.

## R4 — Validated specialist and typology packs

**Entry:** A domain owner, licensed/reference inputs where needed, independent benchmark corpus and support boundary exist for each pack. Commercial demand must justify its ongoing maintenance.

**Core scope:** Selected gravity analysis, loads/combinations, member checks, grid coordination and geotechnical interfaces; drainage and hydraulic methods; specialist electrical/thermal adapters and schedules; deeper environmental/carbon methods; submission evidence readiness. Typology expansion adds domain fixtures even if few common-platform stories change.

**Exit evidence:** The relevant numerical, geometry and source tests pass defined tolerances; qualified reviewers accept supported examples and rejection boundaries; results and exports include their method and review scope. A failure in one discipline cannot be hidden by a whole-project success status.

**Ship boundary:** Enable methods individually. A verified beam/frame method does not support every structural system. Hospital, data-center and other specialist generation remains unscheduled until its dedicated scope is proven.

## R5 — Construction and asset continuity

**Entry:** Issued packages, stable IDs, review decisions and reliable exchange are established. Pilot partners agree which construction and operational system remains authoritative for each record.

**Core scope:** Tender/bid reconciliation; RFIs; change impact and authorization; field observations; progress records; handover readiness; installed assets; commissioning; operational issues; retrofit branches; facility-system exchange.

**Exit evidence:** An issued design traces through a reviewed field change to the installed asset and handover evidence. Offline capture cannot duplicate records or bypass revoked access. Designed, installed, inspected and commissioned states stay distinct. External actions require configured authorization and receipts.

**Ship boundary:** Integrate with established delivery systems before claiming to replace them. Payments, procurement commitments and statutory submissions are not implicit side effects of a model action.

## Critical dependency path

Organization and scope → versioned project/program → recoverable snapshots and commands → general geometry/site → buildings/storeys/units → constrained generation → compatible quantities and scenario economics → reviewed exchange → validated engineering packs → issued changes and operational assets.

Useful independent work includes customer observation, permitted fixture collection, interface prototypes and adapter evaluation. Avoid premature microservice decomposition, building a universal solver, or broad typology marketing before the initial feasibility loop is dependable.

## Release decision record

For every enabled increment, record: customer journey; completed story IDs; supported capability manifest; validation artifacts; migration/recovery result; observability and support owner; unresolved limitations; release decision and rollback conditions. A gate remains open when its evidence is missing. Dates and pricing follow resourcing and pilot evidence, not the number of documents written.
