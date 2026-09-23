# BLD — Procurement and construction coordination

Extend issued design decisions into procurement, field questions and accountable changes after the design workflow is validated.

**Current baseline:** Not implemented; this is a later lifecycle extension.

**Reference basis:** Original lifecycle extension, not a claimed feature of the reference products. See the [evidence ledger](../REFERENCE_RESEARCH.md).

**Status:** All six stories are proposed target capabilities. Partial baseline support does not mean acceptance is complete. Shared acceptance rules apply from the [story index](README.md).

[Product note](../PRODUCT_NOTE.md) · [Capability map](../CAPABILITY_MAP.md) · [Release gates](../ROADMAP_AND_RELEASE_GATES.md)

## CF-BLD-001

### Tender baseline and bid comparison

As a procurement lead, I want bids reconciled against a common package so that exclusions and substitutions remain visible.

**Release:** R5 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-QTO-005](10-qto.md#cf-qto-005), [CF-DOC-005](16-doc.md#cf-doc-005)

**Acceptance criteria**

1. **Successful workflow:** Compare quantities, unit prices, inclusions, alternates and dates against the same issued scope with explicit currency handling.
2. **Failure and boundary:** Missing scope cannot be treated as zero cost and a lowest-price rank cannot imply technical acceptance.
3. **Evidence and verification:** Store bidder-provided source files, mapping decisions and reviewer recommendations against the tender baseline.

## CF-BLD-002

### Requests for information

As a contractor, I want a located RFI so that design questions reach the responsible team with the correct evidence.

**Release:** R5 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-COL-003](15-col.md#cf-col-003), [CF-DOC-005](16-doc.md#cf-doc-005)

**Acceptance criteria**

1. **Successful workflow:** An RFI links an issued revision, viewpoint, question, due date and responsible discipline and supports a formal response history.
2. **Failure and boundary:** Responding on a superseded drawing warns the author; a response cannot mutate an issued design silently.
3. **Evidence and verification:** Record acknowledged responses and link any required change order or revised issue.

## CF-BLD-003

### Change impact and authorization

As a project manager, I want proposed field changes costed and reviewed so that authorization precedes incorporation.

**Release:** R5 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-BLD-002](17-bld.md#cf-bld-002), [CF-QTO-003](10-qto.md#cf-qto-003), [CF-COL-004](15-col.md#cf-col-004)

**Acceptance criteria**

1. **Successful workflow:** Compare the proposed model delta, quantity impact, schedule assumption and affected packages against the construction baseline.
2. **Failure and boundary:** An unresolved cost or required reviewer prevents an authorized-change state; partial approvals remain scoped.
3. **Evidence and verification:** Preserve who proposed, priced, reviewed and authorized the change and link its eventual issued revision.

## CF-BLD-004

### Field observations and defects

As a site inspector, I want mobile observations tied to location so that defects can be verified and closed.

**Release:** R5 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-COL-003](15-col.md#cf-col-003), [CF-DOC-006](16-doc.md#cf-doc-006), [CF-COL-006](15-col.md#cf-col-006)

**Acceptance criteria**

1. **Successful workflow:** Capture notes and media with project, storey, element or map location and synchronize them with deduplication after reconnect.
2. **Failure and boundary:** Untrusted device timestamps and low-confidence locations are labeled; revoked membership blocks upload acceptance.
3. **Evidence and verification:** Closure requires evidence and reviewer identity while preserving original media hashes and status history.

## CF-BLD-005

### Look-ahead and progress records

As a construction manager, I want progress linked to packages so that planning conversations share a stated measurement basis.

**Release:** R5 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-BLD-001](17-bld.md#cf-bld-001), [CF-BLD-004](17-bld.md#cf-bld-004)

**Acceptance criteria**

1. **Successful workflow:** Import a reviewed schedule and record planned and observed progress by package with dates and evidence.
2. **Failure and boundary:** Quantity installed, work claimed and payment approved remain separate measures; missing evidence cannot imply completion.
3. **Evidence and verification:** Keep source schedule revision and changes; predictions name assumptions and never rewrite reported actuals.

## CF-BLD-006

### Handover readiness

As a delivery lead, I want a handover checklist so that missing manuals, inspections and asset records are found before issue.

**Release:** R5 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-BLD-004](17-bld.md#cf-bld-004), [CF-OPS-001](18-ops.md#cf-ops-001), [CF-DOC-005](16-doc.md#cf-doc-005)

**Acceptance criteria**

1. **Successful workflow:** Required evidence is tracked by asset and space with owner, due date, review status and commissioning dependencies.
2. **Failure and boundary:** A photographed installation cannot count as commissioned equipment without the configured evidence and review.
3. **Evidence and verification:** Export outstanding obligations and an immutable handover package manifest.
