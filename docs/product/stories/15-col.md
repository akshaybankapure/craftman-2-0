# COL — Collaboration, reviews and decisions

Let teams review the same project state with explicit scope, permissions and conflict handling.

**Current baseline:** Partial: account ownership and revision conflicts exist. Shared membership, review workflows and concurrent editing do not.

**Reference basis:** FO03, SN01, HY01; AR01 availability caveat is preserved in research. See the [evidence ledger](../REFERENCE_RESEARCH.md).

**Status:** All six stories are proposed target capabilities. Partial baseline support does not mean acceptance is complete. Shared acceptance rules apply from the [story index](README.md).

[Product note](../PRODUCT_NOTE.md) · [Capability map](../CAPABILITY_MAP.md) · [Release gates](../ROADMAP_AND_RELEASE_GATES.md)

## CF-COL-001

### Scoped review access

As a project lead, I want a read-only review invitation so that a client can inspect a selected scenario without seeing private project data.

**Release:** R2 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-ORG-002](01-org.md#cf-org-002), [CF-PORT-003](02-port.md#cf-port-003)

**Acceptance criteria**

1. **Successful workflow:** An invitation grants named or expiring access to a specified snapshot and an explicit set of drawings, comments and metrics.
2. **Failure and boundary:** Revoked or expired access fails server-side; hidden economic assumptions cannot be retrieved through associated artifact endpoints.
3. **Evidence and verification:** Audit invitations, scope changes and access without placing bearer tokens in logs.

## CF-COL-002

### Concurrent editing and conflicts

As a designer, I want conflict-aware shared editing so that other users' changes cannot silently overwrite my work.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-EDT-002](07-edt.md#cf-edt-002), [CF-ORG-002](01-org.md#cf-org-002), [CF-EDT-004](07-edt.md#cf-edt-004)

**Acceptance criteria**

1. **Successful workflow:** Independent compatible commands can be ordered and merged against a canonical revision with visible collaborator presence.
2. **Failure and boundary:** Conflicting edits to dependent geometry require a rebase preview or rejection; network retries cannot duplicate commands.
3. **Evidence and verification:** Store authoritative command order, actor and conflict resolution and test reconnect after stale offline edits.

## CF-COL-003

### Located issues and assignments

As a coordinator, I want issues tied to elements and viewpoints so that feedback survives model iteration.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-EDT-004](07-edt.md#cf-edt-004), [CF-ORG-002](01-org.md#cf-org-002)

**Acceptance criteria**

1. **Successful workflow:** Each issue has owner, due date, snapshot, element references, viewpoint and an explicit status transition history.
2. **Failure and boundary:** Deleted or split elements retain an orphaned or remapped reference; closing an issue requires a reason and does not delete evidence.
3. **Evidence and verification:** Export issue records with supported BCF mappings and a report of fields that cannot be exchanged.

## CF-COL-004

### Snapshot decision and approval

As a client reviewer, I want an approval tied to an exact scope so that the team's next step has an unambiguous basis.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-COL-001](15-col.md#cf-col-001), [CF-PORT-005](02-port.md#cf-port-005)

**Acceptance criteria**

1. **Successful workflow:** A reviewer records approve, reject or request changes against a frozen snapshot, review scope and known outstanding issues.
2. **Failure and boundary:** Editing the live model does not transfer approval; a user cannot approve outside the configured role or present internal approval as certification.
3. **Evidence and verification:** Preserve decision rationale, identity, time and package hash with superseding decisions linked.

## CF-COL-005

### Presentation frames and comparison

As an architect, I want understandable live or pinned presentation frames so that the client can compare plans and consequences together.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-COL-001](15-col.md#cf-col-001), [CF-DOC-001](16-doc.md#cf-doc-001)

**Acceptance criteria**

1. **Successful workflow:** Frames combine selected views, metrics and annotations and visibly declare whether they follow the live model or a snapshot.
2. **Failure and boundary:** A stale analysis or unavailable layer remains labeled in the frame; a saved image cannot inherit a newer model's approval.
3. **Evidence and verification:** Exported presentations identify their source snapshot, scope and issue date.

## CF-COL-006

### Access revocation and reconnect

As an administrator, I want membership changes to apply during active sessions so that a former collaborator cannot keep retrieving project data.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-ORG-002](01-org.md#cf-org-002), [CF-COL-001](15-col.md#cf-col-001)

**Acceptance criteria**

1. **Successful workflow:** Revoke access across model, search, uploads, jobs and short-lived asset URLs and recheck rights on reconnect.
2. **Failure and boundary:** Already downloaded files cannot be recalled; the interface explains this boundary without claiming remote deletion.
3. **Evidence and verification:** Permission tests cover active sessions and queued jobs, and audit records show the effective revocation point.
