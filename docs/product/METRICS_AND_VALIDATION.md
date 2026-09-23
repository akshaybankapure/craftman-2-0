# Metrics, experiments and validation

Status: proposed measurement plan. No customer savings, quality improvement, adoption or revenue result is claimed by this document. The current repository's test evidence lives in [engineering validation](../ENGINEERING_VALIDATION.md).

## North-star outcome

Measure **reviewable feasibility decisions per active project**, accompanied by time and quality safeguards. A decision qualifies only when it references an explicit brief, a pinned scenario, compatible quantities and assumptions, an identified reviewer and unresolved exclusions. Counting generated images or solver candidates does not measure this outcome.

Record time from accepted brief to the first reviewable package, and from that package to the concept decision. Separate active work from waiting for external inputs. Compare against the same team's established workflow on a comparable task; do not attribute all time differences to software.

## Metric definitions

| Metric                    | Definition                                                                                | Diagnostic use                                      |
| ------------------------- | ----------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Activation                | Projects completing brief → valid scenario → editable change → reopened snapshot → report | Finds first-workflow drop-off                       |
| Qualified alternatives    | Feasible candidates sufficiently distinct under a declared comparison method              | Detects cosmetic variety and duplicate-heavy search |
| Program reconciliation    | Classified achieved counts/areas reconciled to requirements                               | Detects hidden scope and mislabeled area            |
| Traceability coverage     | Consequential reported results with complete input/method/source receipts ÷ such results  | Detects unsupported claims in reports               |
| Rework after handoff      | Measured reconstruction/correction effort in the receiving tool                           | Tests practical export value                        |
| Proposal utility          | Accepted and retained changes plus reasons for rejection                                  | Separates useful assistance from churn              |
| Restore reliability       | Successful documented restores ÷ attempted drills, with recovered revision                | Tests durability rather than save-button presence   |
| Conflict reliability      | Conflicts resolved without silent data loss ÷ observed conflict cases                     | Tests collaboration semantics                       |
| Compute cost per decision | Metered compute plus allocated storage for qualifying decisions                           | Informs sustainable pricing                         |
| Return engagement         | Projects returning for another substantive design/review action                           | Separates interest from recurring work              |

Do not optimize acceptance rate by hiding alternatives or making rejection difficult. A rejected unsafe proposal can be a successful safety outcome. Analyze metrics by supported typology, project scale and method version so growth does not conceal quality regressions.

## Proposed pilot design

Recruit a small initial cohort of three to five residential practices or developer–architect teams, targeting at least ten consented feasibility studies in aggregate. These are study-design targets, not existing customers or statistically representative samples. Begin with bounded retrospective projects, then observe a limited live concept study once recovery and permissions pass.

Capture the existing workflow, required artifacts, interruptions and review standard. Have a practitioner inspect model validity and a receiving consultant inspect export quality. Use paired or comparable tasks where possible and report differences with their confounders. Do not run customer documents through an external provider without an applicable agreement and configuration.

### Hypotheses and decision rules

| Hypothesis                                     | Experiment                                                          | Proposed decision rule                                                                             |
| ---------------------------------------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Connected alternatives reduce reconstruction   | Observe an edited unit-mix scenario through cost and report updates | Proceed only if recipients can trace changes and no hidden stale baseline is accepted              |
| Program tables improve feasibility discussions | Watch an architect/client resolve a contradictory brief             | Users can identify and change the blocking requirement without undocumented workarounds            |
| Export creates usable consultant work          | Have a consultant import the issued subset and record rework        | Core supported identities and dimensions reconcile; material losses are accurately reported        |
| Libraries save effort without losing control   | Adapt a repeated unit then upgrade its family                       | Overrides survive and the reviewer can predict every affected instance                             |
| Assistance improves work                       | Compare bounded suggestions with direct editing on agreed tasks     | Retained useful changes and task time justify interaction cost with no increase in invalid outputs |
| Buyers value the complete loop                 | Discuss paid pilots after observed use                              | Obtain concrete willingness-to-pay evidence tied to the workflow, not feature enthusiasm alone     |

## Technical validation corpus

| Corpus                      | Cases                                                                                              | Release gate                   |
| --------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------ |
| Historical projects         | v1 payloads, missing fields, future versions, corrupt data and interrupted writes                  | R1 migration/recovery          |
| Geometry and commands       | Shared boundaries, openings near junctions, invalid splits, degeneracy, locks and undo             | R1/R2 domain invariants        |
| Site and coordinates        | Rectangular/concave boundaries, exclusions, holes, projected/geographic inputs, vertical datum     | R2 supported geometry          |
| Multiunit / multistorey     | Core access, duplicate/shared walls, repeated units, misaligned shafts and incomplete stacking     | R2/R3 hierarchy and generation |
| Quantities and rates        | Gross/net area, deductions, double counting, missing price, incompatible unit and dated conversion | R1–R3 reconciliation           |
| Financial arithmetic        | Zero and negative surplus, irregular cash flows, ambiguous IRR, stale quantity baselines           | R2/R3 commercial calculations  |
| Environmental methods       | Known geometry, boundary conditions, source data changes and method-specific references            | R3/R4 method enablement        |
| Structural / system solvers | Independent beams/frames/networks, conservation, singular cases and convergence failure            | R4 discipline pack             |
| Regulations                 | Edition conflict, non-applicable clause, unavailable source, incomplete coverage and revoked rule  | R3/R4 reviewed rule coverage   |
| Security and concurrency    | Tenant/resource matrix, revoked roles, replay, stale edits and malicious uploads                   | Every affected release         |
| Exchange                    | Independent readers, GUID mapping, dimensional comparison and unsupported entities                 | R3 adapter enablement          |
| Delivery / assets           | Superseded issue, offline duplicate, substitution, missing commissioning and asset replacement     | R5 lineage                     |

Use independently derived expected values where possible. A test that merely calls the same formula twice cannot establish correctness. Review numerical tolerances and benchmark licensing with the relevant domain owner.

## Performance objectives to establish

Before publishing service-level promises, define a representative device/browser, network, model size, concurrency and job corpus. Measure p50/p95 for selection, command acceptance, save, scenario open, generation, report and export. Track memory, cancellation latency and long-task duration. Separate local interactions from network jobs.

An initial design target is immediate selection feedback and uninterrupted navigation while long jobs run. Quantified thresholds should be set from instrumented baseline and pilot expectations, then recorded in [Performance](../PERFORMANCE.md). No unmeasured latency number in a mockup is a performance claim.

## Telemetry and evidence handling

Proposed events include `project_created`, `program_confirmed`, `generation_completed`, `scenario_snapshotted`, `proposal_decided`, `comparison_opened`, `review_recorded`, `exchange_validated` and `restore_exercised`. Fields should contain versioned event type, pseudonymous organization/project, capability, outcome, duration and bounded error category. Exclude raw geometry, addresses, document text, secret tokens and narrative prompts by default.

Each metric needs an owner, definition version, retention rule and access scope. Consent for a pilot does not imply permission to publish customer plans or train external models. Prefer synthetic fixtures for repeatable tests and explicitly licensed/redacted customer artifacts for workflow research.

## Stop and investigate conditions

Stop an affected rollout after cross-tenant access, silent data loss, unreviewed engineering claims, unexplained quantity discrepancies, reports that conceal stale analysis, or exports that lose more than their manifest declares. Disable the affected capability rather than displaying plausible placeholder results. Other validated capabilities can continue if their contracts remain intact.
