# EDT — 2D/3D editing and model integrity

Make direct manipulation precise, reversible and safe for the canonical model.

**Current baseline:** Partial: wall moves, room rename, window width edits, semantic 3D, runtime validation and session undo. No broad drafting or robust import reconstruction.

**Reference basis:** MK01, SN01 and F02; command and validation architecture from the master specification. See the [evidence ledger](../REFERENCE_RESEARCH.md).

**Status:** All six stories are proposed target capabilities. Partial baseline support does not mean acceptance is complete. Shared acceptance rules apply from the [story index](README.md).

[Product note](../PRODUCT_NOTE.md) · [Capability map](../CAPABILITY_MAP.md) · [Release gates](../ROADMAP_AND_RELEASE_GATES.md)

## CF-EDT-001

### Precise geometric editing

As a designer, I want snaps, dimensions and constraints so that direct edits produce valid semantic geometry.

**Release:** R1 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-PORT-002](02-port.md#cf-port-002)

**Acceptance criteria**

1. **Successful workflow:** A supported wall, room or opening edit uses explicit units and live constraint feedback, then commits one validated operation.
2. **Failure and boundary:** Degenerate or contradictory geometry is rejected atomically; a drag cancel restores the previous model and selection.
3. **Evidence and verification:** The operation records affected elements, snapping/tolerance policy and resulting dependency invalidation.

## CF-EDT-002

### Durable history and undo boundaries

As an architect, I want reliable undo and named recovery points so that I can experiment without hidden loss.

**Release:** R1 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-PORT-003](02-port.md#cf-port-003), [CF-ORG-004](01-org.md#cf-org-004)

**Acceptance criteria**

1. **Successful workflow:** Reversible commands survive the documented session policy; a saved recovery point can be reopened without changing the current branch.
2. **Failure and boundary:** Undo cannot replay a stale provider proposal or reverse another user's accepted change without a conflict review.
3. **Evidence and verification:** Show what the undo scope covers and preserve monotonic project revisions and an audit record.

## CF-EDT-003

### Element locks and intent preservation

As a project lead, I want to lock elements and parameters so that generation respects accepted design intent.

**Release:** R2 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-ORG-002](01-org.md#cf-org-002), [CF-EDT-001](07-edt.md#cf-edt-001)

**Acceptance criteria**

1. **Successful workflow:** A lock specifies owner, scope and reason and is enforced by manual, automated and imported operations.
2. **Failure and boundary:** A shared-boundary edit that would alter a locked room fails with a readable dependency conflict.
3. **Evidence and verification:** A privileged unlock records rationale and appears in the scenario diff.

## CF-EDT-004

### Semantic diff and impact preview

As a reviewer, I want element-level changes and predicted downstream effects so that I can assess a proposal before applying it.

**Release:** R2 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-EDT-001](07-edt.md#cf-edt-001), [CF-PORT-003](02-port.md#cf-port-003)

**Acceptance criteria**

1. **Successful workflow:** A preview identifies created, changed and removed entities plus affected quantities, analyses and issues.
2. **Failure and boundary:** A preview based on an older revision cannot be accepted without recomputation; unsupported impact estimates stay unknown.
3. **Evidence and verification:** The accepted command retains the preview's source revision, method and rationale.

## CF-EDT-005

### Synchronized views and accessible interaction

As a designer using a desktop or tablet, I want coherent selection and keyboard-accessible controls so that spatial editing is usable across devices.

**Release:** R1 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-EDT-001](07-edt.md#cf-edt-001)

**Acceptance criteria**

1. **Successful workflow:** Selecting an element highlights its plan, 3D view and schedule; numeric alternatives exist for drag-only operations.
2. **Failure and boundary:** WebGL failure preserves 2D editing; reduced motion, touch cancellation and visible focus remain usable.
3. **Evidence and verification:** Test named devices and performance fixtures, including metadata edits that do not rebuild geometry.

## CF-EDT-006

### Confidence-aware drawing reconstruction

As an architect, I want imported drawings converted into reviewable semantic candidates so that uncertain recognition never becomes hidden precision.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-DOC-006](16-doc.md#cf-doc-006), [CF-SITE-001](03-site.md#cf-site-001)

**Acceptance criteria**

1. **Successful workflow:** Scale calibration and symbol/line interpretation produce candidates with confidence and source overlays for acceptance.
2. **Failure and boundary:** Missing scale or ambiguous walls block dimensional acceptance; generated visual details cannot fill unknown measurements silently.
3. **Evidence and verification:** Record original artifact, transform, recognition version, manual corrections and reconstruction validation.
