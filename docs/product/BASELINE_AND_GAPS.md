# Implementation baseline and gaps

Baseline: `5145d0b`, the semantic building-design studio slice. This assessment describes the repository at the start of this product-planning update. Existing validation evidence is recorded in [engineering validation](../ENGINEERING_VALIDATION.md); these planning documents do not add new runtime verification.

## What users can do now

Create a local residential project on a rectangular site; enter one to three bedrooms; generate seeded NSGA-II alternatives within the constructive layout family; inspect component objectives; edit selected walls, names and openings through validated commands; review synchronized plan/model views; preview deterministic furniture/window suggestions; inspect limited quantities and enter sourced rates; save locally or explicitly to an account; and export semantic JSON and CSV records.

| Area                    | Implemented boundary                                                                       | Gap before broader product claims                                                                   |
| ----------------------- | ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| Geometry                | Local metres, rectangular site, rectangular room partition family, semantic walls/openings | Survey coordinates, arbitrary polygons, robust general topology and openings after split/merge      |
| Program                 | Small single-dwelling bedroom-count workflow                                               | Typed unit/room program, min/max areas, adjacency priorities and reconciliation                     |
| Building hierarchy      | One storey and one dwelling                                                                | Site → buildings → storeys → units → spaces, shared cores and system mappings                       |
| Optimization            | Actual seeded search and Pareto alternatives over a limited family                         | Mixed typologies, unit mix, selected regions, diversity contracts and durable run receipts          |
| Editing                 | Atomic validation, wall offset, rename, windows, session undo/redo                         | Durable command log, semantic diffs, explicit locks, precise general editing and conflict rebasing  |
| Analysis                | Geometric habitability proxies and incremental quantities                                  | Validated environmental methods, area/measurement standards, richer scope and stale-result receipts |
| Costs                   | Three user-sourced construction rates                                                      | Rate libraries, complete scoped estimates, economics and uncertainty                                |
| Assistance              | Deterministic proposals and bounded furniture automation                                   | Configured inference providers, intent interpretation, evaluation, retrieval and compute budgets    |
| Storage                 | Browser-local projects and owner-scoped PostgreSQL accounts with revision conflicts        | Organizations, shared roles, immutable scenario snapshots, recovery, backup/restore and migrations  |
| Collaboration           | Single-owner save concurrency protection                                                   | Shared review, permissions, issue exchange, concurrent edits and approvals                          |
| Exchange                | Semantic JSON and limited CSV                                                              | Controlled intake, scaled drawing reconstruction, CAD, IFC and loss reports                         |
| Engineering             | Architectural elements only                                                                | Structural analytical model, system graph, validated solvers and qualified discipline review        |
| Regulations             | User-entered setback assumption                                                            | Source/adoption registry, licensed content, verified rules and coverage reports                     |
| Delivery and operations | No delivered workflow                                                                      | Tender baselines, RFIs, field evidence, commissioning and asset handover                            |

## Existing architecture to retain

The canonical data model and runtime schemas live in [model.ts](../../packages/core/src/model.ts). Geometry and constraints live in [geometry.ts](../../packages/core/src/geometry.ts) and [layout.ts](../../packages/core/src/layout.ts). All accepted changes should continue through [commands.ts](../../packages/core/src/commands.ts), with dependency-aware calculations in [analysis.ts](../../packages/core/src/analysis.ts). The web editor must not become a second source of geometry truth.

[optimization.ts](../../packages/core/src/optimization.ts) and the [browser worker](../../apps/web/src/optimizer.worker.ts) provide a real computation boundary. Keep them working while defining durable server jobs for workloads that exceed the browser's supported envelope. Do not force every local edit through remote compute.

The API's [repository adapter](../../apps/api/src/repository.ts), [request handling](../../apps/api/src/app.ts) and [initial migration](../../apps/api/migrations/001_initial.sql) are starting points for server ownership and persistence. They do not establish enterprise readiness, validated multi-user isolation across future artifact types or an operational recovery service.

## Gaps that can otherwise mislead users

A connected door graph is not a verified accessible or fire-egress route. A window-area ratio is not simulated daylight. Wall centre-line quantities are not a complete standards-based bill of quantities. An account save is not a tested backup. A successfully generated mesh is not an engineered structure. Internal review is not statutory approval. The interface and export language must preserve these distinctions as scope grows.

## Upgrade order

First stabilize identity, explicit requirements, recoverable versions and trustworthy state. Then expand site topology and building hierarchy. Only then build multiunit generation, linked economics and consultant exchange. Add structural, MEP and regulatory conclusions after the corresponding evidence and validation gates exist.

The [implementation backlog](IMPLEMENTATION_BACKLOG.md) translates this order into concrete increments. No change to a baseline label should be made without a linked implementation and validation record.
