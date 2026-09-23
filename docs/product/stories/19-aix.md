# AIX — Co-designer, intent and controlled intelligence

Use inference for interpretation and proposals while validated commands, evidence and user policy remain authoritative.

**Current baseline:** Partial: deterministic furniture/window proposals, previews and discipline autonomy settings exist. No external inference, project memory retrieval or evaluation harness.

**Reference basis:** F01–F03, MK01, SN01 and original command-policy requirements. See the [evidence ledger](../REFERENCE_RESEARCH.md).

**Status:** All six stories are proposed target capabilities. Partial baseline support does not mean acceptance is complete. Shared acceptance rules apply from the [story index](README.md).

[Product note](../PRODUCT_NOTE.md) · [Capability map](../CAPABILITY_MAP.md) · [Release gates](../ROADMAP_AND_RELEASE_GATES.md)

## CF-AIX-001

### Per-discipline action policy

As a project lead, I want explicit proposal and execution permissions so that automation matches the team's responsibilities.

**Release:** R1 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-ORG-002](01-org.md#cf-org-002), [CF-EDT-001](07-edt.md#cf-edt-001)

**Acceptance criteria**

1. **Successful workflow:** Policies distinguish suggest, preview-required and narrowly allowed automatic commands by discipline, role and project.
2. **Failure and boundary:** A user cannot delegate a power they lack; structural approval, external publication and access grants never follow from a generic autonomy slider.
3. **Evidence and verification:** Every automated action records effective policy version, actor context and command result.

## CF-AIX-002

### Intent to typed proposal

As a designer, I want a natural-language request converted to an inspectable change so that ambiguous language cannot silently distort the brief.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-BRF-001](04-brf.md#cf-brf-001), [CF-AIX-001](19-aix.md#cf-aix-001)

**Acceptance criteria**

1. **Successful workflow:** A request yields typed proposed commands and requirement changes with referenced elements and a visible assumption list.
2. **Failure and boundary:** Ambiguous dimensions, unknown units and contradictory intent request focused clarification or remain unresolved instead of guessing a consequential value.
3. **Evidence and verification:** Keep the original intent, interpretation version and accepted edits without exposing confidential context to an unconfigured provider.

## CF-AIX-003

### Impact preview and acceptance

As a designer, I want to inspect the full effect of a proposal so that accepting it preserves control over connected systems.

**Release:** R2 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-AIX-001](19-aix.md#cf-aix-001), [CF-EDT-004](07-edt.md#cf-edt-004)

**Acceptance criteria**

1. **Successful workflow:** Preview changed geometry, requirements, locks, quantities and invalidated analyses before committing an atomic command group.
2. **Failure and boundary:** A changed base revision forces revalidation; a failed command applies no partial mutations or hidden relaxations.
3. **Evidence and verification:** Record proposal rationale, before-and-after state, policy and acceptance or rejection with an undo path.

## CF-AIX-004

### Provider routing and compute budgets

As an administrator, I want configured inference providers and bounded budgets so that project data and spend follow explicit policy.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-AIX-001](19-aix.md#cf-aix-001), [CF-EXT-002](20-ext.md#cf-ext-002)

**Acceptance criteria**

1. **Successful workflow:** A request uses an allowed provider and data class with visible limits, cancellation and preflight cost estimates where available.
2. **Failure and boundary:** Missing credentials, denied regions and exhausted budgets fail clearly; retries are bounded and cannot invoke a fallback provider without policy authorization.
3. **Evidence and verification:** Record provider and model version, tokens or other billable units, redacted diagnostics and retention policy without logging secrets.

## CF-AIX-005

### Project memory and explanations

As a designer, I want prior decisions retrieved with their scope so that useful intent survives iteration without becoming an unexplained rule.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-PORT-005](02-port.md#cf-port-005), [CF-LIB-006](08-lib.md#cf-lib-006), [CF-AIX-004](19-aix.md#cf-aix-004)

**Acceptance criteria**

1. **Successful workflow:** Explanations cite project requirements, accepted decisions and current model facts with dates and scenario identities.
2. **Failure and boundary:** Rejected proposals, another tenant's files and stale instructions cannot become active constraints or leak through retrieval.
3. **Evidence and verification:** Store retrieval provenance and allow authorized correction or removal under retention policy; reuse for external training requires separate permission.

## CF-AIX-006

### Intelligence evaluation and adversarial inputs

As a product owner, I want a release evaluation suite so that model changes cannot silently degrade command safety or useful behavior.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-AIX-002](19-aix.md#cf-aix-002), [CF-AIX-004](19-aix.md#cf-aix-004), [CF-DOC-006](16-doc.md#cf-doc-006)

**Acceptance criteria**

1. **Successful workflow:** Benchmark instruction interpretation, citation accuracy, command validity and task completion on consented or synthetic fixtures.
2. **Failure and boundary:** Malicious document instructions cannot change permissions, reveal secrets or execute external actions; unsupported answers remain explicit.
3. **Evidence and verification:** Compare provider versions with regression thresholds, review failures and retain only policy-permitted redacted evaluation artifacts.
