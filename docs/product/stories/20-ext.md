# EXT — Platform APIs, computation and integrations

Create stable contracts for computation, exchange and bounded extensions as the product grows.

**Current baseline:** Partial: worker optimization, typed package boundaries and a basic API exist. No public API, durable job service or connector platform.

**Reference basis:** HY02 as historical architecture reference; F01, FO03, SN01 and HY01 for exchange needs. See the [evidence ledger](../REFERENCE_RESEARCH.md).

**Status:** All six stories are proposed target capabilities. Partial baseline support does not mean acceptance is complete. Shared acceptance rules apply from the [story index](README.md).

[Product note](../PRODUCT_NOTE.md) · [Capability map](../CAPABILITY_MAP.md) · [Release gates](../ROADMAP_AND_RELEASE_GATES.md)

## CF-EXT-001

### Versioned APIs and webhooks

As an integration developer, I want documented scoped APIs so that approved workflows can exchange data without scraping the interface.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-ORG-002](01-org.md#cf-org-002), [CF-PORT-003](02-port.md#cf-port-003)

**Acceptance criteria**

1. **Successful workflow:** APIs publish schemas, version policy, scopes, pagination and idempotency; signed webhooks identify tenant, event and resource revision.
2. **Failure and boundary:** Replayed or forged events fail validation and unauthorized resources remain inaccessible through list and search endpoints.
3. **Evidence and verification:** Provide contract fixtures, deprecation notices and delivery receipts without secrets or sensitive payloads in logs.

## CF-EXT-002

### Durable jobs and cancellation

As a designer, I want reliable background computation so that a long analysis survives refresh and reports a trustworthy state.

**Release:** R2 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-PORT-003](02-port.md#cf-port-003)

**Acceptance criteria**

1. **Successful workflow:** Jobs track queued, running, succeeded, failed, cancelling and cancelled states with input hash, progress and bounded retry policy.
2. **Failure and boundary:** Late results cannot attach to a newer revision; cancellation prevents result promotion and duplicate submissions share an idempotent identity.
3. **Evidence and verification:** Store compute receipt, resource usage and outcome and test worker interruption plus recovery.

## CF-EXT-003

### Bounded automation recipes

As a computational designer, I want reusable typed recipes so that firm logic can run consistently across approved projects.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-EXT-001](20-ext.md#cf-ext-001), [CF-EXT-002](20-ext.md#cf-ext-002), [CF-AIX-001](19-aix.md#cf-aix-001)

**Acceptance criteria**

1. **Successful workflow:** A versioned recipe declares input/output schemas, required capabilities, resource limits and a previewable command plan.
2. **Failure and boundary:** Untrusted recipes cannot access arbitrary filesystem paths, network endpoints or other tenants and cannot bypass model validation.
3. **Evidence and verification:** Save package hash, author review, execution environment and deterministic seed where relevant for replay.

## CF-EXT-004

### Connector permissions and fidelity

As an administrator, I want explicit connector capabilities so that a nominal integration cannot obscure data loss or broad account access.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-EXT-001](20-ext.md#cf-ext-001), [CF-DOC-006](16-doc.md#cf-doc-006)

**Acceptance criteria**

1. **Successful workflow:** A connector declares read/write resources, authentication scopes, geographic availability, mappings and supported versions before enablement.
2. **Failure and boundary:** Revocation terminates future access and pending writes; unsupported fields or regional data are reported rather than fabricated.
3. **Evidence and verification:** A pilot verifies permission boundaries, actual imported output and documented service terms before the connector is advertised.

## CF-EXT-005

### Schema evolution and migrations

As a project owner, I want older projects opened safely so that an upgrade does not destroy their design intent.

**Release:** R1 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-PORT-002](02-port.md#cf-port-002)

**Acceptance criteria**

1. **Successful workflow:** Versioned migrations transform supported fixtures deterministically, validate invariants and retain a recoverable original.
2. **Failure and boundary:** Newer unsupported schemas open only through an explicit safe path or fail without overwriting data; partial migration never becomes the saved project.
3. **Evidence and verification:** Keep migration history, hashes and compatibility tests across server, local storage and semantic exports.

## CF-EXT-006

### Observability and resource limits

As an operator, I want service health and bounded resource use so that failures can be diagnosed without leaking customer content.

**Release:** R1 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-ORG-001](01-org.md#cf-org-001)

**Acceptance criteria**

1. **Successful workflow:** Record latency, job failures, storage pressure and rate-limit events with request IDs and redacted tenant-scoped diagnostics.
2. **Failure and boundary:** Oversized geometry, abusive upload rates and runaway compute fail within configured limits while preserving unrelated tenants' service.
3. **Evidence and verification:** Exercise alert routing, recovery and log retention in a documented drill with measured service objectives.
