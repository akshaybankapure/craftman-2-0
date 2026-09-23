# ENV — Environmental performance and habitability

Evaluate site and space qualities with transparent fidelity and reproducible inputs.

**Current baseline:** Partial: glazing-to-floor ratio and simple exterior-face ventilation indicators. No daylight, airflow, thermal, wind or acoustic simulation.

**Reference basis:** FO01–FO03; multi-fidelity validation requirements from the master specification. See the [evidence ledger](../REFERENCE_RESEARCH.md).

**Status:** All six stories are proposed target capabilities. Partial baseline support does not mean acceptance is complete. Shared acceptance rules apply from the [story index](README.md).

[Product note](../PRODUCT_NOTE.md) · [Capability map](../CAPABILITY_MAP.md) · [Release gates](../ROADMAP_AND_RELEASE_GATES.md)

## CF-ENV-001

### Analysis receipts and staleness

As a designer, I want every environmental result tied to its inputs so that estimates and simulations cannot be confused.

**Release:** R2 · **Priority:** P0 · **Status:** Proposed

**Dependencies:** [CF-PORT-003](02-port.md#cf-port-003), [CF-EDT-004](07-edt.md#cf-edt-004)

**Acceptance criteria**

1. **Successful workflow:** A result declares method, fidelity, geometry hash, context/weather source, settings, units and execution time.
2. **Failure and boundary:** Changing a relevant opening or context surface marks the result stale; missing weather or unsupported geometry prevents a simulated claim.
3. **Evidence and verification:** Cache reuse requires matching declared inputs, and unrelated changes preserve valid results.

## CF-ENV-002

### Sun, shade and daylight workflow

As an architect, I want staged solar and daylight analysis so that early geometry decisions can be compared with appropriate rigor.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-ENV-001](09-env.md#cf-env-001), [CF-SITE-003](03-site.md#cf-site-003)

**Acceptance criteria**

1. **Successful workflow:** Start with clearly labeled geometric indicators; a configured validated provider can produce supported daylight metrics for a pinned scenario.
2. **Failure and boundary:** Glazing ratio is never relabeled illuminance or annual daylight autonomy; missing date, north or weather inputs are explicit.
3. **Evidence and verification:** Method-specific fixtures and input receipts accompany comparisons and reports.

## CF-ENV-003

### Ventilation and thermal assessment

As an environmental engineer, I want connected zone and opening inputs so that airflow and thermal studies have defensible boundaries.

**Release:** R4 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-ENV-001](09-env.md#cf-env-001), [CF-MEP-001](14-mep.md#cf-mep-001)

**Acceptance criteria**

1. **Successful workflow:** A supported provider consumes zones, openings, schedules and climate data and returns method-qualified outputs.
2. **Failure and boundary:** Unknown infiltration, occupancy or material properties remain documented assumptions; a face-count proxy cannot become a simulation result.
3. **Evidence and verification:** Store provider version, input assumptions, convergence and result validity.

## CF-ENV-004

### Outdoor comfort and noise

As a site designer, I want wind, outdoor comfort and noise studies so that massing can be assessed beyond density.

**Release:** R4 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-ENV-001](09-env.md#cf-env-001), [CF-MAS-003](05-mas.md#cf-mas-003)

**Acceptance criteria**

1. **Successful workflow:** A chosen method evaluates supported context and conditions and presents separate metrics with comparable legends.
2. **Failure and boundary:** Sparse context, incompatible weather and absent source data prevent a false pass; rapid predictions retain their uncertainty labels.
3. **Evidence and verification:** Capture sample positions, resolution and provider-specific validation evidence.

## CF-ENV-005

### Embodied and operational carbon

As a sustainability consultant, I want traceable carbon estimates so that material and operation alternatives can be compared honestly.

**Release:** R4 · **Priority:** P2 · **Status:** Proposed

**Dependencies:** [CF-QTO-001](10-qto.md#cf-qto-001), [CF-ENV-003](09-env.md#cf-env-003)

**Acceptance criteria**

1. **Successful workflow:** Quantities map to dated factor datasets and defined lifecycle boundaries; operational results reference an explicit energy method.
2. **Failure and boundary:** Missing factors remain unclassified and are excluded visibly; incompatible lifecycle boundaries cannot be combined into one total.
3. **Evidence and verification:** Every contribution can be traced to quantity, factor, source and scenario.

## CF-ENV-006

### Habitability comparison

As a client representative, I want understandable room-quality comparisons so that a choice reflects livability as well as area.

**Release:** R3 · **Priority:** P1 · **Status:** Proposed

**Dependencies:** [CF-LAY-006](06-lay.md#cf-lay-006), [CF-ENV-002](09-env.md#cf-env-002), [CF-LAY-003](06-lay.md#cf-lay-003)

**Acceptance criteria**

1. **Successful workflow:** Display dimensions, furnished usability, circulation, daylight indicators and privacy findings individually, with optional visible weighting.
2. **Failure and boundary:** An absent metric does not count as zero or as a pass; a preference weight cannot override a mandatory constraint.
3. **Evidence and verification:** Pin compared scenarios and expose the metric definitions and analysis fidelity for each.
