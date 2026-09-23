# MAS — Massing, site capacity and parking

Test buildable volume and site organization before detailed units are fixed.

**Current baseline:** Not implemented beyond one rectangular footprint and extruded walls.

**Reference basis:** T01–T02, FO01 and SN01; additional coordination requirements are original. See the [evidence ledger](../REFERENCE_RESEARCH.md).

**Status:** All six stories are proposed target capabilities. Partial baseline support does not mean acceptance is complete. Shared acceptance rules apply from the [story index](README.md).

[Product note](../PRODUCT_NOTE.md) · [Capability map](../CAPABILITY_MAP.md) · [Release gates](../ROADMAP_AND_RELEASE_GATES.md)

## CF-MAS-001

### Editable massing alternatives

As a site designer, I want to draw and compare building masses so that capacity can be explored before detailed planning.

**Release:** R2 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-SITE-002](03-site.md#cf-site-002), [CF-PORT-003](02-port.md#cf-port-003)

**Acceptance criteria**

1. **Successful workflow:** Masses have height, storey assumptions, use allocation and footprint; edits update envelope containment and defined area metrics.
2. **Failure and boundary:** A mass outside the buildable envelope remains a visible violation and is not reported as a feasible development.
3. **Evidence and verification:** Each alternative stores its geometric parameters and assumptions independently of rendered meshes.

## CF-MAS-002

### Storeys and vertical cores

As an architect, I want explicit storeys and aligned cores so that a building is more than repeated visual floors.

**Release:** R2 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-BRF-003](04-brf.md#cf-brf-003), [CF-MAS-001](05-mas.md#cf-mas-001)

**Acceptance criteria**

1. **Successful workflow:** Storeys have elevations and heights; stairs, lifts and shafts have spans and connection requirements across levels.
2. **Failure and boundary:** A missing landing, overlapping storey or disconnected core blocks relevant feasibility claims and identifies the affected levels.
3. **Evidence and verification:** Derived views, quantities and unit schedules share stable storey and core identities.

## CF-MAS-003

### Multiple buildings and shared site systems

As a developer, I want several buildings in one scenario so that shared access and amenities are coordinated.

**Release:** R2 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-MAS-002](05-mas.md#cf-mas-002)

**Acceptance criteria**

1. **Successful workflow:** Buildings have independent programs and shared site relationships; site totals reconcile with building schedules.
2. **Failure and boundary:** Shared areas and infrastructure are counted once, and deleting a building identifies dependent services before confirmation.
3. **Evidence and verification:** Store ownership and dependency of shared components and report impacts across buildings.

## CF-MAS-004

### Parking capacity and layout

As a planner, I want explicit stalls, aisles and ramps so that parking claims come from geometry rather than a ratio alone.

**Release:** R2 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-SITE-002](03-site.md#cf-site-002), [CF-MAS-001](05-mas.md#cf-mas-001)

**Acceptance criteria**

1. **Successful workflow:** A configured parking family produces countable spaces, accessible bays and connected circulation with stated dimensions.
2. **Failure and boundary:** A bay intersecting an obstacle or lacking access is excluded from feasible capacity; ramp limits remain sourced project constraints.
3. **Evidence and verification:** Reports separate target, placed, valid and unresolved spaces and include the generating assumptions.

## CF-MAS-005

### Landscape, open space and public realm

As an architect, I want outdoor program and pedestrian links so that site quality is part of the option comparison.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-MAS-003](05-mas.md#cf-mas-003), [CF-SITE-006](03-site.md#cf-site-006)

**Acceptance criteria**

1. **Successful workflow:** Open spaces have function and ownership; paths connect entrances and amenities and contribute to defined area metrics.
2. **Failure and boundary:** Decorative vegetation is not counted as surveyed tree protection or verified stormwater capacity.
3. **Evidence and verification:** Store planting and accessibility assumptions and identify areas excluded from each metric.

## CF-MAS-006

### Phased density scenarios

As a development analyst, I want phased density options so that capacity changes can be considered alongside shared infrastructure.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-MAS-003](05-mas.md#cf-mas-003), [CF-PORT-006](02-port.md#cf-port-006)

**Acceptance criteria**

1. **Successful workflow:** Each phase lists delivery order, dependencies and capacity; comparisons reconcile phase and overall totals.
2. **Failure and boundary:** A later phase cannot rely on an unavailable access or service without an explicit dependency warning.
3. **Evidence and verification:** Save scenario assumptions and include them in the feasibility package and economic inputs.
