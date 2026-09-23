# User-story library

120 proposed stories across 20 modules. Each story has a stable ID, persona, desired outcome, release, priority, dependencies and three acceptance criteria: a successful workflow, a failure or scope boundary, and verifiable evidence. Research dated 2026-09-23; implementation baseline `5145d0b`.

This is a product backlog, not a completion report. Existing partial features are described at the beginning of each module. No story is marked delivered merely because a similar demonstration exists.

## How to use this library

Start with the [product note](../PRODUCT_NOTE.md), [release gates](../ROADMAP_AND_RELEASE_GATES.md) and [implementation backlog](../IMPLEMENTATION_BACKLOG.md). Turn a story into engineering tasks only after its inputs, scope and validation fixtures are agreed. Split large stories while preserving the parent ID and acceptance intent. Story dependencies describe prerequisites, not a mandatory one-team execution order.

- **P0:** Required for its target release's central workflow. This does not mean every P0 belongs in the next sprint.
- **P1:** Important expansion after prerequisite contracts and validation exist.
- **P2:** Later specialized scope; do not promise it in the initial residential release.
- **R1–R5:** Target release gates, not calendar commitments. R0 is the existing bounded implementation.

All IDs use `CF-MODULE-NNN`. Do not renumber existing IDs when changing sequence. Add links to implementation, fixtures and validation evidence before marking a story complete.

## Shared acceptance contract

Every applicable story must also satisfy these conditions:

1. Authorization is enforced server-side for every protected model, document, artifact, search result and compute job. The interface alone is not an access boundary.
2. A model change runs through validated commands against an explicit revision. Invalid commands leave state unchanged; retries cannot duplicate consequential operations.
3. Inputs expose units, coordinate frame, provenance and missing values. Unknown, unsupported, stale, failed and valid are distinct states.
4. A numerical or regulatory claim identifies its method, input revision and applicable scope. A report cannot imply broader verification than was performed.
5. The workflow has keyboard access, visible focus, understandable validation and a useful empty/error state. Mobile support is declared per workflow rather than implied by a responsive canvas.
6. Durable operations survive interruption or report the recovery boundary. Model migrations preserve a recoverable original; an export lists information loss.
7. Telemetry uses consented or synthetic evidence, excludes credentials and avoids raw customer model contents by default.
8. Product copy, reports and metadata use Craftman branding and do not add assistant authorship or contribution banners. Required third-party license notices remain intact.

Mark a story complete only after its acceptance evidence, relevant regression checks, documentation and capability manifest have been reviewed. Financial, engineering and regulatory methods have additional gates in the [platform contracts](../DATA_AND_PLATFORM_CONTRACTS.md).

## Module index

| Module | Scope                                               | Stories | File               |
| ------ | --------------------------------------------------- | ------: | ------------------ |
| ORG    | Organization, access and trust                      |       6 | [Open](01-org.md)  |
| PORT   | Projects, portfolio and scenarios                   |       6 | [Open](02-port.md) |
| SITE   | Site intelligence and civil context                 |       6 | [Open](03-site.md) |
| BRF    | Brief, program and requirements                     |       6 | [Open](04-brf.md)  |
| MAS    | Massing, site capacity and parking                  |       6 | [Open](05-mas.md)  |
| LAY    | Generative planning and unit design                 |       6 | [Open](06-lay.md)  |
| EDT    | 2D/3D editing and model integrity                   |       6 | [Open](07-edt.md)  |
| LIB    | Firm knowledge, libraries and configurable rules    |       6 | [Open](08-lib.md)  |
| ENV    | Environmental performance and habitability          |       6 | [Open](09-env.md)  |
| QTO    | Quantities, cost and estimate provenance            |       6 | [Open](10-qto.md)  |
| FIN    | Development economics and investment scenarios      |       6 | [Open](11-fin.md)  |
| REG    | Regulation sources and review coverage              |       6 | [Open](12-reg.md)  |
| STR    | Structural model and engineering review             |       6 | [Open](13-str.md)  |
| MEP    | Building systems and multidisciplinary coordination |       6 | [Open](14-mep.md)  |
| COL    | Collaboration, reviews and decisions                |       6 | [Open](15-col.md)  |
| DOC    | Documents, model exchange and deliverables          |       6 | [Open](16-doc.md)  |
| BLD    | Procurement and construction coordination           |       6 | [Open](17-bld.md)  |
| OPS    | Asset information and operational continuity        |       6 | [Open](18-ops.md)  |
| AIX    | Co-designer, intent and controlled intelligence     |       6 | [Open](19-aix.md)  |
| EXT    | Platform APIs, computation and integrations         |       6 | [Open](20-ext.md)  |

## Release distribution

| Release | Proposed stories |
| ------- | ---------------: |
| R1      |               16 |
| R2      |               30 |
| R3      |               49 |
| R4      |               13 |
| R5      |               12 |

Counts describe current planning allocation, not effort or completeness. A story can require multiple increments and specialist review.

## Full story register

| ID                                    | Story                                          | Release | Priority |
| ------------------------------------- | ---------------------------------------------- | ------- | -------- |
| [CF-ORG-001](01-org.md#cf-org-001)    | Organization workspace                         | R1      | P0       |
| [CF-ORG-002](01-org.md#cf-org-002)    | Project roles                                  | R1      | P0       |
| [CF-ORG-003](01-org.md#cf-org-003)    | Account recovery and session control           | R1      | P0       |
| [CF-ORG-004](01-org.md#cf-org-004)    | Audit and recovery                             | R1      | P0       |
| [CF-ORG-005](01-org.md#cf-org-005)    | Data lifecycle controls                        | R3      | P1       |
| [CF-ORG-006](01-org.md#cf-org-006)    | Enterprise identity                            | R3      | P1       |
| [CF-PORT-001](02-port.md#cf-port-001) | Opportunity pipeline                           | R2      | P1       |
| [CF-PORT-002](02-port.md#cf-port-002) | Project setup and templates                    | R1      | P0       |
| [CF-PORT-003](02-port.md#cf-port-003) | Named scenario snapshots                       | R1      | P0       |
| [CF-PORT-004](02-port.md#cf-port-004) | Comparable portfolio metrics                   | R3      | P1       |
| [CF-PORT-005](02-port.md#cf-port-005) | Decision log                                   | R2      | P1       |
| [CF-PORT-006](02-port.md#cf-port-006) | Baseline and phase management                  | R3      | P1       |
| [CF-SITE-001](03-site.md#cf-site-001) | Boundary import and calibration                | R1      | P0       |
| [CF-SITE-002](03-site.md#cf-site-002) | Exclusions and buildable envelope              | R2      | P0       |
| [CF-SITE-003](03-site.md#cf-site-003) | Context layers and provenance                  | R2      | P1       |
| [CF-SITE-004](03-site.md#cf-site-004) | Terrain and grading estimates                  | R3      | P1       |
| [CF-SITE-005](03-site.md#cf-site-005) | Access and swept paths                         | R3      | P1       |
| [CF-SITE-006](03-site.md#cf-site-006) | Existing conditions and utilities              | R3      | P1       |
| [CF-BRF-001](04-brf.md#cf-brf-001)    | Structured space program                       | R1      | P0       |
| [CF-BRF-002](04-brf.md#cf-brf-002)    | Live target reconciliation                     | R2      | P0       |
| [CF-BRF-003](04-brf.md#cf-brf-003)    | Adjacency and circulation graph                | R2      | P0       |
| [CF-BRF-004](04-brf.md#cf-brf-004)    | Brief and schedule intake                      | R3      | P1       |
| [CF-BRF-005](04-brf.md#cf-brf-005)    | Requirement priorities and relaxation          | R2      | P0       |
| [CF-BRF-006](04-brf.md#cf-brf-006)    | Typology capability packs                      | R3      | P1       |
| [CF-MAS-001](05-mas.md#cf-mas-001)    | Editable massing alternatives                  | R2      | P0       |
| [CF-MAS-002](05-mas.md#cf-mas-002)    | Storeys and vertical cores                     | R2      | P0       |
| [CF-MAS-003](05-mas.md#cf-mas-003)    | Multiple buildings and shared site systems     | R2      | P1       |
| [CF-MAS-004](05-mas.md#cf-mas-004)    | Parking capacity and layout                    | R2      | P1       |
| [CF-MAS-005](05-mas.md#cf-mas-005)    | Landscape, open space and public realm         | R3      | P1       |
| [CF-MAS-006](05-mas.md#cf-mas-006)    | Phased density scenarios                       | R3      | P1       |
| [CF-LAY-001](06-lay.md#cf-lay-001)    | Feasibility before optimization                | R2      | P0       |
| [CF-LAY-002](06-lay.md#cf-lay-002)    | Unit mix around circulation                    | R2      | P0       |
| [CF-LAY-003](06-lay.md#cf-lay-003)    | Alternative diversity and Pareto archive       | R2      | P0       |
| [CF-LAY-004](06-lay.md#cf-lay-004)    | Generate within a selected region              | R3      | P1       |
| [CF-LAY-005](06-lay.md#cf-lay-005)    | Vertical stacking and repetition               | R3      | P1       |
| [CF-LAY-006](06-lay.md#cf-lay-006)    | Furniture and usable circulation               | R2      | P1       |
| [CF-EDT-001](07-edt.md#cf-edt-001)    | Precise geometric editing                      | R1      | P0       |
| [CF-EDT-002](07-edt.md#cf-edt-002)    | Durable history and undo boundaries            | R1      | P0       |
| [CF-EDT-003](07-edt.md#cf-edt-003)    | Element locks and intent preservation          | R2      | P0       |
| [CF-EDT-004](07-edt.md#cf-edt-004)    | Semantic diff and impact preview               | R2      | P0       |
| [CF-EDT-005](07-edt.md#cf-edt-005)    | Synchronized views and accessible interaction  | R1      | P0       |
| [CF-EDT-006](07-edt.md#cf-edt-006)    | Confidence-aware drawing reconstruction        | R3      | P1       |
| [CF-LIB-001](08-lib.md#cf-lib-001)    | Governed plan and assembly library             | R2      | P1       |
| [CF-LIB-002](08-lib.md#cf-lib-002)    | Unit families and instance overrides           | R3      | P1       |
| [CF-LIB-003](08-lib.md#cf-lib-003)    | Firm rule configuration                        | R3      | P1       |
| [CF-LIB-004](08-lib.md#cf-lib-004)    | Equipment and furniture catalogs               | R3      | P1       |
| [CF-LIB-005](08-lib.md#cf-lib-005)    | Template upgrade review                        | R3      | P1       |
| [CF-LIB-006](08-lib.md#cf-lib-006)    | Practice knowledge search                      | R3      | P1       |
| [CF-ENV-001](09-env.md#cf-env-001)    | Analysis receipts and staleness                | R2      | P0       |
| [CF-ENV-002](09-env.md#cf-env-002)    | Sun, shade and daylight workflow               | R3      | P1       |
| [CF-ENV-003](09-env.md#cf-env-003)    | Ventilation and thermal assessment             | R4      | P2       |
| [CF-ENV-004](09-env.md#cf-env-004)    | Outdoor comfort and noise                      | R4      | P2       |
| [CF-ENV-005](09-env.md#cf-env-005)    | Embodied and operational carbon                | R4      | P2       |
| [CF-ENV-006](09-env.md#cf-env-006)    | Habitability comparison                        | R3      | P1       |
| [CF-QTO-001](10-qto.md#cf-qto-001)    | Measurement rules and classification           | R1      | P0       |
| [CF-QTO-002](10-qto.md#cf-qto-002)    | Sourced rate libraries                         | R2      | P0       |
| [CF-QTO-003](10-qto.md#cf-qto-003)    | Incremental cost changes                       | R2      | P1       |
| [CF-QTO-004](10-qto.md#cf-qto-004)    | Estimate uncertainty                           | R3      | P1       |
| [CF-QTO-005](10-qto.md#cf-qto-005)    | Tender and package mapping                     | R3      | P1       |
| [CF-QTO-006](10-qto.md#cf-qto-006)    | Estimate reconciliation and export             | R3      | P1       |
| [CF-FIN-001](11-fin.md#cf-fin-001)    | Scenario economic assumptions                  | R2      | P0       |
| [CF-FIN-002](11-fin.md#cf-fin-002)    | Development cash flow                          | R3      | P1       |
| [CF-FIN-003](11-fin.md#cf-fin-003)    | Sensitivity and break-even                     | R2      | P1       |
| [CF-FIN-004](11-fin.md#cf-fin-004)    | Return and residual calculations               | R3      | P1       |
| [CF-FIN-005](11-fin.md#cf-fin-005)    | Physical and financial comparison              | R2      | P0       |
| [CF-FIN-006](11-fin.md#cf-fin-006)    | Workbook reconciliation                        | R3      | P1       |
| [CF-REG-001](12-reg.md#cf-reg-001)    | Source and jurisdiction registry               | R2      | P0       |
| [CF-REG-002](12-reg.md#cf-reg-002)    | Clause retrieval and explanation               | R3      | P1       |
| [CF-REG-003](12-reg.md#cf-reg-003)    | Verified executable rules                      | R3      | P1       |
| [CF-REG-004](12-reg.md#cf-reg-004)    | Canvas findings and coverage                   | R3      | P1       |
| [CF-REG-005](12-reg.md#cf-reg-005)    | Adoption changes and exceptions                | R3      | P1       |
| [CF-REG-006](12-reg.md#cf-reg-006)    | Submission readiness review                    | R4      | P2       |
| [CF-STR-001](13-str.md#cf-str-001)    | Analytical model preparation                   | R3      | P1       |
| [CF-STR-002](13-str.md#cf-str-002)    | Validated gravity analysis                     | R4      | P2       |
| [CF-STR-003](13-str.md#cf-str-003)    | Loads and combinations                         | R4      | P2       |
| [CF-STR-004](13-str.md#cf-str-004)    | Preliminary grid alternatives                  | R4      | P2       |
| [CF-STR-005](13-str.md#cf-str-005)    | Reviewed member checks                         | R4      | P2       |
| [CF-STR-006](13-str.md#cf-str-006)    | Foundation and ground interface                | R4      | P2       |
| [CF-MEP-001](14-mep.md#cf-mep-001)    | Fixture and system graph                       | R3      | P1       |
| [CF-MEP-002](14-mep.md#cf-mep-002)    | Drainage route alternatives                    | R4      | P2       |
| [CF-MEP-003](14-mep.md#cf-mep-003)    | Hydraulic calculation service                  | R4      | P2       |
| [CF-MEP-004](14-mep.md#cf-mep-004)    | Clash review and resolution                    | R3      | P1       |
| [CF-MEP-005](14-mep.md#cf-mep-005)    | Electrical and thermal service adapters        | R4      | P2       |
| [CF-MEP-006](14-mep.md#cf-mep-006)    | Coordinated equipment schedules                | R4      | P2       |
| [CF-COL-001](15-col.md#cf-col-001)    | Scoped review access                           | R2      | P0       |
| [CF-COL-002](15-col.md#cf-col-002)    | Concurrent editing and conflicts               | R3      | P1       |
| [CF-COL-003](15-col.md#cf-col-003)    | Located issues and assignments                 | R3      | P1       |
| [CF-COL-004](15-col.md#cf-col-004)    | Snapshot decision and approval                 | R3      | P1       |
| [CF-COL-005](15-col.md#cf-col-005)    | Presentation frames and comparison             | R3      | P1       |
| [CF-COL-006](15-col.md#cf-col-006)    | Access revocation and reconnect                | R3      | P1       |
| [CF-DOC-001](16-doc.md#cf-doc-001)    | Feasibility review package                     | R2      | P0       |
| [CF-DOC-002](16-doc.md#cf-doc-002)    | IFC semantic exchange                          | R3      | P1       |
| [CF-DOC-003](16-doc.md#cf-doc-003)    | CAD and measured drawing output                | R2      | P1       |
| [CF-DOC-004](16-doc.md#cf-doc-004)    | Exchange validation and round trips            | R3      | P1       |
| [CF-DOC-005](16-doc.md#cf-doc-005)    | Issued packages and transmittals               | R3      | P1       |
| [CF-DOC-006](16-doc.md#cf-doc-006)    | Artifact intake and validation                 | R1      | P0       |
| [CF-BLD-001](17-bld.md#cf-bld-001)    | Tender baseline and bid comparison             | R5      | P2       |
| [CF-BLD-002](17-bld.md#cf-bld-002)    | Requests for information                       | R5      | P2       |
| [CF-BLD-003](17-bld.md#cf-bld-003)    | Change impact and authorization                | R5      | P2       |
| [CF-BLD-004](17-bld.md#cf-bld-004)    | Field observations and defects                 | R5      | P2       |
| [CF-BLD-005](17-bld.md#cf-bld-005)    | Look-ahead and progress records                | R5      | P2       |
| [CF-BLD-006](17-bld.md#cf-bld-006)    | Handover readiness                             | R5      | P2       |
| [CF-OPS-001](18-ops.md#cf-ops-001)    | Asset information register                     | R5      | P2       |
| [CF-OPS-002](18-ops.md#cf-ops-002)    | Commissioning evidence                         | R5      | P2       |
| [CF-OPS-003](18-ops.md#cf-ops-003)    | Verified handover import                       | R5      | P2       |
| [CF-OPS-004](18-ops.md#cf-ops-004)    | Maintenance issues and history                 | R5      | P2       |
| [CF-OPS-005](18-ops.md#cf-ops-005)    | Retrofit and reuse scenarios                   | R5      | P2       |
| [CF-OPS-006](18-ops.md#cf-ops-006)    | Facility-system exchange                       | R5      | P2       |
| [CF-AIX-001](19-aix.md#cf-aix-001)    | Per-discipline action policy                   | R1      | P0       |
| [CF-AIX-002](19-aix.md#cf-aix-002)    | Intent to typed proposal                       | R3      | P1       |
| [CF-AIX-003](19-aix.md#cf-aix-003)    | Impact preview and acceptance                  | R2      | P0       |
| [CF-AIX-004](19-aix.md#cf-aix-004)    | Provider routing and compute budgets           | R3      | P1       |
| [CF-AIX-005](19-aix.md#cf-aix-005)    | Project memory and explanations                | R3      | P1       |
| [CF-AIX-006](19-aix.md#cf-aix-006)    | Intelligence evaluation and adversarial inputs | R3      | P1       |
| [CF-EXT-001](20-ext.md#cf-ext-001)    | Versioned APIs and webhooks                    | R3      | P1       |
| [CF-EXT-002](20-ext.md#cf-ext-002)    | Durable jobs and cancellation                  | R2      | P0       |
| [CF-EXT-003](20-ext.md#cf-ext-003)    | Bounded automation recipes                     | R3      | P1       |
| [CF-EXT-004](20-ext.md#cf-ext-004)    | Connector permissions and fidelity             | R3      | P1       |
| [CF-EXT-005](20-ext.md#cf-ext-005)    | Schema evolution and migrations                | R1      | P0       |
| [CF-EXT-006](20-ext.md#cf-ext-006)    | Observability and resource limits              | R1      | P0       |
