# REG — Regulation sources and review coverage

Make jurisdiction, editions, applicability and review evidence explicit before publishing any regulatory conclusion.

**Current baseline:** Not implemented: user-entered setbacks are project assumptions, not verified statutory rules.

**Reference basis:** F01, AR01, T02 as workflow inspiration only; source governance is an original requirement. See the [evidence ledger](../REFERENCE_RESEARCH.md).

**Status:** All six stories are proposed target capabilities. Partial baseline support does not mean acceptance is complete. Shared acceptance rules apply from the [story index](README.md).

[Product note](../PRODUCT_NOTE.md) · [Capability map](../CAPABILITY_MAP.md) · [Release gates](../ROADMAP_AND_RELEASE_GATES.md)

## CF-REG-001

### Source and jurisdiction registry

As a project architect, I want a registry of authoritative sources so that every regulatory constraint has an inspectable basis.

**Release:** R2 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-PORT-002](02-port.md#cf-port-002)

**Acceptance criteria**

1. **Successful workflow:** A source records issuer, jurisdiction, edition, adoption status, effective dates, clause locator and permitted stored content.
2. **Failure and boundary:** A missing adoption decision or superseded source remains unverified and cannot become an active mandatory rule automatically.
3. **Evidence and verification:** A reviewer records applicability and evidence for the selected project and typology.

## CF-REG-002

### Clause retrieval and explanation

As a designer, I want relevant clauses with context so that I can inspect the source behind a proposed interpretation.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-REG-001](12-reg.md#cf-reg-001), [CF-DOC-006](16-doc.md#cf-doc-006)

**Acceptance criteria**

1. **Successful workflow:** Search returns edition-specific citations and neighboring context permitted by the source license, separated from generated explanation.
2. **Failure and boundary:** Conflicting editions, unreadable scans and absent clauses produce explicit uncertainty instead of invented references.
3. **Evidence and verification:** Save retrieval inputs, source versions and reviewer decisions; source text cannot grant tools or modify permissions.

## CF-REG-003

### Verified executable rules

As a standards curator, I want reviewed rules compiled into bounded checks so that recurring requirements can be applied consistently.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-REG-001](12-reg.md#cf-reg-001), [CF-EDT-001](07-edt.md#cf-edt-001)

**Acceptance criteria**

1. **Successful workflow:** A typed rule declares inputs, units, applicability, source clause, verifier and positive and negative fixtures before activation.
2. **Failure and boundary:** An unreviewed extraction cannot become a mandatory rule; unsupported geometry yields not-evaluated instead of pass.
3. **Evidence and verification:** Version rule definitions and signatures with reproducible test receipts and a rollback path.

## CF-REG-004

### Canvas findings and coverage

As a reviewer, I want located findings and a coverage statement so that I can distinguish a passed check from an unassessed obligation.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-REG-003](12-reg.md#cf-reg-003), [CF-COL-003](15-col.md#cf-col-003)

**Acceptance criteria**

1. **Successful workflow:** Findings identify affected elements, measured value, threshold, rule version and status including not-evaluated.
2. **Failure and boundary:** Zero findings cannot display a whole-building compliance badge when applicable obligations remain unassessed.
3. **Evidence and verification:** A coverage report lists assessed, excluded, unknown and manually reviewed requirements against a pinned snapshot.

## CF-REG-005

### Adoption changes and exceptions

As a project lead, I want rule updates and documented exceptions so that a new source does not silently rewrite a live project.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-REG-003](12-reg.md#cf-reg-003), [CF-EDT-004](07-edt.md#cf-edt-004)

**Acceptance criteria**

1. **Successful workflow:** Compare editions and preview affected findings before selecting a new rule set; each exception has scope, rationale, evidence and reviewer.
2. **Failure and boundary:** A user preference cannot waive a mandatory obligation or pretend to be an authority-granted variance.
3. **Evidence and verification:** Preserve prior assessments and invalidate dependent results with an explicit change receipt.

## CF-REG-006

### Submission readiness review

As a project architect, I want an evidence checklist so that a submission package makes unresolved requirements visible.

**Release:** R4 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-REG-004](12-reg.md#cf-reg-004), [CF-DOC-005](16-doc.md#cf-doc-005)

**Acceptance criteria**

1. **Successful workflow:** The checklist collects required drawings, calculations, reviews and external approvals for a configured submission type.
2. **Failure and boundary:** Incomplete evidence blocks the internal ready-for-review state; internal completion never claims external approval.
3. **Evidence and verification:** Export scope, source editions, reviewer identities and open exceptions with the issued snapshot.
