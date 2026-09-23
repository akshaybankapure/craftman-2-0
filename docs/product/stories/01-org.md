# ORG — Organization, access and trust

Provide the identity, permissions and recovery foundation needed before customer projects become shared commercial records.

**Current baseline:** Partial: account authentication and owner-scoped PostgreSQL project storage exist. Organizations, roles, recovery and enterprise administration do not.

**Reference basis:** Original platform requirements; enterprise patterns in F01, FO03 and SN01. See the [evidence ledger](../REFERENCE_RESEARCH.md).

**Status:** All six stories are proposed target capabilities. Partial baseline support does not mean acceptance is complete. Shared acceptance rules apply from the [story index](README.md).

[Product note](../PRODUCT_NOTE.md) · [Capability map](../CAPABILITY_MAP.md) · [Release gates](../ROADMAP_AND_RELEASE_GATES.md)

## CF-ORG-001

### Organization workspace

As a practice administrator, I want projects grouped under an organization so that practice ownership survives staffing changes.

**Release:** R1 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** None.

**Acceptance criteria**

1. **Successful workflow:** Given an organization, when its owner creates a project, then the project has an explicit organization owner and membership policy.
2. **Failure and boundary:** A personal account cannot enumerate another organization's projects or infer titles through search or asset endpoints.
3. **Evidence and verification:** Organization creation, ownership transfer and removal record actor, time and affected resources.

## CF-ORG-002

### Project roles

As a project lead, I want viewer, commenter, editor and reviewer roles so that each collaborator gets appropriate powers.

**Release:** R1 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-ORG-001](01-org.md#cf-org-001)

**Acceptance criteria**

1. **Successful workflow:** Given a role matrix, when each role calls read, edit, export and review endpoints, then server decisions match the matrix.
2. **Failure and boundary:** Changing the browser interface or using a direct request cannot bypass a denied capability; a revoked role stops new access.
3. **Evidence and verification:** Permission changes record scope and authorizer; automated tests cover every protected resource class.

## CF-ORG-003

### Account recovery and session control

As an account holder, I want verified recovery and session revocation so that I can regain access without weakening other accounts.

**Release:** R1 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-ORG-001](01-org.md#cf-org-001)

**Acceptance criteria**

1. **Successful workflow:** A single-use recovery token expires, rotates credentials and lets the user revoke existing sessions.
2. **Failure and boundary:** Expired, reused and guessed tokens fail; responses do not disclose whether a private account exists.
3. **Evidence and verification:** Security events exclude passwords and tokens and are available to the authorized account owner.

## CF-ORG-004

### Audit and recovery

As an administrator, I want restorable project snapshots and a server-authored audit trail so that accidental loss can be investigated and reversed.

**Release:** R1 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-ORG-002](01-org.md#cf-org-002)

**Acceptance criteria**

1. **Successful workflow:** A restore exercise rebuilds a selected project from its backup and reports the recovered revision and missing interval, if any.
2. **Failure and boundary:** An interrupted backup cannot be marked restorable; a client cannot forge the server audit identity.
3. **Evidence and verification:** Record backup policy, last successful restore drill and bounded retention; preserve the original project during a restore preview.

## CF-ORG-005

### Data lifecycle controls

As a data steward, I want export, retention and deletion rules so that project data follows an explicit agreement.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-ORG-004](01-org.md#cf-org-004)

**Acceptance criteria**

1. **Successful workflow:** An authorized export enumerates documents, artifacts, receipts and omissions; a deletion request produces a reviewable resource inventory.
2. **Failure and boundary:** Held records are not deleted silently; one tenant's retention change cannot alter another tenant's artifacts.
3. **Evidence and verification:** Deletion and retention actions keep minimum policy-permitted audit evidence without retaining hidden geometry copies.

## CF-ORG-006

### Enterprise identity

As an enterprise administrator, I want federated sign-in and managed membership so that access follows the organization directory.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-ORG-002](01-org.md#cf-org-002), [CF-ORG-003](01-org.md#cf-org-003)

**Acceptance criteria**

1. **Successful workflow:** An approved identity provider maps users to configured organization roles and deprovisioning invalidates active access.
2. **Failure and boundary:** Missing or conflicting group mappings deny privilege escalation; emergency access has a documented independent review path.
3. **Evidence and verification:** Federation settings, provisioning actions and session policies are versioned and tested in a dedicated tenant fixture.
