# DOC — Documents, model exchange and deliverables

Make incoming evidence and outgoing models inspectable, versioned and explicit about information loss.

**Current baseline:** Partial: semantic JSON and quantity/history CSV exports exist; general document intake, CAD and BIM exchange do not.

**Reference basis:** F01, AR01, MK01–MK02, SN01, HY01, FO01. See the [evidence ledger](../REFERENCE_RESEARCH.md).

**Status:** All six stories are proposed target capabilities. Partial baseline support does not mean acceptance is complete. Shared acceptance rules apply from the [story index](README.md).

[Product note](../PRODUCT_NOTE.md) · [Capability map](../CAPABILITY_MAP.md) · [Release gates](../ROADMAP_AND_RELEASE_GATES.md)

## CF-DOC-001

### Feasibility review package

As an architect, I want a coherent concept report so that a decision can be reviewed outside the studio.

**Release:** R2 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-PORT-003](02-port.md#cf-port-003), [CF-QTO-001](10-qto.md#cf-qto-001)

**Acceptance criteria**

1. **Successful workflow:** Generate plans, scenario metrics, assumptions, provenance, unresolved issues and a clear scope statement from one frozen snapshot.
2. **Failure and boundary:** Missing analyses are listed as absent, and unsupported checks are never replaced with a generic passed badge.
3. **Evidence and verification:** The package has a manifest, snapshot ID, generation version and reproducible content hashes.

## CF-DOC-002

### IFC semantic exchange

As a BIM coordinator, I want a declared IFC subset so that consultants can inspect the model in their existing tools.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-MAS-002](05-mas.md#cf-mas-002), [CF-EDT-004](07-edt.md#cf-edt-004)

**Acceptance criteria**

1. **Successful workflow:** Map supported sites, buildings, storeys, spaces, walls and openings with stable GUIDs, units, placements and properties under one named schema.
2. **Failure and boundary:** Unsupported objects and approximated geometry appear in an exchange loss report; successful file creation alone is not a passing export.
3. **Evidence and verification:** Validate schema and open benchmark models in an independent consumer, recording entity counts and dimensions.

## CF-DOC-003

### CAD and measured drawing output

As an architect, I want dimensioned plans and supported CAD output so that consultants can reconstruct neither scale nor intent by guessing.

**Release:** R2 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-EDT-001](07-edt.md#cf-edt-001), [CF-PORT-003](02-port.md#cf-port-003)

**Acceptance criteria**

1. **Successful workflow:** Output named layers, units, scale, dimensions and room schedules from a pinned snapshot with a declared DXF subset.
2. **Failure and boundary:** Unsupported curves, clipping and text encodings produce a loss report; a raster render cannot be labeled editable CAD.
3. **Evidence and verification:** Reimport representative files in an independent reader and reconcile key dimensions and room identities.

## CF-DOC-004

### Exchange validation and round trips

As a BIM coordinator, I want format-specific validation so that an imported or reimported model states what survived.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-DOC-002](16-doc.md#cf-doc-002), [CF-DOC-006](16-doc.md#cf-doc-006)

**Acceptance criteria**

1. **Successful workflow:** Compare entity counts, coordinates, GUID mappings, properties and supported geometry within declared tolerances.
2. **Failure and boundary:** A failed or partial mapping cannot overwrite the canonical model; import occurs as a reviewable staged revision.
3. **Evidence and verification:** Store the source hash, adapter version, discrepancies and acceptance decisions for each exchange.

## CF-DOC-005

### Issued packages and transmittals

As a document controller, I want immutable issued packages so that every recipient can identify the same deliverable revision.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-DOC-001](16-doc.md#cf-doc-001), [CF-COL-004](15-col.md#cf-col-004)

**Acceptance criteria**

1. **Successful workflow:** An authorized issue operation freezes files, model revision, review scope, recipient register and supersession links.
2. **Failure and boundary:** Missing required internal review blocks issue for that package class; editing a file creates a new issue rather than changing the prior one.
3. **Evidence and verification:** Record issue time and delivery status separately; external delivery requires a configured authorized action.

## CF-DOC-006

### Artifact intake and validation

As a designer, I want a controlled upload inbox so that source files can be inspected before they affect the model.

**Release:** R1 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-ORG-002](01-org.md#cf-org-002)

**Acceptance criteria**

1. **Successful workflow:** Record file type, size, content hash, source and ownership, then parse supported formats in a resource-limited service.
2. **Failure and boundary:** Corrupt files, oversized archives, active content and unconfirmed scales remain quarantined or unresolved and cannot execute instructions.
3. **Evidence and verification:** A staged extraction records parser version, warnings and human-confirmed mappings before any command is accepted.
