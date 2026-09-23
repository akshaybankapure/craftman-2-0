# STR — Structural model and engineering review

Develop structural capabilities through validated analytical models and qualified review, beginning with coordination.

**Current baseline:** Not implemented: architectural walls have no verified load-bearing or analysis meaning.

**Reference basis:** Original engineering extension; not inferred from generative-planning vendor claims. See the [evidence ledger](../REFERENCE_RESEARCH.md).

**Status:** All six stories are proposed target capabilities. Partial baseline support does not mean acceptance is complete. Shared acceptance rules apply from the [story index](README.md).

[Product note](../PRODUCT_NOTE.md) · [Capability map](../CAPABILITY_MAP.md) · [Release gates](../ROADMAP_AND_RELEASE_GATES.md)

## CF-STR-001

### Analytical model preparation

As a structural engineer, I want explicit members, supports and material assumptions so that the analytical model is reviewable before solving.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-MAS-002](05-mas.md#cf-mas-002), [CF-EDT-004](07-edt.md#cf-edt-004)

**Acceptance criteria**

1. **Successful workflow:** Map selected physical elements to analytical nodes and members with units, releases, offsets and engineer-confirmed assumptions.
2. **Failure and boundary:** Disconnected nodes, unsupported material models and missing restraints block the relevant analysis.
3. **Evidence and verification:** Keep the mapping, exclusions and analyst approval separate from architectural geometry.

## CF-STR-002

### Validated gravity analysis

As a structural engineer, I want a bounded linear analysis service so that supported cases can be independently checked.

**Release:** R4 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-STR-001](13-str.md#cf-str-001), [CF-EXT-002](20-ext.md#cf-ext-002)

**Acceptance criteria**

1. **Successful workflow:** Supported frames report displacements, reactions and member actions with solver version, tolerances and equilibrium residual.
2. **Failure and boundary:** Singular systems, failed convergence and out-of-scope nonlinear behavior return diagnostic failure without plausible-looking result values.
3. **Evidence and verification:** Compare benchmark beams and frames with independent reference solutions and retain error tolerances in the release gate.

## CF-STR-003

### Loads and combinations

As a structural engineer, I want governed load cases so that each combination has a traceable origin and physical meaning.

**Release:** R4 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-STR-001](13-str.md#cf-str-001), [CF-REG-003](12-reg.md#cf-reg-003)

**Acceptance criteria**

1. **Successful workflow:** Enter loads with units and tributary assumptions and select only reviewed combination definitions from an applicable source set.
2. **Failure and boundary:** Conflicting sign conventions, missing cases and unverified seismic or wind assumptions cannot be silently defaulted.
3. **Evidence and verification:** A calculation receipt includes load derivation, combinations, source editions and engineer changes.

## CF-STR-004

### Preliminary grid alternatives

As an architect, I want structural grid suggestions so that early spans and vertical alignment can be coordinated.

**Release:** R4 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-STR-001](13-str.md#cf-str-001), [CF-AIX-003](19-aix.md#cf-aix-003)

**Acceptance criteria**

1. **Successful workflow:** Candidate grids show span ranges, obstructions and alignment with architectural intent using engineer-configured limits.
2. **Failure and boundary:** Suggestions cannot claim adequate member capacity or automatically replace approved structural elements.
3. **Evidence and verification:** Record accepted and rejected alternatives and flag their dependent quantity and room changes.

## CF-STR-005

### Reviewed member checks

As a structural engineer, I want bounded member checks so that a result states exactly which limit states were evaluated.

**Release:** R4 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-STR-002](13-str.md#cf-str-002), [CF-STR-003](13-str.md#cf-str-003), [CF-REG-003](12-reg.md#cf-reg-003)

**Acceptance criteria**

1. **Successful workflow:** A supported material and design-method pack produces utilization and governing case with clause and calculation references.
2. **Failure and boundary:** Unsupported detailing, instability modes and missing load cases remain explicit exclusions and prevent a blanket safety claim.
3. **Evidence and verification:** Independent hand calculations and regression suites pass before the pack can be enabled for professional review.

## CF-STR-006

### Foundation and ground interface

As a structural engineer, I want geotechnical evidence linked to foundation assumptions so that substructure work respects site uncertainty.

**Release:** R4 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-STR-002](13-str.md#cf-str-002), [CF-SITE-006](03-site.md#cf-site-006), [CF-DOC-006](16-doc.md#cf-doc-006)

**Acceptance criteria**

1. **Successful workflow:** Associate boreholes, report zones and reviewed design parameters with a conceptual foundation scheme and load receipt.
2. **Failure and boundary:** Missing ground evidence cannot yield an approved bearing value; settlement or groundwater checks outside scope stay unresolved.
3. **Evidence and verification:** The package names the geotechnical source, responsible reviewer and outstanding investigation requirements.
