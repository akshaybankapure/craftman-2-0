# LIB — Firm knowledge, libraries and configurable rules

Turn repeatable practice knowledge into versioned, inspectable building blocks.

**Current baseline:** Not implemented: current deterministic room patterns are code, not a governed user library.

**Reference basis:** F01–F03, AR01, HY01–HY02 and SN01. See the [evidence ledger](../REFERENCE_RESEARCH.md).

**Status:** All six stories are proposed target capabilities. Partial baseline support does not mean acceptance is complete. Shared acceptance rules apply from the [story index](README.md).

[Product note](../PRODUCT_NOTE.md) · [Capability map](../CAPABILITY_MAP.md) · [Release gates](../ROADMAP_AND_RELEASE_GATES.md)

## CF-LIB-001

### Governed plan and assembly library

As a practice manager, I want a library of plans, assemblies and rules so that reusable knowledge has ownership and applicability.

**Release:** R2 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-ORG-002](01-org.md#cf-org-002), [CF-BRF-001](04-brf.md#cf-brf-001)

**Acceptance criteria**

1. **Successful workflow:** An item records semantic content, author, license, applicable typologies, parameter bounds, validation fixtures and published version.
2. **Failure and boundary:** An unreviewed draft cannot replace a published item used by active projects; restricted material cannot be shared publicly.
3. **Evidence and verification:** Projects pin library versions and can inspect their source and review history.

## CF-LIB-002

### Unit families and instance overrides

As an architect, I want adaptable unit families so that repeated units can evolve without erasing local exceptions.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-LIB-001](08-lib.md#cf-lib-001), [CF-EDT-003](07-edt.md#cf-edt-003)

**Acceptance criteria**

1. **Successful workflow:** Instances have transforms and explicit overrides; a family update previews affected and excluded properties before applying commands.
2. **Failure and boundary:** A mirrored or resized instance must revalidate doors, clearances and graph constraints; a local override is never silently lost.
3. **Evidence and verification:** Record family version, instance diff and the user decision for every update.

## CF-LIB-003

### Firm rule configuration

As a practice manager, I want typed firm rules so that office preferences are consistent and remain distinct from law.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-LIB-001](08-lib.md#cf-lib-001), [CF-REG-001](12-reg.md#cf-reg-001)

**Acceptance criteria**

1. **Successful workflow:** A rule declares inputs, units, scope, severity and evidence and can be tested against example projects before publication.
2. **Failure and boundary:** A firm preference cannot claim statutory authority; contradictory rules expose their conflict instead of silently overriding each other.
3. **Evidence and verification:** Publish rule changes with regression results, owner and effective project applicability.

## CF-LIB-004

### Equipment and furniture catalogs

As an interior or MEP designer, I want dimensioned product objects so that placement uses operation and maintenance needs as well as appearance.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-LIB-001](08-lib.md#cf-lib-001), [CF-LAY-006](06-lay.md#cf-lay-006)

**Acceptance criteria**

1. **Successful workflow:** A catalog item separates display mesh, physical dimensions, clearance envelopes, connection points and specification provenance.
2. **Failure and boundary:** Missing dimensions disable fit checks; visual scale changes cannot rewrite a manufacturer's specified size without a custom variant.
3. **Evidence and verification:** Store source, version, license and replacement mapping when a catalog item is retired.

## CF-LIB-005

### Template upgrade review

As a project lead, I want to inspect library upgrades across projects so that improvements do not become uncontrolled model changes.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-LIB-002](08-lib.md#cf-lib-002), [CF-EDT-004](07-edt.md#cf-edt-004)

**Acceptance criteria**

1. **Successful workflow:** The upgrade report lists dependent instances, semantic differences, affected analyses and required review.
2. **Failure and boundary:** Cross-organization libraries require permission; incompatible schema or missing migrations block the update.
3. **Evidence and verification:** Accept, defer and reject decisions remain tied to the original and proposed versions.

## CF-LIB-006

### Practice knowledge search

As a designer, I want to find relevant prior decisions and templates so that I reuse evidence rather than guess at intent.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-PORT-005](02-port.md#cf-port-005), [CF-LIB-001](08-lib.md#cf-lib-001)

**Acceptance criteria**

1. **Successful workflow:** Search filters by typology, jurisdiction, phase and permissions and links a result to its original model or decision.
2. **Failure and boundary:** A result from another tenant or a superseded standard cannot be presented as applicable project guidance.
3. **Evidence and verification:** Each answer cites source records and indicates uncertainty when the stored history does not answer the question.
