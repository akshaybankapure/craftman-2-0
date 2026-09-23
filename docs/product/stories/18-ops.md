# OPS — Asset information and operational continuity

Carry reviewed identity and handover evidence into operations without claiming a complete facility-management system at launch.

**Current baseline:** Not implemented; semantic element IDs are a foundation, not an asset-management capability.

**Reference basis:** Original lifecycle extension. See the [evidence ledger](../REFERENCE_RESEARCH.md).

**Status:** All six stories are proposed target capabilities. Partial baseline support does not mean acceptance is complete. Shared acceptance rules apply from the [story index](README.md).

[Product note](../PRODUCT_NOTE.md) · [Capability map](../CAPABILITY_MAP.md) · [Release gates](../ROADMAP_AND_RELEASE_GATES.md)

## CF-OPS-001

### Asset information register

As an asset manager, I want maintainable equipment identities so that operational records connect to the delivered building.

**Release:** R5 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-MEP-006](14-mep.md#cf-mep-006), [CF-DOC-005](16-doc.md#cf-doc-005)

**Acceptance criteria**

1. **Successful workflow:** An asset links its stable tag, serial number, space, system, supplier and approved specification with configurable required fields.
2. **Failure and boundary:** Duplicate tags and incomplete critical fields prevent the configured ready-for-handover state; design placeholders remain distinguishable.
3. **Evidence and verification:** Track the mapping from design element through substitutions to installed asset and record field provenance.

## CF-OPS-002

### Commissioning evidence

As a commissioning lead, I want evidence attached to equipment and systems so that operational acceptance is reviewable.

**Release:** R5 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-OPS-001](18-ops.md#cf-ops-001), [CF-DOC-006](16-doc.md#cf-doc-006)

**Acceptance criteria**

1. **Successful workflow:** A checklist records test method, instrument or source, result, witness, date and applicable system revision.
2. **Failure and boundary:** Failed tests, expired calibration evidence and unresolved exceptions cannot be marked complete through a bulk action.
3. **Evidence and verification:** Preserve signed or externally attested evidence without treating a software checkbox as professional certification.

## CF-OPS-003

### Verified handover import

As an owner, I want delivered asset data reconciled with the approved model so that the handover contains usable records.

**Release:** R5 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-OPS-001](18-ops.md#cf-ops-001), [CF-OPS-002](18-ops.md#cf-ops-002), [CF-DOC-004](16-doc.md#cf-doc-004)

**Acceptance criteria**

1. **Successful workflow:** A staged import compares installed assets, spaces and required documents with the issued manifest and reports discrepancies.
2. **Failure and boundary:** Unsupported fields and unmatched equipment remain unresolved; importing a file cannot assert an as-built survey.
3. **Evidence and verification:** Acceptance records reviewer, agreed exclusions, source hashes and final asset snapshot.

## CF-OPS-004

### Maintenance issues and history

As an operator, I want an asset issue linked to its history so that recurring problems can be diagnosed with context.

**Release:** R5 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-OPS-001](18-ops.md#cf-ops-001), [CF-COL-003](15-col.md#cf-col-003)

**Acceptance criteria**

1. **Successful workflow:** Record an issue, responsible party, intervention and attached service evidence against a stable asset ID.
2. **Failure and boundary:** A retired or replaced asset keeps its history and successor link; warranty assumptions are not inferred from missing dates.
3. **Evidence and verification:** Export the chronology with permissions and retention rules preserved.

## CF-OPS-005

### Retrofit and reuse scenarios

As an asset owner, I want a retrofit fork so that retained, removed and added elements can be evaluated without changing the operational baseline.

**Release:** R5 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-OPS-003](18-ops.md#cf-ops-003), [CF-PORT-003](02-port.md#cf-port-003), [CF-QTO-001](10-qto.md#cf-qto-001)

**Acceptance criteria**

1. **Successful workflow:** A fork preserves current asset identity and labels demolition, retention, reuse and new work with separate quantities.
2. **Failure and boundary:** Unverified existing conditions remain assumptions, and a design option cannot overwrite accepted operational records.
3. **Evidence and verification:** Compare cost and available carbon metrics using explicit condition evidence and quantity mappings.

## CF-OPS-006

### Facility-system exchange

As an operator, I want a documented exchange with an existing maintenance system so that duplicate entry is controlled.

**Release:** R5 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-OPS-001](18-ops.md#cf-ops-001), [CF-EXT-004](20-ext.md#cf-ext-004)

**Acceptance criteria**

1. **Successful workflow:** Map supported asset and work-order fields with tenant-scoped authorization and stable external identifiers.
2. **Failure and boundary:** Conflicting updates require a declared ownership rule and review; unavailable connectors queue bounded retries without duplicating work orders.
3. **Evidence and verification:** Produce a sync receipt, unmatched-field report and revocation test for the selected connector.
