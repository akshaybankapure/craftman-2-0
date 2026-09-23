# FIN — Development economics and investment scenarios

Connect transparent development assumptions to a named physical scheme without turning estimates into investment guarantees.

**Current baseline:** Not implemented: quantities and three construction rates do not constitute development economics.

**Reference basis:** T01–T02 plus original scenario-accounting requirements. See the [evidence ledger](../REFERENCE_RESEARCH.md).

**Status:** All six stories are proposed target capabilities. Partial baseline support does not mean acceptance is complete. Shared acceptance rules apply from the [story index](README.md).

[Product note](../PRODUCT_NOTE.md) · [Capability map](../CAPABILITY_MAP.md) · [Release gates](../ROADMAP_AND_RELEASE_GATES.md)

## CF-FIN-001

### Scenario economic assumptions

As a developer, I want a versioned economic assumption sheet so that a scheme has an explainable commercial basis.

**Release:** R2 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-QTO-002](10-qto.md#cf-qto-002), [CF-PORT-003](02-port.md#cf-port-003)

**Acceptance criteria**

1. **Successful workflow:** Land, hard costs, soft costs, fees, contingency, revenues and timing use explicit units, currency, source and scenario revision.
2. **Failure and boundary:** Unpriced scope, inconsistent currencies and overlapping contingency bases block a complete-total label.
3. **Evidence and verification:** Every result links to its quantity baseline and assumption version with user-entered values marked as assumptions.

## CF-FIN-002

### Development cash flow

As an analyst, I want period-based inflows and outflows so that timing is visible alongside totals.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-FIN-001](11-fin.md#cf-fin-001)

**Acceptance criteria**

1. **Successful workflow:** A configured monthly schedule reconciles to project totals and separates unlevered operating cash flows from an optional financing schedule.
2. **Failure and boundary:** Missing dates and unsupported tax or financing conventions produce unresolved lines instead of zero values.
3. **Evidence and verification:** Export dated cash flows, sign conventions and calculation version; reconcile against an independently prepared fixture.

## CF-FIN-003

### Sensitivity and break-even

As a developer, I want controlled sensitivity scenarios so that the decision exposes its important assumptions.

**Release:** R2 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-FIN-001](11-fin.md#cf-fin-001)

**Acceptance criteria**

1. **Successful workflow:** Vary selected inputs over explicit ranges and show resulting cost, revenue and surplus with all other inputs held constant.
2. **Failure and boundary:** Coupled variables require a declared relationship; a sensitivity range is not a probability or forecast.
3. **Evidence and verification:** Store the scenario grid and baseline so the same run can be reproduced and compared after a design change.

## CF-FIN-004

### Return and residual calculations

As an analyst, I want transparent return calculations so that I can inspect their mathematical meaning.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-FIN-002](11-fin.md#cf-fin-002)

**Acceptance criteria**

1. **Successful workflow:** NPV uses dated cash flows and a declared discount convention; residual land value names every included cost and target return assumption.
2. **Failure and boundary:** IRR reports undefined or ambiguous results when there is no valid root or multiple candidate roots; unsupported tax rules are never inferred.
3. **Evidence and verification:** Provide formula documentation, root-search limits, tolerances and independent benchmark cases including irregular dates.

## CF-FIN-005

### Physical and financial comparison

As an acquisition lead, I want geometry and economics compared on the same scenarios so that a profitable result cannot point to an outdated plan.

**Release:** R2 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-FIN-001](11-fin.md#cf-fin-001), [CF-LAY-003](06-lay.md#cf-lay-003)

**Acceptance criteria**

1. **Successful workflow:** The comparison pins model, program, area definition, quantity, rates and economic versions for each alternative.
2. **Failure and boundary:** A changed footprint or unit mix marks dependent economics stale and prevents a current-results badge.
3. **Evidence and verification:** The review package includes missing inputs, changes since baseline and the responsible reviewer.

## CF-FIN-006

### Workbook reconciliation

As an analyst, I want an inspectable workbook exchange so that a consultant can reconcile the model with established practice.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-FIN-002](11-fin.md#cf-fin-002), [CF-DOC-006](16-doc.md#cf-doc-006)

**Acceptance criteria**

1. **Successful workflow:** Export assumptions, dated cash flows and calculation outputs with stable row identifiers and import reviewed assumption deltas.
2. **Failure and boundary:** Unknown formulas, circular references and unrecognized currencies remain rejected or unresolved rather than being executed.
3. **Evidence and verification:** A reconciliation report records accepted mappings, discrepancies and prior values without mutating the approved baseline.
