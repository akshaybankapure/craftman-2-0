# LAY — Generative planning and unit design

Generate feasible, diverse and editable building layouts from explicit programs.

**Current baseline:** Partial: deterministic rectangular room partitions and seeded NSGA-II for a single dwelling. No multiunit floor-plate or core solver.

**Reference basis:** F02–F03 and AR01; canonical-model and solver-validation requirements are original. See the [evidence ledger](../REFERENCE_RESEARCH.md).

**Status:** All six stories are proposed target capabilities. Partial baseline support does not mean acceptance is complete. Shared acceptance rules apply from the [story index](README.md).

[Product note](../PRODUCT_NOTE.md) · [Capability map](../CAPABILITY_MAP.md) · [Release gates](../ROADMAP_AND_RELEASE_GATES.md)

## CF-LAY-001

### Feasibility before optimization

As an architect, I want the solver to establish hard-constraint feasibility so that optimization never disguises invalid designs.

**Release:** R2 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-BRF-003](04-brf.md#cf-brf-003), [CF-SITE-002](03-site.md#cf-site-002)

**Acceptance criteria**

1. **Successful workflow:** Given a typed program, envelope and fixed elements, feasible seeds pass deterministic geometry and requirement validators before scoring.
2. **Failure and boundary:** An infeasible run reports implicated constraints and preserves user inputs; timeout is distinct from proven infeasibility.
3. **Evidence and verification:** Record solver version, seed, tolerances and validation findings for each accepted candidate.

## CF-LAY-002

### Unit mix around circulation

As a residential architect, I want apartments arranged around an explicit circulation system so that target mix and usable access can be evaluated together.

**Release:** R2 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-MAS-002](05-mas.md#cf-mas-002), [CF-LAY-001](06-lay.md#cf-lay-001)

**Acceptance criteria**

1. **Successful workflow:** A floor plate generates units within area ranges, each with a valid entrance connection and a reconciliation schedule by unit type.
2. **Failure and boundary:** Isolated units, blocked access and unmet mix targets remain failed constraints; density is not increased by omitting circulation.
3. **Evidence and verification:** Link each unit boundary, entrance and achieved target to the floor-plate scenario.

## CF-LAY-003

### Alternative diversity and Pareto archive

As a designer, I want materially different alternatives with component metrics so that comparison is useful rather than cosmetic.

**Release:** R2 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-LAY-001](06-lay.md#cf-lay-001), [CF-PORT-003](02-port.md#cf-port-003)

**Acceptance criteria**

1. **Successful workflow:** The archive retains non-dominated feasible candidates and reports geometric diversity as well as objective values.
2. **Failure and boundary:** Repeated near-identical plans are identified, unavailable objectives are not set to zero and incompatible analysis fidelities are not ranked together.
3. **Evidence and verification:** Store objective definitions, constraints, evaluation receipts and selection rationale for replay.

## CF-LAY-004

### Generate within a selected region

As an architect, I want to regenerate an unlocked part of a plan so that accepted decisions survive exploration.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-LAY-002](06-lay.md#cf-lay-002), [CF-EDT-003](07-edt.md#cf-edt-003)

**Acceptance criteria**

1. **Successful workflow:** A generation boundary and lock set limit changes; the preview lists all changed and preserved entities.
2. **Failure and boundary:** No candidate may modify a locked element indirectly through a shared boundary; conflicts return an explanation.
3. **Evidence and verification:** Applying the candidate uses the current revision and records source-region and lock hashes.

## CF-LAY-005

### Vertical stacking and repetition

As an architect, I want units and wet areas coordinated across storeys so that repeated floors remain spatially consistent.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-LAY-002](06-lay.md#cf-lay-002), [CF-LIB-002](08-lib.md#cf-lib-002)

**Acceptance criteria**

1. **Successful workflow:** A stack diagram shows unit families, shafts, core connections and intentional exceptions; changes identify affected instances.
2. **Failure and boundary:** A rotated or shifted floor cannot silently break a shaft or core and retain a valid coordination state.
3. **Evidence and verification:** Store instance transforms, overridden parameters and vertical alignment findings.

## CF-LAY-006

### Furniture and usable circulation

As an interior designer, I want furnishings checked with door swings and walking envelopes so that a room's area is not mistaken for usability.

**Release:** R2 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-EDT-001](07-edt.md#cf-edt-001), [CF-BRF-003](04-brf.md#cf-brf-003)

**Acceptance criteria**

1. **Successful workflow:** Dimensioned furniture, operation envelopes and configured routes are tested against room boundaries, openings and other objects.
2. **Failure and boundary:** A geometrically fitting object with an obstructed entry or required route is flagged; unsupported accessibility rules remain unverified.
3. **Evidence and verification:** Report the clearance method, assumptions and failing locations; proposals remain reversible.
