# Information architecture and interaction contracts

Status: proposed target experience. Enable surfaces as capabilities pass their release gates; an unavailable module should explain its status rather than present fabricated output or a working-looking dead control.

## Navigation model

| Surface               | Primary decisions                                    | Main views                                                                   |
| --------------------- | ---------------------------------------------------- | ---------------------------------------------------------------------------- |
| Portfolio             | Which opportunity or project needs attention?        | Projects, opportunity stages, comparable metrics, assigned decisions         |
| Project home          | What is the current baseline and what is unresolved? | Brief summary, scenario list, people, issues, sources, deliverables          |
| Design studio         | What spatial change should we make?                  | Site, massing, floor plan, 3D, program, inspector, proposals                 |
| Compare               | Which alternative best meets this brief?             | Pinned scenario columns, component metrics, assumptions and missing evidence |
| Coordinate            | What requires a discipline decision?                 | Model views, issues, clashes, analysis receipts and scoped reviews           |
| Deliver               | Which package is issued and to whom?                 | Immutable packages, manifests, transmittals, revisions and supersession      |
| Operate               | What was installed, verified and maintained?         | Asset register, evidence, service history and retrofit branches              |
| Organization settings | Who may act and what services are configured?        | Membership, roles, libraries, retention, integrations and usage              |

The current project, scenario and revision must remain visible across views. Switching a scenario changes every dependent table and overlay together. Keep optional modules out of the main navigation until enabled for that project and role.

## Studio composition

The left rail contains the spatial tree: site, buildings, storeys, units, spaces and systems. The center holds the active 2D or 3D view, with a synchronized split view when screen size permits. A bottom or side schedule exposes program targets and achieved measures. The inspector shows selected properties, source, locks and affected analyses. A proposal tray keeps suggested operations separate from committed geometry.

A compact status area identifies save location, connection, revision and running jobs. Error details expand in context. Do not rely on color alone for valid, stale, incomplete or failed states. Status belongs to the specific result; a green site boundary must not color the whole project as approved.

### Program table

Rows represent space or unit requirements. Columns include category, quantity, minimum/target/maximum net area, achieved count/area, adjacency needs, priority, source and discrepancy. Entering a value changes the program, not the geometry immediately. Show the proposed regeneration scope and allow the user to keep the existing plan as an alternative.

### Precision editing

Every relevant drag has a numeric alternative with units. Hover previews must match accepted geometry within the declared snap tolerance. Show handles and dimensions with keyboard equivalents. Provide explicit selection disambiguation where rooms, walls and openings overlap. Dragging a locked element explains the lock and responsible role; it does not silently unlock it.

### Compare view

Use two to four pinned scenarios initially as a proposed usability limit. Show metric definitions and completeness alongside values. Permit sorting by individual measures, but require named weights and normalization before displaying an aggregate score. Area, cost and environmental results from incompatible methods cannot be ranked as if equivalent.

## Three starting paths

| Path                       | Minimum required information                                      | Result before generation                          |
| -------------------------- | ----------------------------------------------------------------- | ------------------------------------------------- |
| Create from brief          | Typology, units, site assumption and room/unit targets            | Reviewable program with unresolved fields         |
| Start from a site          | Boundary, coordinate/scale confirmation, source and exclusions    | Validated site and buildable-envelope assumptions |
| Import an existing drawing | Supported file, source rights, scale and orientation confirmation | Staged trace with confidence and mapping review   |

Progressive disclosure should reduce first-run effort without concealing important assumptions. A sample project is clearly labeled and never used as customer data or a fabricated real-world benchmark.

## Interaction state contracts

| State                | What the user sees                                              | Permitted next action                                         |
| -------------------- | --------------------------------------------------------------- | ------------------------------------------------------------- |
| Empty                | Required inputs and one concrete starting action                | Add brief, site or supported source                           |
| Unsupported          | Specific missing capability and supported alternatives          | Adjust scope or retain evidence for manual review             |
| Infeasible           | Blocking constraints and search scope explored                  | Edit requirements or explicitly choose a permitted relaxation |
| Running              | Job identity, scope, progress where meaningful and cancellation | Continue independent work or cancel                           |
| Stale                | Previous result, originating revision and invalidating change   | Rerun or inspect the historical result                        |
| Partial              | Completed and missing portions, with no invented totals         | Supply inputs or export with exclusions                       |
| Conflict             | Competing changes and affected elements                         | Rebase, fork, discard local change or ask its owner           |
| Permission denied    | Scope of restriction and project contact where allowed          | Request access through the configured workflow                |
| Service unavailable  | Preserved inputs, failed service and bounded retry              | Retry, cancel or use an explicitly supported local path       |
| Unsaved / local only | Storage destination and recovery boundary                       | Save to account, export backup or continue locally            |

“No feasible candidate found” is distinct from “the problem is proven infeasible.” The message must identify the solver's actual conclusion and limits.

## Review and approval experience

A review request identifies the exact snapshot, requested decision, reviewer role, included artifacts and unresolved issues. The reviewer can approve a scope, request changes or decline. Before approval, explain what the action means in plain language. After a model change, retain the historical decision and show that it applies to an older state. Only affected scope should become stale when dependencies are known; do not erase unrelated review evidence.

Confidential information is excluded by the server before a review payload is sent. Hiding a cost column in the browser is not enough. Presentation frames state whether they are live or pinned; external exports always name the issued snapshot.

## Mobile and accessibility

The initial mobile contract covers project review, switching views, inspecting elements, comments and simple supported edits. Precision desktop drafting is not automatically promised on a phone. Later field capture needs offline queueing, duplicate protection and visible sync state.

Test keyboard-only project setup, selection, numeric editing, proposal acceptance, comparison and export. Provide readable focus order, announcements for completed jobs, sufficient contrast, reduced-motion behavior and text equivalents for plotted metrics. Canvas-only meaning must also be available through an element list or schedule. Validate the final interaction with assistive technology rather than equating automated checks with full accessibility.

## Product language and brand

Use concrete labels such as “Project assumption,” “Estimated,” “Not evaluated,” “Source required,” “Review requested” and “Issued revision.” Reserve “Verified” for a named verification method and scope. Label illustrative imagery separately from geometry-derived views. Use Craftman branding without assistant attribution banners, generated-by footers or contribution metadata. Required legal notices remain in their appropriate location.
