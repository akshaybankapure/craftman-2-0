# QTO — Quantities, cost and estimate provenance

Make measured scope and priced assumptions inspectable at element and project level.

**Current baseline:** Partial: net masonry, clear floor and glazing quantities, three sourced unit rates, CSV and incremental wall cache. No comprehensive BOQ or estimate system.

**Reference basis:** T01–T02 and AR01; formulas, uncertainty and provenance are original requirements. See the [evidence ledger](../REFERENCE_RESEARCH.md).

**Status:** All six stories are proposed target capabilities. Partial baseline support does not mean acceptance is complete. Shared acceptance rules apply from the [story index](README.md).

[Product note](../PRODUCT_NOTE.md) · [Capability map](../CAPABILITY_MAP.md) · [Release gates](../ROADMAP_AND_RELEASE_GATES.md)

## CF-QTO-001

### Measurement rules and classification

As a quantity surveyor, I want named measurement rules so that quantities reconcile across elements, spaces and work packages.

**Release:** R1 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-EDT-001](07-edt.md#cf-edt-001), [CF-PORT-003](02-port.md#cf-port-003)

**Acceptance criteria**

1. **Successful workflow:** Each line declares classification, quantity, unit, source entities, formula and exclusions; totals can be traced to the geometry.
2. **Failure and boundary:** Duplicated shared walls, missing classifications and incompatible units are flagged instead of hidden inside a total.
3. **Evidence and verification:** Pin measurement-rule version and retain reconciliation fixtures for openings, intersections and mixed assemblies.

## CF-QTO-002

### Sourced rate libraries

As an estimator, I want dated rate libraries so that a cost result can be explained and updated deliberately.

**Release:** R2 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-QTO-001](10-qto.md#cf-qto-001)

**Acceptance criteria**

1. **Successful workflow:** Rates include unit, currency, source, date, region, validity, inclusions and editable wastage assumptions.
2. **Failure and boundary:** Missing or incompatible rates leave scope unpriced; expired rates are flagged and currency conversion requires an explicit dated source.
3. **Evidence and verification:** A rate update creates a new estimate version and reports which lines and scenarios changed.

## CF-QTO-003

### Incremental cost changes

As a project lead, I want the priced effect of an edit so that design choices can be evaluated while their context is fresh.

**Release:** R2 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-QTO-002](10-qto.md#cf-qto-002), [CF-EDT-004](07-edt.md#cf-edt-004)

**Acceptance criteria**

1. **Successful workflow:** A semantic diff updates affected quantity lines and shows old, new and unpriced scope separately.
2. **Failure and boundary:** A stale rate set or analysis basis prevents a definitive comparison; unaffected lines are not recomputed or silently repriced.
3. **Evidence and verification:** Trace each delta to its command, measured geometry and rate-library version.

## CF-QTO-004

### Estimate uncertainty

As a developer, I want ranges and sensitivity drivers so that early quantities do not create false budget precision.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-QTO-002](10-qto.md#cf-qto-002)

**Acceptance criteria**

1. **Successful workflow:** Users supply parameter ranges and distributions or discrete scenarios; the result names its method and dominant drivers.
2. **Failure and boundary:** A range is not called a confidence interval without a valid statistical basis; correlated costs and missing inputs are disclosed.
3. **Evidence and verification:** Save the seed or scenario set, parameter provenance and reproducibility receipt.

## CF-QTO-005

### Tender and package mapping

As an estimator, I want quantities grouped into procurement scope so that model takeoff can support bid preparation.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-QTO-001](10-qto.md#cf-qto-001), [CF-PORT-006](02-port.md#cf-port-006)

**Acceptance criteria**

1. **Successful workflow:** A package maps included elements and measurement lines, identifies shared scope and exports its frozen revision.
2. **Failure and boundary:** A quantity cannot be counted in two exclusive packages without an explicit allocation, and exclusions remain visible.
3. **Evidence and verification:** Package revisions retain source model and estimate lineage for later comparison.

## CF-QTO-006

### Estimate reconciliation and export

As a cost manager, I want to reconcile an external estimate so that consultants can verify Craftman's quantities and rates.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-QTO-002](10-qto.md#cf-qto-002), [CF-DOC-006](16-doc.md#cf-doc-006)

**Acceptance criteria**

1. **Successful workflow:** An imported workbook maps lines and units and shows unmatched or changed items before acceptance; export includes formulas and assumptions.
2. **Failure and boundary:** Formula injection, ambiguous units and unsupported workbook features cannot silently enter a trusted estimate.
3. **Evidence and verification:** Record mapping decisions, source file and accepted differences; do not overwrite the prior estimate.
