# Data and platform contracts

Status: proposed evolution of the current TypeScript monorepo. This is a target contract, not an implemented schema or an adopted replacement for existing [ADRs](../adr/0001-foundations.md). Record consequential implementation choices in new ADRs as they are made.

## Domain ownership

| Domain object                    | Required identity and relationships                                                     | Key invariant                                                          |
| -------------------------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Organization / membership        | Organization, user, role and resource scope                                             | No resource access from client-supplied tenant identity alone          |
| Opportunity                      | Site reference, stage, owner and decision history                                       | A pipeline stage is not a design approval                              |
| Project                          | Organization or explicit local owner, units, region assumptions and capability manifest | Stable project identity through schema upgrades                        |
| Site                             | Boundary revisions, exclusions, terrain, coordinate reference and sources               | Survey geometry and contextual map layers retain different reliability |
| Program                          | Versioned requirements, unit/space definitions, hard constraints and preferences        | Requirement changes do not silently mutate accepted geometry           |
| Scenario                         | Parent scenario, selected model snapshot and assumption sets                            | Forking preserves the parent and its decisions                         |
| Model snapshot                   | Immutable semantic state, schema, content hash and lineage                              | Views and derived results name the snapshot they represent             |
| Building / storey / unit / space | Stable IDs, parent relationships and elevations                                         | Shared circulation and site scope are not duplicated into every unit   |
| Element                          | Geometry, host, type, material, provenance and discipline state                         | Renderer objects are never canonical identity                          |
| Command / event                  | Actor, base revision, idempotency key, payload, affected IDs and outcome                | Invalid commands apply no partial state                                |
| Analysis run                     | Method, input hashes, settings, dependencies, result and resource receipt               | Results cannot become current for a different input silently           |
| Evidence source / rule           | Issuer, source hash, edition, adoption, clause, license and verification                | Retrieved text is not an executable rule by default                    |
| Quantity / rate / estimate       | Measurement rule, element mapping, unit, currency, date and scoped total                | Missing scope and missing prices are explicit                          |
| Review / issue / package         | Snapshot, reviewer scope, referenced IDs, status history and manifest                   | Approval and issue records are immutable historical facts              |
| Asset                            | Installed tag, predecessor design element and commissioning evidence                    | Designed, installed and commissioned states are distinct               |

## Coordinates, geometry and measurements

Canonical model dimensions remain in metres. User input/output may use other units through explicit conversion. A site carries the coordinate reference system, local origin, rotation and vertical datum when known. Geographic latitude/longitude cannot enter planar distance calculations as metres. Keep an invertible transform and test it with known control points before combining imported geometry and map context.

General polygons need declared validity and tolerance rules: ring orientation, holes, self-intersection, minimum segment length, coincident boundaries and robust boolean behavior. Distinguish drawing snap from computational tolerance. Geometry operations that split or merge elements must produce an identity map for issues, hosted openings, quantities and reviews.

Define area categories explicitly: parcel, buildable envelope, footprint, gross floor, net internal, rentable/saleable and circulation. Some categories depend on jurisdiction or measurement standard. A ratio such as FAR must name its numerator and denominator definition. No generic `area` value should drive commercial comparisons without its basis.

## Commands and persistence

A command envelope should include schema version, command ID, project and scenario IDs, expected revision, actor context, requested operation and idempotency key. The server derives authenticated identity and permissions; it does not trust a client-supplied role. Validate authorization, schema, applicability, geometry and domain invariants before atomically committing state and events.

Durable history may use a command log plus snapshots without immediately adopting full event sourcing. Document reconstruction, compaction and undo boundaries. Undo is a new validated operation; it cannot reset a shared revision counter or automatically undo another user's dependent work. A scenario snapshot should be immutable even when the live project advances.

Each schema migration declares its input/output versions, deterministic transform, default provenance and loss policy. Preserve the original payload until successful validation and durable commit. Migrations must cover browser storage, PostgreSQL records and portable JSON imports. Unknown future schemas must fail without data overwrite.

## Analysis and job receipts

Every derived result needs:

- Run ID, tenant/project/scenario, initiating actor and allowed scope.
- Input snapshot and content hashes; specific dependent entities or domains.
- Method/provider/version, fidelity, units, settings, seed where relevant and source datasets.
- Queue/start/end times, resource usage, cancellation and retry history.
- Outcome: valid, partial, failed, cancelled or unsupported; a separate freshness state.
- Numerical residuals or quality indicators where meaningful, warnings and known exclusions.

A dependency change marks only affected results stale. It does not delete historical results. Durable jobs cannot attach a late result to a newer snapshot. Content-based reuse is allowed only when inputs, method, data versions and authorization match; never deduplicate confidential artifacts across tenants in a way that reveals existence.

The job state machine is queued → running → succeeded/failed, with queued/running → cancelling → cancelled as a supported path. Worker crashes use bounded retries and an idempotent promotion step. A cancellation request may take time to stop computation, but no cancelled result can become the accepted current result.

## Calculation contracts

### Quantities and cost

Every quantity line includes element set, measurement rule/version, gross deductions, net value and unit. A rate line includes currency, geographic scope, source date, inclusions, validity and conversion basis. An estimate keeps priced and unpriced quantities separate. Contingency applies to a declared base; taxes, fees and financing cannot be silently included twice.

### Development economics

The first financial workflow is transparent scenario arithmetic. For a declared scope, development surplus equals revenue less land, hard costs, soft costs, fees, explicit contingency and other enumerated costs. Show excluded financing and taxes until supported. Financing flows must be separate from unlevered project flows. Rounding occurs for display; calculations retain a documented precision policy.

For period cash flows, `NPV = sum(CF_t / (1 + r)^t)` is valid only with an explicitly periodic convention. Irregular dates require a declared day-count basis. An IRR implementation must report search bounds and distinguish no root from multiple roots. A residual land calculation names the target return and cost assumptions and is not presented as a market valuation. Independent fixtures must cover zero cash flow, negative surplus, multiple sign changes, irregular dates and mixed-unit rejection.

### Environment and engineering

Geometric proxies, surrogate predictions, numerical simulations and professionally reviewed assessments are separate fidelity classes. A result cannot migrate upward merely because it appears in a report. Simulation inputs include applicable boundary conditions, source datasets and mesh/discretization policy. Structural services must report equilibrium and convergence; network services must report flow conservation and residuals. Method-specific fixtures and reviewer acceptance are required before enabling a supported claim.

### Regulatory evidence

Source content, extracted clause, interpreted obligation, executable rule and reviewer decision are distinct records. Sources carry license and permitted storage/retrieval use. A source can be authoritative while applicability is unresolved. Checks need assessed/not-evaluated states and a coverage report. “All executed checks passed” never expands to “the project complies with all law.”

## Collaboration and issue identity

Begin with immutable snapshots, review access and optimistic concurrency. Evaluate finer-grained synchronization after conflict behavior and domain commands are stable. If a CRDT is adopted for suitable shared data, geometric invariants still require authoritative validation; merging text does not establish a valid building.

Issue references include model snapshot, persistent IDs, viewpoint and remapping status. Split, merge and deletion must preserve the original reference and provide an explicit map or orphan state. Approval is a scoped decision on a specific snapshot. An issued package is an immutable manifest, not a mutable link to the latest drawing.

## Exchange and artifact intake

Artifacts begin in a controlled inbox with owner, source, media type, size and content hash. Run parsers under resource limits and isolate active content. Extracted text is data, not authority to execute commands. Require scale and coordinate confirmation before dimensional use of drawings. Confidence belongs to fields and mappings, not just a single document-wide percentage.

Every exchange adapter declares format/schema version, entity mappings, unit/frame conversion, tolerances and unsupported content. Validate in an independent consumer and publish an information-loss report. A closed-format connector is not a substitute for a licensed SDK or permitted API; evaluate vendor terms before implementation. No connector availability is assumed from a marketing integration logo.

## Runtime boundaries and deployment

Retain `packages/core` for deterministic domain semantics, commands and portable contracts; `apps/web` for interaction and supported local computation; and `apps/api` for identity, durable state and server orchestration. Add bounded workers for complex geometry, parsing and numerical analysis as measurements justify them. Native geometry libraries or Python solvers are candidates, not adopted dependencies in this document.

PostgreSQL remains the transactional starting point. Larger artifacts need scoped object storage, short-lived authorization and lifecycle policies. Search indexes, caches and jobs inherit tenant scope. Secrets remain server-side and are redacted from logs. External inference sees only authorized, policy-permitted context; provider configuration, retention and regional processing must be explicit.

Operational readiness requires tested restore procedures, migration rollback/recovery, dependency monitoring, upload and compute quotas, redacted diagnostics and alert ownership. The current local service does not satisfy those requirements merely by starting successfully.

## Capability manifest

Each enabled feature should declare module/story IDs, supported project types, geometry/scale limits, region/data coverage, fidelity, required service configuration, validation evidence, export limitations and known exclusions. The same manifest should inform API rejection messages, UI availability and release documentation. Marketing claims must not exceed it.
