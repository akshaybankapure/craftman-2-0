# Craftman architecture

Status: first architectural vertical slice, single-storey rectangular residential layouts.

The authoritative domain object is a versioned semantic Project. Rooms, walls, openings, furniture, site, program, design assumptions, rates and provenance are typed data in metres, not renderer objects. Every edit passes runtime schema validation and deterministic geometry validation through a revision-checked command bus. Events record affected IDs, rationale and invalidated analyses. Undo restores semantic content while incrementing revision so old proposals never become valid again.

## Executable boundaries

- packages/core: domain schemas, units, robust predicates, constrained topology generator, seeded NSGA-II, command/event history, dependency graph, incremental quantities, habitability and structured suggestion policy.
- apps/web: React editor, SVG direct manipulation, Three.js semantic extrusion, optimization Web Worker, project persistence adapter and API client.
- apps/api: versioned HTTP API, password hashing, scoped sessions, tenant-owned projects and optimistic concurrency over PostgreSQL JSONB. SQL migration is explicit.

The local workspace works without credentials, and explicitly labels browser-local storage. Account mode uses PostgreSQL as authority. No external inference is needed for this demo: co-designer findings are explained deterministic rules. Provider-neutral inference contracts are reserved for ambiguity, with server-only credentials and schema-checked results; there is no simulated model response.

## Supported scope

Rectangular plots in SI/imperial entry, one dwelling on one storey, one to three bedrooms, variable room splits and footprint. Constraint validation includes minimum clear dimensions, containment within a user-specified setback, wall-attached doors/windows, connected room graph and furniture containment. A corridor topology guarantees connectivity. Search explores feasible candidates with non-dominated sorting, crowding selection, crossover and mutation; Pareto alternatives expose actual component objectives.

## Next bounded increments

Irregular-site packing with GEOS/CP-SAT; authenticated shared editing; a licensed compliance pack; benchmarked structural and plumbing workers; IfcOpenShell round-trip fixture suite. These are not claimed as implemented. Structure and MEP always require engineering review, and no heuristic confers approval.

## Data flow

UI → typed command → revision/geometry validation → semantic event → dependency invalidation → affected quantity cache entries → views and rule suggestions. Generated alternatives are applied through the same command path. Web Worker jobs are tied to their initiating program; stale results are discarded.

## Safety and deployment

No commercial rates or municipal limits are invented. Defaults are explicitly project assumptions. Account APIs enforce session ownership and compare-and-swap revisions. Deploy behind TLS; secrets belong in server environment; large artifacts later use scoped object storage. No remote publishing is part of this implementation.
