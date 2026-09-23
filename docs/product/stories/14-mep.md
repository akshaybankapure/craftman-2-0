# MEP — Building systems and multidisciplinary coordination

Represent fixtures, equipment and connectivity before enabling validated discipline calculations.

**Current baseline:** Not implemented: rendered fixtures and furniture do not form engineering systems.

**Reference basis:** Original building-system extension connected to LIB, STR, ENV and coordination. See the [evidence ledger](../REFERENCE_RESEARCH.md).

**Status:** All six stories are proposed target capabilities. Partial baseline support does not mean acceptance is complete. Shared acceptance rules apply from the [story index](README.md).

[Product note](../PRODUCT_NOTE.md) · [Capability map](../CAPABILITY_MAP.md) · [Release gates](../ROADMAP_AND_RELEASE_GATES.md)

## CF-MEP-001

### Fixture and system graph

As a services engineer, I want typed systems and connected equipment so that coordination has explicit topology.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-MAS-002](05-mas.md#cf-mas-002), [CF-LIB-004](08-lib.md#cf-lib-004)

**Acceptance criteria**

1. **Successful workflow:** Fixtures and equipment have system type, ports, storey, maintenance clearance and reviewed demand metadata.
2. **Failure and boundary:** A decorative object cannot be treated as a connected fixture; disconnected or incompatible ports remain flagged.
3. **Evidence and verification:** Preserve catalog version, designer-entered demands and physical-to-system element mappings.

## CF-MEP-002

### Drainage route alternatives

As a plumbing engineer, I want gravity-route candidates so that slopes and vertical connections can be inspected spatially.

**Release:** R4 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-MEP-001](14-mep.md#cf-mep-001), [CF-SITE-006](03-site.md#cf-site-006)

**Acceptance criteria**

1. **Successful workflow:** Routes respect configured slope ranges, invert levels, shafts and selected exclusion zones and show required openings.
2. **Failure and boundary:** A disconnected, uphill or geometrically impossible route is infeasible; missing outlet elevations block a complete route claim.
3. **Evidence and verification:** Store every assumed elevation, rule version and unresolved penetration for engineer review.

## CF-MEP-003

### Hydraulic calculation service

As a plumbing engineer, I want a validated network calculation so that pressure and demand assumptions can be checked.

**Release:** R4 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-MEP-001](14-mep.md#cf-mep-001), [CF-EXT-002](20-ext.md#cf-ext-002)

**Acceptance criteria**

1. **Successful workflow:** Supported networks report node pressures and pipe flows using declared units, boundary conditions, friction method and convergence limits.
2. **Failure and boundary:** Missing source pressure, invalid fluid properties and failed convergence yield diagnostics without accepted sizing.
3. **Evidence and verification:** Benchmark conservation and known network cases independently and preserve numerical residuals and solver version.

## CF-MEP-004

### Clash review and resolution

As a coordination lead, I want geometric and clearance clashes so that conflicts can be resolved with discipline ownership.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-MEP-001](14-mep.md#cf-mep-001), [CF-COL-003](15-col.md#cf-col-003), [CF-EDT-003](07-edt.md#cf-edt-003)

**Acceptance criteria**

1. **Successful workflow:** Classify hard intersections and configured clearance violations and assign each located issue to an owner.
2. **Failure and boundary:** Low-detail placeholders and unsupported geometry carry confidence limits; auto-resolve cannot move another discipline's locked elements.
3. **Evidence and verification:** Accepting a fix creates a semantic diff and reruns affected clash checks with issue lineage retained.

## CF-MEP-005

### Electrical and thermal service adapters

As a services engineer, I want bounded specialist integrations so that electrical and thermal models can be exchanged transparently.

**Release:** R4 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-MEP-001](14-mep.md#cf-mep-001), [CF-EXT-004](20-ext.md#cf-ext-004)

**Acceptance criteria**

1. **Successful workflow:** Each adapter declares supported calculations, required load schedules, design conditions and unit mappings before a job runs.
2. **Failure and boundary:** Missing weather, demand diversity or circuit topology blocks corresponding conclusions; one service cannot substitute for an unimplemented discipline.
3. **Evidence and verification:** Return provider receipts, mapped element IDs, exclusions and specialist review state.

## CF-MEP-006

### Coordinated equipment schedules

As a services engineer, I want schedules generated from reviewed system objects so that specification and quantities remain aligned.

**Release:** R4 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-MEP-001](14-mep.md#cf-mep-001), [CF-QTO-001](10-qto.md#cf-qto-001), [CF-DOC-005](16-doc.md#cf-doc-005)

**Acceptance criteria**

1. **Successful workflow:** The schedule lists equipment identity, specification version, location, connected system and quantity basis.
2. **Failure and boundary:** Unresolved substitutions and duplicate asset tags are flagged and cannot silently enter an issued equipment schedule.
3. **Evidence and verification:** A revision delta names changed equipment and its cost, clearance and maintenance impacts.
