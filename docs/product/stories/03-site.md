# SITE — Site intelligence and civil context

Create a trustworthy site envelope with clear provenance and geometry limits.

**Current baseline:** Partial: rectangular local-metre GeoJSON import and user-entered setbacks. No general polygon offset, geospatial service, terrain or road solver.

**Reference basis:** T02, FO01–FO02 and original geometry requirements. See the [evidence ledger](../REFERENCE_RESEARCH.md).

**Status:** All six stories are proposed target capabilities. Partial baseline support does not mean acceptance is complete. Shared acceptance rules apply from the [story index](README.md).

[Product note](../PRODUCT_NOTE.md) · [Capability map](../CAPABILITY_MAP.md) · [Release gates](../ROADMAP_AND_RELEASE_GATES.md)

## CF-SITE-001

### Boundary import and calibration

As an architect, I want survey or polygon boundaries with explicit coordinates and units so that the model sits on a reliable site.

**Release:** R1 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-PORT-002](02-port.md#cf-port-002)

**Acceptance criteria**

1. **Successful workflow:** Import records CRS or local origin, units, source file and survey date; a preview validates scale and perimeter before acceptance.
2. **Failure and boundary:** Self-intersections, unsupported curves, missing CRS or implausible scale require repair or confirmation without changing the original file.
3. **Evidence and verification:** The accepted site stores provenance and a transform receipt; exports preserve the chosen coordinate policy.

## CF-SITE-002

### Exclusions and buildable envelope

As a site planner, I want setbacks, easements and no-build areas so that the solver uses the actual permitted design domain.

**Release:** R2 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-SITE-001](03-site.md#cf-site-001)

**Acceptance criteria**

1. **Successful workflow:** Given a validated polygon and explicit constraints, the envelope excludes holes and buffers and reports remaining area.
2. **Failure and boundary:** Invalid topology and conflicting restrictions return a visible infeasible domain; no tiny sliver becomes an automatic building zone.
3. **Evidence and verification:** Each restriction has an origin and applicability; changing it invalidates dependent layouts and analysis.

## CF-SITE-003

### Context layers and provenance

As a designer, I want surrounding buildings, roads and environmental context with source dates so that context can inform decisions at the right confidence.

**Release:** R2 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-SITE-001](03-site.md#cf-site-001)

**Acceptance criteria**

1. **Successful workflow:** A layer can be imported or connected with coverage, license, resolution and update metadata visible in the inspector.
2. **Failure and boundary:** Missing regional data remains unavailable; illustrative map geometry cannot replace a confirmed survey.
3. **Evidence and verification:** Context revisions are pinned to scenarios and cached only within provider terms and project permissions.

## CF-SITE-004

### Terrain and grading estimates

As a civil engineer, I want terrain-based cut/fill comparisons so that sitework implications are visible early.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-SITE-003](03-site.md#cf-site-003), [CF-QTO-002](10-qto.md#cf-qto-002)

**Acceptance criteria**

1. **Successful workflow:** Two terrain surfaces with compatible horizontal and vertical references produce auditable cut/fill volumes and the chosen method.
2. **Failure and boundary:** A missing vertical datum, coarse surface or disconnected region blocks or qualifies the result; costs require supplied rates.
3. **Evidence and verification:** Store source surfaces, interpolation settings, resolution sensitivity and an estimated or validated method state.

## CF-SITE-005

### Access and swept paths

As a civil engineer, I want driveway and vehicle-path checks so that access is tested geometrically.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-SITE-002](03-site.md#cf-site-002)

**Acceptance criteria**

1. **Successful workflow:** A selected vehicle envelope follows a path through access geometry and highlights clearance conflicts using documented assumptions.
2. **Failure and boundary:** No configured vehicle or unknown road connection produces an incomplete check, not a pass.
3. **Evidence and verification:** Save vehicle dimensions, clearance rule, path and collision evidence with each result.

## CF-SITE-006

### Existing conditions and utilities

As a project lead, I want trees, retained structures and utility constraints so that existing conditions survive design iteration.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-SITE-003](03-site.md#cf-site-003), [CF-PORT-003](02-port.md#cf-port-003)

**Acceptance criteria**

1. **Successful workflow:** Surveyed assets and utility corridors carry retain, remove, protect or unknown states and participate in obstacle checks.
2. **Failure and boundary:** A user cannot infer utility capacity or legal removal rights from a map symbol; unknown records remain explicit.
3. **Evidence and verification:** Link each condition to evidence and responsible reviewer; changes flag affected design scenarios.
