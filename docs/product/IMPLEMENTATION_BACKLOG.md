# Next implementation backlog

Status: proposed engineering sequence grounded in baseline `5145d0b`. The work below has not been implemented by this documentation update. Story IDs link through the [full story register](stories/README.md). Scope each increment to a reviewable change and preserve the working studio throughout.

## Immediate sequence

| Order | Increment                                | Story alignment                                 | Existing seams                                             | Reviewable outcome                                                               |
| ----- | ---------------------------------------- | ----------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------- |
| I01   | Capability and schema contract           | CF-EXT-005, CF-PORT-002                         | Core model, API schema boundary, browser persistence       | Versioned schema and migration fixtures; explicit current capability manifest    |
| I02   | Organization ownership and permissions   | CF-ORG-001, CF-ORG-002                          | API repository, handlers, SQL migrations                   | Organization-owned projects and tested role matrix                               |
| I03   | Snapshots, audit and durable history     | CF-PORT-003, CF-EDT-002, CF-ORG-004             | Commands, API persistence and local store                  | Named immutable scenarios, server-authored audit and restore exercise            |
| I04   | Structured program and measurement basis | CF-BRF-001, CF-QTO-001                          | ProgramSchema, layout constraints, analysis, studio panels | Room/unit requirements, min/target/max and explicit area definitions             |
| I05   | Source-aware intake and precise views    | CF-SITE-001, CF-DOC-006, CF-EDT-001, CF-EDT-005 | Geometry validation, import UI, Plan and Model3D           | Staged supported imports, scale/source confirmation and keyboard/numeric editing |
| I06   | Recovery, policy and operating limits    | CF-ORG-003, CF-AIX-001, CF-EXT-006              | Session handling, intelligence policy and API              | Recovery/revocation, role-bounded autonomy and measured resource limits          |
| I07   | Polygon geometry and site envelope       | CF-SITE-002, CF-SITE-003                        | Geometry/layout boundary                                   | Supported polygon/exclusion operations with topology and coordinate fixtures     |
| I08   | Building hierarchy and massing           | CF-MAS-001, CF-MAS-002, CF-MAS-003              | Core schemas, command system, scene projections            | Buildings/storeys/units and shared cores without duplicated semantics            |
| I09   | Feasibility and unit mix                 | CF-BRF-003, CF-BRF-005, CF-LAY-001, CF-LAY-002  | Generator and optimization worker                          | Constraint graph, feasibility diagnostics and circulation-aware unit allocation  |
| I10   | Alternative identity and comparison      | CF-LAY-003, CF-EDT-003, CF-EDT-004, CF-ENV-001  | Candidate application, command events, analysis            | Locks, semantic diffs and comparable scenario receipts                           |
| I11   | Rates and scenario economics             | CF-QTO-002, CF-QTO-003, CF-FIN-001, CF-FIN-005  | Takeoff/rate calculation and comparison panels             | Sourced rate versions and geometry-linked economic assumptions                   |
| I12   | Review package and pilot loop            | CF-COL-001, CF-DOC-001, CF-EXT-002              | API, export surfaces and worker contracts                  | Scoped snapshot review, reproducible report and durable computation              |

This table is an implementation spine, not an exhaustive R2 plan. The [story index](stories/README.md) includes other prerequisites such as the rule source registry, library foundation, parking and financial sensitivity. Before starting any increment, expand its complete transitive story dependencies. The ordered spine must not bypass them.

## First four increments in detail

### I01 — Schema and capability contract

**Change:** Add a versioned loading/migration boundary rather than widening `ProjectSchema` in place. Keep v1 saved projects readable and retain a recoverable original. Describe the existing rectangular, single-storey envelope through data that the UI and API can inspect. New fields should have explicit default provenance, not arbitrary values presented as user intent.

**Source seams:** [model.ts](../../packages/core/src/model.ts), [App.tsx](../../apps/web/src/App.tsx), [app.ts](../../apps/api/src/app.ts), [repository.ts](../../apps/api/src/repository.ts).

**Verification:** Round-trip current fixtures; invalid/newer schema rejection without overwrite; migration replay; unit preservation; validation across local storage, API and export. This increment alone does not complete CF-EXT-005 until every supported persistence path is covered.

### I02 — Organization and role boundary

**Change:** Add organization/membership/project ownership through a new migration. Define viewer, commenter, editor, reviewer and administrative powers as explicit capabilities. Decide how existing personal accounts receive a personal organization without exposing projects or changing ownership unexpectedly.

**Source seams:** [repository.ts](../../apps/api/src/repository.ts), [app.ts](../../apps/api/src/app.ts), and the [migration directory](../../apps/api/migrations/001_initial.sql) as the historical baseline. Do not rewrite a deployed migration; add a new one.

**Verification:** Every protected route denies cross-organization access. Negative tests cover IDs, lists, search and future artifact/job scope. Role changes take effect in active sessions. Ownership transfer is explicit, audited and cannot orphan a project.

### I03 — Durable scenario and history

**Change:** Separate the mutable working project from named immutable snapshots and scenario lineage. Persist command context, stable IDs and history policy. Use a server-authored actor/time record for account actions, retaining client rationale as untrusted explanatory data. Introduce a restore preview and define local-versus-account recovery boundaries.

**Source seams:** [commands.ts](../../packages/core/src/commands.ts), [repository.ts](../../apps/api/src/repository.ts), [App.tsx](../../apps/web/src/App.tsx).

**Verification:** Save, reload, branch, edit and reopen the original snapshot without drift. Stale revisions cannot overwrite newer state. Undo preserves monotonic revision semantics. A restore drill verifies expected content and explains any recovery interval. Snapshot immutability survives a process interruption.

### I04 — Program and measurement

**Change:** Introduce typed requirements for room types, counts and min/target/max areas; identify hard versus preferred constraints and their source. Display target-versus-achieved schedules. Keep the current constructive layout solver as one declared strategy while exposing unsupported requirements. Define net/gross/circulation and quantity bases before economics uses them.

**Source seams:** [model.ts](../../packages/core/src/model.ts), [layout.ts](../../packages/core/src/layout.ts), [optimization.ts](../../packages/core/src/optimization.ts), [analysis.ts](../../packages/core/src/analysis.ts), [StudioPanels.tsx](../../apps/web/src/StudioPanels.tsx).

**Verification:** Contradictory bounds, missing units and infeasible programs produce useful diagnostics. Generated candidates satisfy active hard requirements within the declared tolerance. The schedule reconciles to measured geometry. A target edit does not silently replace a selected plan, and minimum dimensions cannot be bypassed by achieving area alone.

## Engineering discovery spikes

Before I07, compare candidate geometry approaches using a permitted fixture corpus with concave sites, holes, narrow segments, touching boundaries and near-collinearity. Measure numerical stability, performance, licensing and deployment complexity. Do not select a kernel from a product description alone.

Before I09, compare a constraint-first constructive generator with appropriate packing/search approaches on the same unit/core fixtures. Separate feasibility from preference optimization. Record diversity, failure explanation and reproducibility, not just candidate count.

Before exchange work, prototype a named IFC subset and verify it in an independent reader. Confirm the schema/version and tooling license rather than assuming a nominal export library produces a usable BIM model.

Before external inference work, agree data policy, provider setup, credentials, budget and evaluation corpus. Deterministic computation remains sufficient for measurements and known constraints; inference is not a prerequisite for every feature.

## Tests and evidence by increment

| Change type          | Required evidence                                                                   |
| -------------------- | ----------------------------------------------------------------------------------- |
| Schema / persistence | Historical fixtures, interruption, conflict and no-overwrite cases                  |
| Geometry / layout    | Invariant/property cases, known dimensions, degenerate inputs and visual inspection |
| API / authorization  | Role/resource matrix, tenant isolation, revocation and replay cases                 |
| UI interaction       | User-journey browser checks, keyboard path and relevant mobile behavior             |
| Numerical method     | Independent analytical/reference fixtures with declared tolerances                  |
| Exchange             | Independent import, identity/dimension reconciliation and loss manifest             |
| Operational change   | Recovery drill, bounded failure, diagnostics and owner                              |

Use the repository's existing check scripts for relevant code changes and add targeted evidence where a new contract demands it. Documentation-only changes do not require rerunning every geometry or browser test. A passing suite does not widen the supported product envelope beyond the tested fixtures.

## Definition of ready for an implementation task

Name the customer outcome, parent story IDs, supported scope, missing decisions, input/output contracts, migration effects, failure behavior, fixture owner and review criteria. Resolve unknowns with bounded spikes. Do not describe an entire engineering discipline as a single implementation task. After delivery, link evidence back to the story and update the baseline and capability manifest together.
