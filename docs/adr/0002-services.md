# ADR 0002 — Service and extension boundaries

**Collaboration:** revisioned commands/events now; evaluate Yjs for annotations and presence, not unchecked engineering mutations. Server compare-and-swap is required.
**Persistence:** PostgreSQL JSONB documents with owner IDs and revision checks. Browser storage is an explicitly separate local workspace. No Redis needed for this load.
**AI gateway:** provider-neutral structured intent/proposal interfaces; deterministic router first. No vendor API is required or selected for the architectural demo. Stale or unauthorized proposals are rejected.
**IFC:** canonical semantics remain independent. IfcOpenShell server worker selected as evaluation candidate, pending license/version and round-trip tests; export currently semantic JSON, not fake IFC.
**Compliance:** rules currently project constraints only. Licensed jurisdiction/edition/adoption metadata and human verification are prerequisites for statutory claims. Start retrieval with PostgreSQL text search; benchmark BM25+dense+RRF before dedicated infrastructure.
**Workers:** browser Web Worker for bounded NSGA-II. Containerized Python workers behind typed jobs for future high-fidelity simulations. No empty service modules.
**Units:** all domain lengths in metres, areas m², volumes m³; explicit conversion at input/output. Tolerance 1e-7 m for comparisons, 0.05 m editing snap. Local-origin coordinates bounded to 1 km.
