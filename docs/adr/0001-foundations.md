# ADR 0001 — Foundations for the architectural slice

Accepted for the bounded demo; revisit after measured scale limits.

**Canonical model:** strict TypeScript plus Zod runtime schemas and metre coordinates. Alternatives: IFC as authority (too exchange-oriented), mesh authority (loses semantics), untyped JSON (unsafe edits). Semantic entities retain stable IDs, revision, provenance and validation state. JSON schema version is explicit.

**Geometry:** robust-predicates orientation for polygon validation plus an axis-aligned kernel for this bounded layout family. Arbitrary polygon offsets and booleans are not claimed. GEOS/Shapely and Manifold/OCCT are future backend candidates; custom unrestricted polygon booleans are rejected. No Rust/WASM dependency without a benchmark showing a gain.

**Rendering:** SVG for modest plan scenes and Three.js WebGL2 for synchronized solids. WebGPU remains deferred for compatibility. Metadata-only changes need not rebuild geometry; benchmark scene rebuild before introducing instancing.

**Optimization:** seeded NSGA-II in a dedicated browser worker over a feasible rectangular partition family. CP-SAT is preferred when arbitrary discrete adjacency becomes necessary; it adds deployment cost without improving feasibility for this constructive family. pymoo is the scientific-worker baseline for future cross-validation. Current empirical benchmark lives in PERFORMANCE.md; claims apply only to measured fixtures.

Primary sources inspected 2026-09-23: https://threejs.org/docs/pages/WebGLRenderer.html ; https://developers.google.com/optimization/cp ; https://pymoo.org/algorithms/moo/nsga2.html ; https://github.com/mourner/robust-predicates .
