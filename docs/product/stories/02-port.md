# PORT — Projects, portfolio and scenarios

Keep opportunities, projects and alternatives distinct while making decisions comparable.

**Current baseline:** Partial: multiple local projects, account project storage and generated alternatives exist. No acquisition pipeline or durable named scenario system.

**Reference basis:** T01–T02 plus original decision-history requirements. See the [evidence ledger](../REFERENCE_RESEARCH.md).

**Status:** All six stories are proposed target capabilities. Partial baseline support does not mean acceptance is complete. Shared acceptance rules apply from the [story index](README.md).

[Product note](../PRODUCT_NOTE.md) · [Capability map](../CAPABILITY_MAP.md) · [Release gates](../ROADMAP_AND_RELEASE_GATES.md)

## CF-PORT-001

### Opportunity pipeline

As a developer, I want a site opportunity with owner, stage and next decision so that acquisition work is visible before detailed modeling.

**Release:** R2 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-ORG-001](01-org.md#cf-org-001)

**Acceptance criteria**

1. **Successful workflow:** A pipeline card links one site to multiple proposed uses and tracks stage, responsible person and outstanding decision.
2. **Failure and boundary:** Missing boundary or financial information is shown as unknown; moving a card does not approve the design or investment.
3. **Evidence and verification:** Stage changes preserve prior state and rationale and respect project visibility.

## CF-PORT-002

### Project setup and templates

As a project lead, I want a setup checklist and versioned project template so that a new project starts with explicit units, participants and assumptions.

**Release:** R1 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-ORG-001](01-org.md#cf-org-001)

**Acceptance criteria**

1. **Successful workflow:** A template creates a project with selected typology, local coordinate policy, program version and visible inherited defaults.
2. **Failure and boundary:** Unsupported capabilities are shown before generation; inherited assumptions are not labeled verified project facts.
3. **Evidence and verification:** Store template version and the user's changes separately so later template updates can be compared.

## CF-PORT-003

### Named scenario snapshots

As an architect, I want named, immutable alternative snapshots so that I can explore without overwriting an accepted option.

**Release:** R1 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-PORT-002](02-port.md#cf-port-002), [CF-ORG-004](01-org.md#cf-org-004)

**Acceptance criteria**

1. **Successful workflow:** Saving a scenario records model, program, site, libraries, solver receipt and parent; opening it reconstructs the same design inputs.
2. **Failure and boundary:** A concurrent edit cannot silently replace a pinned snapshot; deletion warns about dependent reports and reviews.
3. **Evidence and verification:** Fork, select and archive events retain stable identifiers and decision rationale.

## CF-PORT-004

### Comparable portfolio metrics

As a development director, I want comparable project summaries so that a portfolio view does not mix incompatible definitions.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-PORT-003](02-port.md#cf-port-003), [CF-QTO-001](10-qto.md#cf-qto-001)

**Acceptance criteria**

1. **Successful workflow:** Aggregation groups metrics by currency, valuation date, area definition, lifecycle stage and result fidelity.
2. **Failure and boundary:** Incompatible or missing definitions exclude a result from combined totals and explain why.
3. **Evidence and verification:** Each portfolio number links to its scenario and calculation receipt, with access filters applied before aggregation.

## CF-PORT-005

### Decision log

As a project lead, I want to record the reason for selecting or rejecting a scenario so that future teams understand the decision.

**Release:** R2 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-PORT-003](02-port.md#cf-port-003)

**Acceptance criteria**

1. **Successful workflow:** A decision records alternatives considered, selected snapshot, author, required reviewers and unresolved assumptions.
2. **Failure and boundary:** A new revision never silently inherits the decision; withdrawn decisions remain distinguishable from active ones.
3. **Evidence and verification:** The log can be exported and searched by element, issue, scenario and meeting.

## CF-PORT-006

### Baseline and phase management

As a developer, I want phased baselines so that one building can progress without pretending the entire site is frozen.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-MAS-003](05-mas.md#cf-mas-003), [CF-PORT-005](02-port.md#cf-port-005)

**Acceptance criteria**

1. **Successful workflow:** A phase baseline lists included buildings, shared infrastructure, dependencies and the selected revision for each.
2. **Failure and boundary:** A change to a shared access or service element flags all affected phases rather than updating an issued phase silently.
3. **Evidence and verification:** Phase comparisons report added, removed and changed scope with their source snapshots.
