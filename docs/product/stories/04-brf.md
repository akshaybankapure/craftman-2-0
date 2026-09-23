# BRF — Brief, program and requirements

Convert project intent into measurable, negotiable and traceable requirements.

**Current baseline:** Partial: one-to-three bedroom count, limited text parsing and a few global geometric parameters. No full room schedule or requirement graph.

**Reference basis:** F02–F03, AR01, MK01, SN01 and HY01. See the [evidence ledger](../REFERENCE_RESEARCH.md).

**Status:** All six stories are proposed target capabilities. Partial baseline support does not mean acceptance is complete. Shared acceptance rules apply from the [story index](README.md).

[Product note](../PRODUCT_NOTE.md) · [Capability map](../CAPABILITY_MAP.md) · [Release gates](../ROADMAP_AND_RELEASE_GATES.md)

## CF-BRF-001

### Structured space program

As an architect, I want an editable room and unit schedule so that target counts and areas can be checked against the model.

**Release:** R1 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-PORT-002](02-port.md#cf-port-002)

**Acceptance criteria**

1. **Successful workflow:** Rows define function, count, min/target/max area, minimum width, parent unit and optional source; achieved values reconcile by entity ID.
2. **Failure and boundary:** Contradictory bounds, duplicate identifiers and missing units prevent acceptance with row-level errors.
3. **Evidence and verification:** Program changes create a version and retain the source of each requirement.

## CF-BRF-002

### Live target reconciliation

As a designer, I want a table edit to show a spatial proposal so that targets and geometry remain connected without invisible changes.

**Release:** R2 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-BRF-001](04-brf.md#cf-brf-001), [CF-EDT-001](07-edt.md#cf-edt-001)

**Acceptance criteria**

1. **Successful workflow:** Changing an area target previews affected spaces, achieved values and candidate edits before applying a validated command.
2. **Failure and boundary:** An infeasible target stays unmet and visible; the product never resizes unrelated rooms silently to make the table green.
3. **Evidence and verification:** Record requested versus achieved values, accepted operation and any explicit relaxation.

## CF-BRF-003

### Adjacency and circulation graph

As an architect, I want required, preferred and prohibited relationships so that layouts reflect how a building is used.

**Release:** R2 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-BRF-001](04-brf.md#cf-brf-001)

**Acceptance criteria**

1. **Successful workflow:** A graph editor distinguishes adjacency, door connection, privacy separation and vertical alignment and validates typed edges.
2. **Failure and boundary:** Contradictory edges produce a conflict explanation; geometric proximity does not count as door-connected access.
3. **Evidence and verification:** Candidate reports identify satisfied, unmet and untested graph requirements with related element IDs.

## CF-BRF-004

### Brief and schedule intake

As a project lead, I want to import a brief or spreadsheet so that repeated transcription is reduced without losing source meaning.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-BRF-001](04-brf.md#cf-brf-001), [CF-DOC-006](16-doc.md#cf-doc-006)

**Acceptance criteria**

1. **Successful workflow:** An intake preview maps rows or cited text to typed requirements and asks for confirmation of uncertain interpretations.
2. **Failure and boundary:** Unrecognized units, ambiguous counts and unsupported files stay unresolved; document text cannot authorize model commands.
3. **Evidence and verification:** Preserve source location, extraction method, confidence and human corrections for every accepted requirement.

## CF-BRF-005

### Requirement priorities and relaxation

As a client representative, I want to distinguish mandatory requirements from preferences so that tradeoffs are deliberate.

**Release:** R2 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-BRF-001](04-brf.md#cf-brf-001), [CF-REG-001](12-reg.md#cf-reg-001)

**Acceptance criteria**

1. **Successful workflow:** Each requirement has class, owner, allowed flexibility and rationale; a proposed relaxation lists affected outcomes.
2. **Failure and boundary:** A statutory hard rule cannot be demoted by an ordinary preference slider; unsupported authority claims remain unverified.
3. **Evidence and verification:** Decisions record the person accepting a project-requirement change and the exact old and new values.

## CF-BRF-006

### Typology capability packs

As a practice manager, I want explicit typology packs so that the same workspace supports different project types responsibly.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-BRF-003](04-brf.md#cf-brf-003), [CF-LIB-001](08-lib.md#cf-lib-001)

**Acceptance criteria**

1. **Successful workflow:** A pack declares space types, constraints, libraries, solver inputs, outputs and tested project limits.
2. **Failure and boundary:** Selecting a warehouse or hospital does not enable a residential solver under a new label; unsupported workflows remain disabled.
3. **Evidence and verification:** Pack version and qualification fixtures are stored with generated scenarios.
