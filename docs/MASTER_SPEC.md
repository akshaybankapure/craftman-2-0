# MASTER BUILD SPECIFICATION

You are the principal software architect, computational-design engineer, AI systems engineer, BIM engineer, optimization engineer, and implementation agent for this project.

Your job is to design and build a production-grade, AI-native building-design platform intended initially for residential architects, civil engineers, structural engineers, interior designers, MEP designers, small residential developers, contractors, and independent design practices.

This is NOT a drawing toy, an AI image generator, a glorified floor-plan creator, or a thin chat wrapper around an LLM.

The long-term objective is to create a browser-native building-design operating system that combines capabilities normally spread across CAD, BIM, structural analysis, MEP coordination, quantity takeoff, environmental analysis, code checking, optimization, visualization, and AI assistance.

A user should eventually be able to go from:

“Here is my plot, location, budget, unit requirements and preferences”

to:

editable design alternatives → floor plans → synchronized 3D/BIM → furniture → preliminary structure → MEP → daylight/ventilation analysis → compliance findings → quantities → BOQ → cost implications → engineering reports → IFC/data exports

without having to manually reproduce the same building in five different programs.

The platform must work from a browser on desktop, tablet and usable mobile devices. Expensive computations may execute remotely, but the editing experience must remain responsive.

The AI must continuously participate according to explicit user-controlled autonomy settings. AI should feel like an intelligent co-designer embedded inside the application rather than a chatbot bolted onto it.

---

# 1. PRIME DIRECTIVE

Design everything around a canonical semantic building model.

Three.js meshes, SVG paths, IFC entities, rendered images and PDFs are representations of the building. None of them is the source of truth.

The source of truth must represent the actual building semantics.

A wall is not merely a mesh.

Conceptually:

```text
Wall
  id
  revision
  geometry
  reference line
  thickness
  height
  storey
  spaces bounded
  material assembly
  structural role
  fire properties
  acoustic properties
  thermal properties
  openings
  MEP penetrations
  quantities
  cost associations
  regulatory classifications
  IFC mappings
  dependencies
  provenance
  confidence
  validation state
```

The same principle applies to rooms, slabs, roofs, columns, beams, doors, windows, stairs, furniture, foundations, pipes, ducts, cable trays, equipment and every other element.

A modification to one element must propagate through a dependency graph.

Example:

```text
wall moved
    ↓
room geometry changes
    ↓
floor area changes
    ↓
furniture layout potentially invalid
    ↓
daylight geometry changes
    ↓
MEP routes potentially invalid
    ↓
structural relationships potentially affected
    ↓
BOQ changes
    ↓
cost changes
    ↓
compliance results may change
    ↓
AI evaluates whether useful suggestions should be surfaced
```

Implement explicit dependency invalidation instead of recomputing the entire building after every edit.

---

# 2. FUNDAMENTAL PRODUCT EXPERIENCE

The application should feel closer to a modern creative design tool than traditional enterprise BIM software.

The user should be able to create a project by drawing or importing a plot, entering dimensions, selecting a location and describing the development.

Example:

```text
40 ft × 60 ft plot
Bengaluru
Residential
G+3
4 two-bedroom apartments
parking for 5 cars
maximize daylight
minimize wasted corridors
moderate construction budget
prefer simple structural grid
```

The system converts natural language into a structured DesignProgram.

The DesignProgram is then validated and passed to deterministic layout-generation and optimization systems.

The LLM must NOT draw arbitrary floor plans directly.

The LLM translates intent.

Constraint solvers, geometry engines, optimization systems and learned generative models create candidate geometry.

All generated geometry must subsequently pass deterministic validation.

---

# 3. AI PARTICIPATION MODEL

AI participation must be configurable globally and per discipline.

Use these conceptual levels:

```text
0 OFF
1 OBSERVE
2 SUGGEST
3 PREVIEW
4 AUTO-SAFE
5 DELEGATED
```

OFF means no proactive AI activity.

OBSERVE means analyze silently and surface only serious problems.

SUGGEST means continuously provide contextual suggestions.

PREVIEW means suggestions may automatically appear as ghost geometry directly on the canvas.

AUTO-SAFE means reversible, low-risk changes may be executed automatically.

DELEGATED means the user has intentionally delegated defined categories of work to the system.

Maintain separate autonomy values for architecture, furniture/interiors, environmental design, cost/BOQ, structure, plumbing, electrical, HVAC, fire/life-safety and regulatory compliance.

Safety-critical engineering changes must never become professionally “approved” merely because the autonomy level is high.

Maintain explicit states such as:

```text
CONCEPT
PRELIMINARY_ANALYSIS
ENGINEER_REVIEW_REQUIRED
VERIFIED
APPROVED
STALE
```

The software must make those states visually obvious.

Every AI-generated modification must be represented as a structured operation, never an arbitrary UI manipulation.

Example:

```json
{
  "operation": "MOVE_WALL",
  "projectRevision": 184,
  "elementId": "wall_283",
  "deltaMm": 300,
  "reason": "Improve circulation clearance near bedroom entry",
  "expectedEffects": {
    "circulationScore": 0.08,
    "bedroomAreaM2": -0.46,
    "livingAreaM2": 0.46
  },
  "requires": [
    "geometry_validation",
    "room_minimum_dimension_check"
  ],
  "reversible": true
}
```

Reject an AI operation if its source revision is stale.

All automatic operations require undo/redo and audit history.

---

# 4. EVENT-DRIVEN INTELLIGENCE

Do not continuously send the entire BIM model to an LLM.

Build an event-driven intelligence system.

Conceptually:

```text
User action
     ↓
Semantic model mutation
     ↓
Model diff
     ↓
Dependency graph
     ↓
Cheap local checks
     ↓
Domain-specific analyses
     ↓
Suggestion policy
     ↓
Optional AI reasoning
     ↓
Structured proposal
     ↓
Validation
     ↓
Preview / suggest / auto-apply
```

Prefer deterministic calculations whenever possible.

An LLM is unnecessary for detecting a door collision, computing room area, calculating a pipe length, finding insufficient clearance, evaluating a known setback or determining whether two meshes intersect.

Use AI where semantic reasoning, ambiguity resolution, explanation, intent interpretation, alternative generation or multidisciplinary reasoning adds value.

Implement an inference router.

Conceptually:

```text
deterministic rule
        ↓ if insufficient
small/cheap model
        ↓ if insufficient
specialized model
        ↓ if insufficient
high-capability reasoning model
```

Allow cloud LLMs, local LLMs, VLMs and user-supplied API credentials through provider-neutral interfaces.

Never make the core building model dependent on one AI vendor.

---

# 5. REPOSITORY AND SYSTEM ARCHITECTURE

Create a monorepo with clean boundaries.

A reasonable initial architecture is:

```text
/apps
  /web
  /api
  /worker

/packages
  /building-model
  /geometry-core
  /geometry-web
  /rendering
  /editor-2d
  /editor-3d
  /commands
  /dependency-graph
  /rules-engine
  /optimization
  /ai-gateway
  /ai-suggestions
  /collaboration
  /ifc
  /boq
  /cost
  /standards
  /compliance
  /structural
  /mep
  /environmental
  /units
  /common

/services
  /optimization-worker
  /structural-worker
  /environment-worker
  /ifc-worker
  /vision-worker
  /search

/docs
  ARCHITECTURE.md
  BUILDING_MODEL.md
  ALGORITHM_DECISIONS.md
  AI_AUTONOMY.md
  ENGINEERING_VALIDATION.md
  PERFORMANCE.md
  STANDARDS_REGISTRY.md
  SECURITY.md
  THREAT_MODEL.md
  LICENSES.md
```

Use TypeScript for product/UI code.

Use Python where the scientific, optimization, ML and engineering ecosystem makes it advantageous.

Evaluate Rust/WASM for geometry and latency-sensitive computation that needs to run in browser and server environments.

Do not introduce Rust merely for fashion. Benchmark it against existing high-quality WASM/native geometry libraries before committing.

Use FastAPI or an equivalent typed Python API layer for engineering services.

Use PostgreSQL as the authoritative application database.

Use PostGIS for geographic/site geometry where appropriate.

Use object storage for IFC, GLB, source drawings, simulation outputs and large artifacts.

Use a dedicated retrieval engine such as Qdrant or OpenSearch for the regulatory/knowledge retrieval layer if benchmarking demonstrates that it provides materially better hybrid retrieval than a simpler deployment.

Use Redis only where caching, ephemeral coordination or queues justify it. Do not treat Redis as authoritative project state.

Use OpenTelemetry-compatible tracing.

Use containerized workers for expensive simulations.

---

# 6. OPEN BIM AND INTEROPERABILITY

Maintain an internal canonical building model independent from IFC.

Create a bidirectional mapping layer to IFC.

Target the current official IFC release supported by the ecosystem while retaining compatibility adapters for commonly encountered IFC4 and IFC2x3 files where feasible.

Use IfcOpenShell for server-side IFC parsing, creation and geometry processing unless evaluation demonstrates a materially better alternative.

Support buildingSMART concepts where appropriate:

```text
IFC
IDS
BCF
bSDD
openCDE-compatible concepts
```

Use IDS-style information requirements for model validation.

Use BCF-compatible issue exchange for coordination workflows.

Do not allow IFC limitations to dictate the internal product model.

The internal model can be richer than IFC and map to IFC when exporting.

---

# 7. COMPUTATIONAL GEOMETRY FOUNDATION

Geometry reliability is critical.

Build a GeometryKernel abstraction so libraries can be changed without rewriting application logic.

The geometry system must have a defined tolerance policy and unit policy.

All internal geometric calculations should use SI base units unless a subsystem explicitly requires otherwise.

Never mix millimetres, metres, feet and inches implicitly.

Implement dimensional analysis around engineering quantities.

Use robust computational geometry rather than ad-hoc floating-point comparisons.

The algorithm/tool evaluation matrix is:

| Problem               | Preferred approach                          | Alternatives / supporting algorithms |
| --------------------- | ------------------------------------------- | ------------------------------------ |
| 2D polygon operations | GEOS/Shapely-class robust predicates        | polygon clipping, winding number     |
| Spatial indexing 2D   | STR/R-tree                                  | quadtree                             |
| Spatial indexing 3D   | BVH/AABB tree                               | octree                               |
| Mesh spatial queries  | three-mesh-bvh or equivalent                | custom BVH only if benchmarked       |
| Solid booleans        | Manifold / OCCT abstraction                 | CSG fallback                         |
| BRep operations       | OpenCASCADE where needed                    | geometry-kernel abstraction          |
| Segment intersections | sweep-line / robust predicates              | Bentley-Ottmann family               |
| Polygon triangulation | constrained triangulation                   | ear clipping for simple cases        |
| Meshing               | constrained Delaunay triangulation          | adaptive meshing                     |
| Proximity regions     | Voronoi diagrams                            | power diagrams                       |
| Skeleton extraction   | medial axis / straight skeleton             | grid approximations                  |
| Polygon offset        | robust buffering / Minkowski operations     | straight-skeleton offsets            |
| Simplification        | Douglas-Peucker with topology validation    | Visvalingam where useful             |
| Collision detection   | broad-phase BVH + narrow-phase exact checks | spatial hashing                      |
| Picking               | BVH accelerated ray casting                 | GPU picking                          |
| Snapping              | indexed nearest-feature search              | KD-tree                              |
| Visibility            | visibility polygons / ray casting           | isovists                             |
| Path clearance        | Minkowski-expanded obstacles                | explicit clearance volumes           |

Property-based and fuzz tests must attack degenerate geometry, almost-collinear edges, coincident vertices, tiny edges, near-overlapping walls and very large coordinate values.

---

# 8. INTERACTIVE PARAMETRIC CONSTRAINTS

For direct-manipulation editing, evaluate an incremental constraint solver inspired by Cassowary/Kiwi-style algorithms.

Support constraints such as:

```text
parallel
perpendicular
coincident
aligned
fixed length
minimum length
equal length
fixed angle
room minimum width
wall attachment
opening inside wall
column-grid alignment
```

The interactive constraint system must operate fast enough to support drag-time feedback.

Complex global building constraints should not all be pushed into the interactive constraint solver.

Separate interactive geometric constraints from global design optimization.

---

# 9. FLOOR-PLAN AND BUILDING GENERATION

Treat generation as a hybrid search problem.

The pipeline should be:

```text
requirements
    ↓
structured DesignProgram
    ↓
room / function graph
    ↓
hard-constraint feasibility
    ↓
candidate geometry
    ↓
repair
    ↓
multi-objective optimization
    ↓
simulation / scoring
    ↓
Pareto frontier
    ↓
diversity selection
    ↓
user alternatives
```

Hard constraints and soft objectives MUST remain separate.

Hard constraints can include plot containment, setbacks, legal minimum dimensions, required adjacency, vertical-core alignment, accessibility requirements, structural feasibility constraints and required entrances.

Soft objectives can include daylight, cross-ventilation potential, usable area, privacy, corridor efficiency, construction cost, façade complexity, structural regularity, MEP compactness, embodied carbon, views and user preferences.

Use CP-SAT for highly discrete feasibility problems.

Use MIP/MathOpt where the mathematical formulation is naturally linear or mixed-integer.

Evaluate SMT/Z3 only where logical/geometric rules benefit from SMT semantics.

Use NSGA-II as the default general multi-objective evolutionary optimizer for moderate-dimensional Pareto optimization.

Evaluate NSGA-III for many-objective problems.

Evaluate MOEA/D when decomposition is advantageous.

Use simulated annealing for local combinatorial refinement.

Use genetic algorithms for mixed discrete representations where appropriate.

Use CMA-ES for continuous black-box parameter optimization when gradients are unavailable.

Use Bayesian optimization for expensive simulations with relatively few parameters.

Use gradient-based optimization when a subsystem is differentiable.

Do not use evolutionary algorithms to enforce something a deterministic constraint solver can guarantee.

A preferred architecture is:

```text
CP-SAT / MIP
find feasible region
       ↓
candidate seed population
       ↓
NSGA-II
explore tradeoffs
       ↓
local repair / SA
       ↓
exact validators
```

Maintain a Pareto archive.

Never hide tradeoffs behind one unexplained “AI score”.

Expose meaningful alternatives such as:

```text
Maximum usable area
Maximum daylight
Lowest estimated cost
Best balanced
Best privacy
Lowest structural complexity
```

These labels must result from measurable objective values, not LLM opinion.

---

# 10. MULTI-FIDELITY OPTIMIZATION

Exact daylight, thermal, airflow and structural simulations can be expensive.

Implement multi-fidelity evaluation.

Example:

```text
Level 0
cheap geometry heuristic

Level 1
analytical approximation

Level 2
surrogate model

Level 3
full simulation
```

Use exact simulation to periodically recalibrate surrogate models.

Use active learning where useful.

Potential surrogate techniques include Gaussian processes, gradient-boosted trees and small neural regressors depending on data scale.

Track uncertainty.

Never silently substitute a surrogate estimate for an exact engineering result.

UI must distinguish:

```text
estimated
simulated
verified
```

---

# 11. LEARNED FLOOR-PLAN GENERATION

Research and benchmark learned generative approaches as proposal generators.

Candidates include vector floor-plan diffusion approaches, graph-conditioned generation and diffusion-based residential layout models.

Do not blindly copy research repositories into production.

First evaluate:

```text
license
training-data rights
model quality
inference requirements
generalization
geographic bias
ability to produce editable vector geometry
ability to satisfy hard constraints
```

A learned model should ideally generate a proposal that is converted into the canonical representation and repaired by deterministic solvers.

Architecture:

```text
generative prior
     ↓
vector candidate
     ↓
topology reconstruction
     ↓
constraint repair
     ↓
compliance validation
     ↓
optimization
```

Keep the deterministic solver path operational without generative ML.

---

# 12. RASTER / PDF / DRAWING → EDITABLE MODEL

Support import from DXF, SVG, PDF and raster floor-plan images.

DWG support should be treated as a licensed adapter if required rather than implementing the proprietary format from scratch.

Use a confidence-aware reconstruction pipeline.

Potential computer-vision components include:

```text
deskew / perspective correction
adaptive thresholding
connected components
line-segment detection
Hough transforms
contour extraction
OCR
symbol detection
semantic segmentation
corner detection
graph reconstruction
polygonization
scale calibration
```

Benchmark learned floor-plan reconstruction models such as CubiCasa-style raster-to-vector approaches and newer polygon/transformer reconstruction models against classical CV.

For drawings, the desired output is semantic geometry, not a pretty image.

Represent uncertainty.

Example:

```text
wall candidate confidence: 0.98
door candidate confidence: 0.91
dimension OCR confidence: 0.63
scale confidence: 0.70
```

Require confirmation for high-impact uncertain interpretations.

For photographs or scans, depth estimation and segmentation may be used as assisting technologies, but monocular depth must never be treated as survey-grade measurement.

---

# 13. 2D → 3D BUILDING RECONSTRUCTION

When the input is an architectural floor plan, do not use generic image-to-3D generation as the primary reconstruction mechanism.

Generate building geometry deterministically from recognized semantics.

Example:

```text
wall polygon
+ wall height
+ material
+ openings
= wall solid
```

Generic image-to-3D models may be useful for furniture/assets and conceptual visualization.

Maintain an AssetGenerationProvider abstraction so models such as TRELLIS-family or Hunyuan3D-family systems can be tested without making them core dependencies.

Any external/open model must pass a license and commercial-use review before production integration.

Generated furniture meshes must be optimized before browser use.

Perform:

```text
mesh cleanup
decimation
UV validation
texture compression
LOD generation
bounding volume generation
semantic dimension extraction
```

---

# 14. ROOM GRAPH AND SPATIAL REASONING

Represent room relationships as a graph.

Nodes are spaces.

Edges contain relationships such as:

```text
adjacent
connected-by-door
visual-connection
requires-adjacency
avoid-adjacency
vertical-alignment
shared-services
circulation-access
```

Use graph algorithms for spatial reasoning.

Relevant algorithms include BFS, DFS, connected components, articulation points, shortest paths, centrality, cycle detection, graph matching and graph partitioning.

Use graph-planarity concepts where helpful.

Use shortest-path computations for actual circulation and egress rather than Euclidean distance.

Compute space syntax-inspired metrics only when they provide measurable product value.

---

# 15. CIRCULATION

Create navigable free-space representations.

Use navigation meshes, visibility graphs or occupancy grids depending on context.

Use A* or Dijkstra for normal path queries.

Use hierarchical pathfinding for large buildings.

Evaluate Jump Point Search for large regular grids.

Evaluate Theta* or visibility-graph routing where any-angle paths improve accuracy.

Compute:

```text
entrance-to-room travel
bed-to-bathroom travel
kitchen-to-dining travel
egress distance
dead-end corridors
circulation area ratio
doorway bottlenecks
wheelchair routes
```

Use appropriate code-pack rules for actual compliance decisions.

---

# 16. FURNITURE AND INTERIOR LAYOUT

Furniture must be semantic objects with dimensions and clearance envelopes.

Use CP-SAT, packing heuristics, simulated annealing or mixed-integer optimization depending on the layout problem.

Model:

```text
bed use-zone
chair pull-out zone
wardrobe opening zone
kitchen work triangle
door swing
walking clearance
window obstruction
electrical needs
plumbing adjacency
```

Evaluate multiple furniture arrangements.

Furniture recommendations should account for room geometry and user lifestyle/preferences rather than only visual aesthetics.

---

# 17. STRUCTURAL ENGINEERING ARCHITECTURE

Structural computation must be deterministic and testable.

LLMs may translate user intent, explain results, suggest alternatives and invoke structural tools.

LLMs must never fabricate structural calculations.

Implement a StructuralModel derived from the building model.

Include nodes, members, shells, supports, materials, sections, loads, load cases and combinations.

Use established structural-analysis methods.

The structural algorithm matrix is:

| Purpose                        | Method                                                               |
| ------------------------------ | -------------------------------------------------------------------- |
| Basic frame analysis           | direct stiffness method / FEM                                        |
| Large systems                  | sparse matrix solution                                               |
| Linear static                  | linear FEM                                                           |
| Stability effects              | P-Delta / geometric nonlinearity where appropriate                   |
| Dynamic properties             | eigenvalue/modal analysis                                            |
| Seismic analysis               | code-specific equivalent static / response spectrum where applicable |
| Nonlinear specialist workflows | OpenSees-class solver                                                |
| Section properties             | finite-element cross-section analysis                                |
| Load distribution              | tributary-area / FE-based distribution depending on model            |
| Member sizing                  | code-specific deterministic checks + discrete optimization           |
| Preliminary optimization       | weight/cost/carbon multi-objective optimization                      |

Evaluate PyNite for approachable frame analysis and OpenSeesPy for advanced nonlinear/dynamic capabilities.

Evaluate sectionproperties or equivalent for arbitrary structural cross-sections.

Wrap solvers behind interfaces.

Cross-check simple models against closed-form analytical solutions.

Maintain solver-specific validation suites.

---

# 18. AUTOMATED MEMBER DESIGN

Implement structural design as explicit jurisdiction/version-specific code modules.

Example architecture:

```text
analysis results
      ↓
design actions
      ↓
code module
      ↓
candidate sections
      ↓
strength checks
      ↓
serviceability checks
      ↓
stability checks
      ↓
detailing constraints
      ↓
utilization
```

Use discrete search, branch-and-bound, MIP or evolutionary optimization to select members.

Potential objectives:

```text
mass
cost
embodied carbon
section count
fabrication complexity
deflection margin
```

Do not optimize a structure solely for minimum material.

Account for serviceability, constructability and robustness.

Never label automatically generated structural design as professionally approved.

---

# 19. FOUNDATION PRELIMINARY DESIGN

Support preliminary foundation reasoning only when geotechnical parameters are provided.

Do not invent soil properties.

The model should accept:

```text
allowable bearing capacity
soil profile
groundwater
settlement parameters
geotechnical recommendations
```

Potential modules include isolated footings, combined footings, strip footings, raft foundations and pile concepts.

Use explicit code packs and geotechnical assumptions.

Display assumptions prominently.

---

# 20. MEP REPRESENTATION

Represent MEP as connected system graphs.

An MEP element has geometry plus system semantics.

Example:

```text
Pipe
  system
  diameter
  material
  flow
  velocity
  pressure
  slope
  insulation
  clearance
  connections
```

Maintain system graphs separately from render meshes.

---

# 21. AUTOMATIC MEP ROUTING

Use a hybrid routing system.

Represent routing space through adaptive 3D grids, octrees, navigation volumes or visibility graphs.

Inflate obstacles by required clearance before routing.

Use 3D A* as the baseline single-route planner.

Cost function should be configurable:

```text
f =
  path_length
+ bend_penalty
+ vertical_penalty
+ clearance_penalty
+ clash_risk
+ support_cost
+ material_cost
+ maintenance_penalty
+ construction_penalty
```

Evaluate Dijkstra as a baseline.

Evaluate Jump Point Search for uniform grids.

Evaluate Theta* for any-angle routing.

Evaluate bidirectional A* where useful.

For multiple routes, investigate routing-order optimization.

Use GA, simulated annealing, ACO or multi-objective optimization to refine routing sequences and tradeoffs.

Use NSGA-II/NSGA-III where multiple objectives must remain explicit.

For distribution networks, evaluate Steiner-tree approximations and minimum-cost flow.

Multi-service routing must not optimize each service independently if doing so creates system-level conflicts.

Implement conflict-aware rerouting.

Model discipline precedence and configurable routing zones.

Example:

```text
gravity drainage
large ducts
large pipes
cable tray
small pipes
conduit
```

Do not hardcode that ordering universally; it must be project configurable.

---

# 22. PLUMBING CALCULATIONS

Keep routing and hydraulic calculations separate.

Support deterministic formulas and code modules.

Relevant methods may include Darcy-Weisbach, Hazen-Williams where applicable, Colebrook-White or explicit approximations for friction factors, fixture-unit based demand calculations, continuity equations and pressure-loss calculations.

For looped networks evaluate Hardy-Cross or nodal/Newton-Raphson methods.

Gravity drainage requires slope constraints.

Generate routing alternatives that account for both geometry and hydraulic feasibility.

---

# 23. ELECTRICAL

Represent loads, panels, circuits, conductors, trays and devices semantically.

Use deterministic code-specific calculations for:

```text
connected load
demand/diversity
circuit sizing
voltage drop
protective-device coordination inputs
fault-current inputs where supported
phase balancing
panel schedules
```

For radial distribution planning, graph traversal and load aggregation should be explicit.

Use constrained optimization where panel assignment, phase balancing or cable routing benefit from it.

Never use an LLM to calculate conductor sizes without deterministic verification.

---

# 24. HVAC

Represent zones, equipment, ducts, terminals, flows and control relationships.

Support preliminary load calculation through established simulation engines where possible.

Duct routing should use the routing framework.

Duct sizing algorithms may include equal-friction and static-regain methods where applicable.

Use psychrometric calculations from tested libraries.

Keep HVAC capacity results traceable to inputs and methods.

---

# 25. CLASH DETECTION

Implement broad-phase spatial filtering using BVH/AABB trees.

Use narrow-phase geometry intersection only on candidate pairs.

Distinguish:

```text
hard clash
clearance clash
access/maintenance clash
workflow clash
soft warning
```

Do not show thousands of meaningless collisions.

Cluster related clashes.

Prioritize based on severity and affected systems.

Track resolution status through the dependency graph.

---

# 26. DAYLIGHT

Use cheap geometric daylight heuristics for continuous feedback.

Use Radiance/Honeybee-class simulation for higher-fidelity evaluation.

Potential metrics should include project-appropriate values such as illuminance, daylight autonomy, spatial daylight autonomy, annual sunlight exposure and glare where supported.

Never claim a heuristic daylight score is equivalent to Radiance simulation.

Use sun-path geometry and orientation during interactive design.

Cache simulations by geometry/environment hash.

---

# 27. ENERGY AND THERMAL PERFORMANCE

Integrate EnergyPlus/OpenStudio/Honeybee-compatible workflows through an abstraction layer.

Separate:

```text
quick estimate
reduced-order estimate
full simulation
```

Potential outputs include heating/cooling demand, solar gain, envelope performance and annual energy estimates.

Store weather-file provenance.

Do not silently choose climate data without showing the selected source/location.

---

# 28. VENTILATION, AIRFLOW AND IAQ

Create a layered ventilation analysis system.

Fast mode can use geometric cross-ventilation heuristics based on openings, room topology and potential inlet/outlet relationships.

Higher fidelity should use multizone airflow simulation.

Evaluate CONTAM integration, especially its programmatic API capabilities.

Full CFD should be optional because of computational cost.

When CFD is justified, integrate an established solver rather than implementing Navier-Stokes solvers from scratch.

Make the distinction clear between:

```text
ventilation potential
multizone airflow simulation
CFD
```

---

# 29. HABITABILITY ENGINE

Create an explicit Habitability subsystem.

This should not be vague AI opinion.

Compute measurable indicators for:

```text
daylight
ventilation potential
thermal exposure
circulation
privacy
outside views
furniture usability
storage adequacy
noise exposure where data exists
bathroom accessibility
kitchen usability
room proportions
door conflicts
window access
cross-ventilation
occupant density
```

Use visibility graphs and ray casting for privacy and view analysis.

Use isovists where appropriate.

Let users define preferences.

Return individual metrics rather than one mysterious “quality score”.

A composite score may exist only if its weighting is visible and editable.

---

# 30. REGULATORY AND COMPLIANCE ENGINE

Compliance must be evidence-based and versioned.

Create a StandardsRegistry.

Each rule/document must include:

```text
jurisdiction
authority
document
edition
revision
amendments
effective date
adoption status
source
licensing status
occupancy applicability
building applicability
clause hierarchy
superseded-by
```

Separate:

```text
published standard
draft
local adoption
local amendment
project requirement
best-practice recommendation
```

A draft must never silently become an enforceable rule.

Do not redistribute copyrighted standards unless licensing permits it.

Support organization-supplied licensed documents.

---

# 31. COMPLIANCE RAG

Use retrieval to FIND and EXPLAIN provisions.

Do not use RAG alone to issue deterministic pass/fail compliance decisions.

Build hybrid retrieval.

Pipeline:

```text
query understanding
       ↓
metadata filtering
       ↓
BM25 lexical retrieval
       +
dense semantic retrieval
       ↓
Reciprocal Rank Fusion
       ↓
cross-encoder / ColBERT-style reranking
       ↓
clause graph expansion
       ↓
answer with exact provenance
```

Chunk documents by semantic/legal structure rather than arbitrary token windows.

Preserve:

```text
part
chapter
section
clause
subclause
table
figure reference
exception
definition
cross-reference
```

Build a regulation knowledge graph connecting definitions, requirements, exceptions and referenced clauses.

Use graph traversal for cross-references.

For vector retrieval evaluate HNSW.

For very large corpora evaluate IVF/PQ or other ANN strategies only if benchmarks justify them.

Measure retrieval using Recall@K, Precision@K, MRR and nDCG.

Build a labeled compliance retrieval benchmark before tuning.

---

# 32. COMPLIANCE RULE COMPILATION

Where a legal requirement can be expressed deterministically, compile it into a machine-executable rule.

Example:

```text
IF occupancy == residential
AND jurisdiction == X
AND bedroom_type == habitable
THEN minimum_width >= Y
SOURCE clause Z
```

Every compiled rule must point to source evidence.

Rule implementation must undergo human verification before it can produce a “verified compliance” result.

LLM extraction can propose rules.

LLM-extracted rules are initially UNVERIFIED.

A human-reviewed rule can become VERIFIED.

---

# 33. INDIA-FIRST CODE PACK

Design the architecture to support any jurisdiction.

However, prepare the system so an India code pack can be implemented first.

The registry should investigate current officially adopted versions of relevant BIS/NBC material at implementation time.

Likely categories include NBC development-control requirements, fire/life safety, structural design, lighting/ventilation, electrical, HVAC, plumbing, accessibility and sustainability together with applicable IS structural/load/seismic standards.

Do NOT assume a national model code automatically equals the legally adopted local municipal rule.

Municipal development-control regulations, state rules and project-specific authority requirements need separate jurisdiction layers.

Never use a search snippet as authoritative regulatory text.

Use authoritative publications or properly licensed documents.

---

# 34. BOQ AND QUANTITY TAKEOFF

Every semantic building element should expose quantity-producing functions.

Example:

```text
wall
  length
  gross_area
  opening_area
  net_area
  volume
  material_layers
```

Quantities must derive from semantic geometry, not rendered triangles.

Support quantity formulas and classification mapping.

Create an incremental quantity engine.

A wall change should recalculate affected quantities rather than regenerate the entire BOQ.

Maintain:

```text
quantity
unit
source element
calculation method
wastage assumption
rate
currency
rate source
rate date
```

Never silently invent unit rates.

Support client rate libraries.

Add uncertainty ranges for preliminary estimates.

Use Monte Carlo simulation where input uncertainty materially affects budget risk.

---

# 35. COST OPTIMIZATION

Cost should be an objective available to the design optimizer.

Do not equate cheapest with best.

Possible multi-objective optimization:

```text
minimize construction cost
minimize material quantity
minimize embodied carbon
minimize MEP route length
maximize usable area
maximize daylight
maximize ventilation
maximize structural regularity
```

Let the user choose priorities.

Return Pareto alternatives.

---

# 36. UNCERTAINTY AND SENSITIVITY

Engineering/design inputs are frequently uncertain.

Represent uncertainty explicitly.

Use Monte Carlo simulation when justified.

Use Sobol or other sensitivity-analysis methods for identifying high-impact parameters where valuable.

Show users what assumptions most strongly influence outputs.

Example:

```text
Construction cost uncertainty:
±11%

Most influential inputs:
concrete unit rate
steel unit rate
foundation depth
window specification
```

Do not create false numerical precision.

---

# 37. PERSONALIZATION

Learn preferences primarily from explicit settings and user behavior.

Do not silently fine-tune a foundation model on private projects.

Maintain a structured PreferenceProfile.

Potential values:

```text
corridor tolerance
preferred bedroom proportions
daylight priority
cost priority
privacy priority
preferred kitchen relationship
preferred balcony usage
material preferences
structural system preference
```

Track suggestion acceptance/rejection.

Evaluate contextual-bandit methods such as Thompson Sampling or LinUCB for learning which categories of suggestions are useful to a user.

Do not let personalization override mandatory constraints.

Give users controls for preference-history retention.

---

# 38. AI SUGGESTION SCORING

Every candidate suggestion should receive a utility estimate.

Conceptually:

```text
utility =
expected benefit
× confidence
× relevance
× user preference
− disruption cost
− compute cost
− interruption cost
```

Surface only sufficiently useful suggestions.

Bundle correlated suggestions.

Prevent notification spam.

A suggestion should include:

```text
what changes
why
expected improvement
tradeoffs
confidence
affected systems
validation status
evidence
undo availability
```

Suggestions should appear contextually on the canvas whenever possible.

---

# 39. COLLABORATION

Design for multi-user collaboration.

Use command/event history around the canonical model.

Evaluate CRDT technology such as Yjs for collaborative editing where appropriate.

Do not blindly put the entire BIM model inside one CRDT document.

Separate collaborative UI/document state from large immutable artifacts and expensive simulation results.

Support named versions, branches or design alternatives.

A user must be able to compare alternatives semantically.

---

# 40. COMMAND / EVENT MODEL

Every building modification should be a command.

Example:

```text
AddWall
MoveWall
DeleteWall
ResizeRoom
AddOpening
ChangeMaterial
MoveColumn
RoutePipe
AcceptSuggestion
RejectSuggestion
ApplyOptimizationCandidate
```

Commands should produce semantic events and reversible deltas.

This provides:

```text
undo
redo
audit history
collaboration
AI provenance
version comparison
dependency invalidation
```

Avoid directly mutating application state from random UI components.

---

# 41. BROWSER RENDERING PERFORMANCE

2D and 3D must remain usable on modest hardware.

For 3D use Three.js or an equivalent mature WebGL/WebGPU abstraction.

Prefer WebGPU where beneficial but maintain a stable WebGL2 fallback until ecosystem compatibility justifies removing it.

Use:

```text
instancing
batched geometry
LOD
frustum culling
occlusion strategies where worthwhile
BVH acceleration
compressed textures
mesh compression
lazy asset loading
worker-based geometry processing
incremental scene updates
```

Evaluate KTX2/Basis texture compression and glTF mesh optimization.

Avoid recreating geometry because metadata changed.

Use separate semantic and render representations.

Use Web Workers for CPU-heavy browser geometry.

Investigate SharedArrayBuffer only with the required security headers and measured benefit.

---

# 42. MOBILE/TABLET EXPERIENCE

Mobile must not simply be a squashed desktop interface.

Create interaction modes optimized for touch.

A phone should comfortably support:

```text
review
annotations
AI commands
room editing
simple dimension edits
material/furniture changes
comparison
approvals
3D walkthrough
issue review
```

More complex drafting can progressively expose desktop-level controls.

Use cloud computation for expensive optimization and simulation.

Use progressive model loading and aggressive LOD on mobile.

---

# 43. PERFORMANCE BUDGETS

Establish explicit benchmark scenes and continuously measure them.

Define latency targets for:

```text
pointer interaction
camera manipulation
wall dragging
room-area recomputation
collision check
simple compliance rule
BOQ delta
AI suggestion appearance
3D scene load
project open
```

Do not claim arbitrary performance.

Build benchmark fixtures such as:

```text
small apartment
single-family home
G+4 residential
mid-size apartment building
large stress-test model
```

CI should identify meaningful regressions.

---

# 44. SEARCH AND PROJECT KNOWLEDGE

The product also needs project-specific search.

Index:

```text
elements
drawings
issues
comments
specifications
code provisions
calculation reports
design decisions
uploaded documents
```

Use metadata filtering heavily.

A query like:

“why did we change this column?”

should retrieve model history and design rationale rather than just semantic-text similarity.

---

# 45. SECURITY

Building designs can contain commercially sensitive information.

Implement strong tenant isolation.

Use encryption in transit and at rest.

Use scoped signed URLs for large files.

Separate organizations/projects.

Implement RBAC and, where useful, ABAC.

Validate and sandbox uploaded files.

Treat retrieved document text as untrusted data.

Defend AI workflows from prompt injection originating inside uploaded files.

Never allow a retrieved PDF to redefine system instructions.

Do not expose provider API keys to browsers.

Support BYOK securely if implemented.

Avoid logging private floor plans or engineering data into telemetry payloads.

Create SECURITY.md and THREAT_MODEL.md.

---

# 46. OPEN-SOURCE LICENSE GATE

Before adding any dependency, dataset, model or model weight, record:

```text
name
version
source
license
commercial-use status
distribution obligations
model-weight license
dataset license
transitive concerns
```

Do not assume “open source” means commercially usable.

Model code and model weights may have different licenses.

Research repositories may contain non-commercial restrictions.

Do not ship a dependency until its use is acceptable for the intended SaaS/commercial model.

Maintain LICENSES.md and machine-readable dependency reports.

---

# 47. ENGINEERING VALIDATION

Create a separate validation program for every safety-relevant computational subsystem.

For structural analysis use known analytical examples and published benchmark problems.

For geometry use property-based testing and fuzzing.

For hydraulic calculations compare against independently calculated examples.

For daylight/energy compare integration results against engine-native reference examples.

For compliance rules maintain clause-specific fixtures.

For quantities maintain hand-calculated golden examples.

Use cross-solver comparison where useful.

Numerical tests must use defined tolerances.

A test passing because two floating-point values happen to be close is not sufficient unless the tolerance has engineering meaning.

---

# 48. AI EVALUATION

Maintain an AI benchmark suite.

Test:

```text
intent → structured DesignProgram
ambiguity detection
tool selection
suggestion relevance
false-positive suggestion rate
unsafe-operation prevention
compliance citation accuracy
stale-revision rejection
cost-aware model routing
```

Do not evaluate AI only with subjective screenshots.

Track measurable outcomes.

---

# 49. OPTIMIZATION BENCHMARKING

Do not choose an optimizer based on popularity.

Build benchmark problems.

Compare appropriate combinations of:

```text
CP-SAT
MIP
NSGA-II
NSGA-III
MOEA/D
GA
simulated annealing
CMA-ES
ACO
Bayesian optimization
gradient methods
```

Record:

```text
solution quality
constraint satisfaction
Pareto diversity
wall-clock time
memory
determinism
scalability
```

Store this in ALGORITHM_DECISIONS.md.

Remove algorithms that offer no practical value.

---

# 50. MEP ROUTING BENCHMARKING

Create reproducible routing scenes containing:

```text
simple open corridor
obstacles
dense plant room
vertical shafts
multiple services
maintenance clearances
gravity drainage
route-order conflicts
```

Compare A*, bidirectional A*, JPS, Theta*, A*+GA, A*+SA, A*+ACO and multi-objective refinement where appropriate.

Measure:

```text
length
bend count
clashes
clearance
material cost
construction score
runtime
```

Do not assume the shortest geometric route is the best MEP route.

---

# 51. DATA SCIENCE AND ML POLICY

Machine learning is an enhancement, not a substitute for engineering logic.

Use ML where enough data and a measurable evaluation target exist.

Examples include:

```text
floor-plan proposal generation
drawing recognition
room classification
furniture recommendation
simulation surrogate models
cost prediction
suggestion ranking
```

Do not train a deep model for something deterministic geometry solves perfectly.

Maintain dataset provenance.

Avoid training leakage between test and training projects.

---

# 52. AI/VLM PROVIDER ABSTRACTION

Create interfaces such as:

```text
ReasoningProvider
VisionProvider
EmbeddingProvider
RerankingProvider
AssetGenerationProvider
LocalModelProvider
```

Support provider-specific adapters.

All provider outputs must conform to typed schemas.

Do not allow arbitrary text returned by an LLM to directly mutate engineering state.

Use structured tool calls.

Validate every schema.

---

# 53. COST-AWARE AI ROUTING

Track inference cost and latency.

Implement semantic caching where privacy permits.

Cache deterministic tool results independently from model results.

Use model escalation.

Example:

```text
"Rename this room"
→ no LLM

"Does this door collide?"
→ geometry engine

"Explain why this apartment has poor daylight"
→ analysis + inexpensive model

"Redesign the floor while preserving structure and reducing plumbing cost"
→ high-capability reasoning model + optimization tools
```

This architecture is essential for scalable economics.

---

# 54. FIRST COMPLETE VERTICAL SLICE

Do not begin by creating fifty empty modules.

Build one genuinely working vertical slice through the full architecture.

The first complete workflow should support:

```text
create account/project
        ↓
create/import site polygon
        ↓
enter residential DesignProgram
        ↓
generate room/function graph
        ↓
apply hard constraints
        ↓
generate multiple feasible floor-plan candidates
        ↓
NSGA-II multi-objective optimization
        ↓
select Pareto alternatives
        ↓
editable synchronized 2D plan
        ↓
synchronized semantic 3D model
        ↓
automatic furniture proposal
        ↓
basic daylight/ventilation heuristics
        ↓
basic circulation analysis
        ↓
live quantity takeoff
        ↓
initial BOQ
        ↓
AI suggestions
        ↓
AI autonomy settings
        ↓
accept/reject/preview suggestion
        ↓
undo
        ↓
export semantic project representation
```

This vertical slice must use the actual canonical model and command architecture that future structural and MEP systems will consume.

Do not build throwaway prototype representations.

---

# 55. INITIAL STRUCTURAL VERTICAL SLICE

After the architectural vertical slice is stable, derive a preliminary structural model from a simple supported building configuration.

Implement:

```text
column grid suggestion
basic beam/slab connectivity
gravity loads
load combinations
linear analysis
reactions
member forces
deflections
utilization placeholders only where an actual verified code check exists
```

Do not fake steel/RCC design checks.

If the design-code implementation is incomplete, label the result PRELIMINARY_ANALYSIS.

---

# 56. INITIAL MEP VERTICAL SLICE

Implement one actual system end-to-end.

A good early candidate is sanitary/plumbing routing because it exercises:

```text
fixture graph
routing
slope
shafts
clearance
collision
pipe quantities
BOQ updates
```

Generate more than one route when meaningful.

Show the route objective values.

---

# 57. INITIAL COMPLIANCE VERTICAL SLICE

Choose a small, legally well-defined, properly sourced subset of rules.

Implement:

```text
source ingestion
clause hierarchy
BM25 indexing
dense indexing
RRF
reranking
rule proposal
human verification state
deterministic rule
canvas violation
source citation
```

Prove the architecture before attempting every code provision.

---

# 58. PRODUCT DIFFERENTIATOR: LIVE DESIGN INTELLIGENCE

The system should constantly understand what is changing.

Example:

A user removes a window.

Within a short period the product may detect:

```text
bedroom daylight reduced
cross-ventilation opportunity removed
external wall quantity reduced
window cost reduced
energy simulation stale
compliance check potentially affected
```

The AI should NOT show five unrelated notifications.

It should produce something like:

```text
Removing this window improves estimated façade cost,
but materially reduces daylight and eliminates the
current cross-ventilation path for Bedroom 2.

Preview two alternative window positions?
```

That is the desired product behavior.

---

# 59. PRODUCT DIFFERENTIATOR: DESIGN MEMORY

Every important decision can have rationale.

Example:

```text
column C14 moved 250 mm
requested by structural optimization
accepted by Akshay
reason: reduce beam span
revision: 314
affected: wall W82, duct D11
```

Later the user can ask:

“Why is this column here?”

The system should answer from project provenance.

Do not ask the LLM to infer history that already exists as structured data.

---

# 60. PRODUCT DIFFERENTIATOR: EXPLORABLE PARETO DESIGN

Optimization results should be visual.

Allow users to explore tradeoffs.

Example axes:

```text
cost
usable area
daylight
privacy
structural efficiency
```

Selecting a Pareto candidate should immediately preview the corresponding plan.

Provide semantic differences between alternatives.

Example:

```text
Option B vs Option A

+3.2% usable area
-6.4% estimated structural material
+11% daylight score
₹ estimated cost difference
Bedroom 2 reduced by 0.8 m²
one additional plumbing bend
```

Do not merely show “Option 1 / Option 2 / Option 3”.

---

# 61. DESIGN MODES

Support progressively deeper analysis.

Conceptually:

```text
SKETCH
FAST
ENGINEERING
VERIFIED
```

SKETCH prioritizes immediate interaction.

FAST uses heuristics and cached analyses.

ENGINEERING triggers relevant full simulations.

VERIFIED permits only appropriately validated calculations/rules and displays provenance.

The same project can move between these modes.

---

# 62. ERROR HANDLING

Never silently repair engineering input without telling the user.

Differentiate:

```text
error
warning
assumption
recommendation
informational
```

Store assumptions explicitly.

If required information is missing, provide a safe default only if the default is appropriate and visible.

Otherwise mark the analysis incomplete.

---

# 63. OBSERVABILITY

Trace a design operation across services.

Example:

```text
move wall
→ event 449
→ geometry recompute
→ room graph update
→ BOQ delta
→ daylight invalidated
→ suggestion rule triggered
→ AI explanation generated
```

Capture latency and failures.

Do not send sensitive geometry into third-party observability systems unnecessarily.

---

# 64. QUALITY RULES FOR THIS REPOSITORY

Use strict typing.

Avoid giant god objects.

Keep computational logic out of UI components.

Use immutable identifiers.

Keep units explicit.

Document mathematical formulas.

Include references for engineering algorithms.

Do not commit secrets.

Use migrations.

Version APIs.

Use deterministic random seeds for optimization tests.

Pin dependencies.

Run dependency/security scans.

Prefer mature libraries to custom reimplementations unless there is a measurable reason.

Do not add a dependency merely to save ten lines of code.

---

# 65. TEST STRATEGY

Create unit, integration, property, numerical-regression, UI and end-to-end tests.

The geometry layer requires fuzz testing.

The command system requires undo/redo invariants.

The dependency graph requires invalidation tests.

Optimization requires reproducibility tests.

Engineering modules require numerical benchmark tests.

Compliance requires rule-to-clause traceability tests.

AI operations require schema and permission tests.

No AI operation may bypass the command/validation system.

---

# 66. ARCHITECTURE DECISION RECORDS

Before significant technology choices, create ADRs.

Important early ADRs should cover:

```text
canonical model representation
geometry kernel
browser renderer
optimization engine
IFC strategy
collaboration model
AI gateway
compliance retrieval engine
worker orchestration
units strategy
```

Each ADR must include alternatives considered and measured reasons.

---

# 67. RESEARCH BEFORE IMPLEMENTATION

For every major computational subsystem, inspect current stable open-source libraries and recent relevant literature.

Prefer primary sources, official documentation and peer-reviewed engineering literature.

Do not blindly trust blog posts.

Check repository activity.

Check release dates.

Check licenses.

Check production maturity.

Check numerical validation.

Document the decision.

If a research implementation is promising but not production-ready, wrap it as an experimental provider rather than making it foundational.

---

# 68. IMPORTANT ALGORITHMS TO EXPLICITLY INVESTIGATE

The system architecture should be capable of using the following families where appropriate:

| Domain                            | Algorithms / techniques                                                              |
| --------------------------------- | ------------------------------------------------------------------------------------ |
| Hard design constraints           | CP-SAT, MIP, constraint propagation                                                  |
| Multi-objective layout            | NSGA-II, NSGA-III, MOEA/D                                                            |
| Local refinement                  | simulated annealing, hill climbing                                                   |
| Mixed design variables            | GA, evolutionary strategies                                                          |
| Continuous black-box optimization | CMA-ES                                                                               |
| Expensive simulation optimization | Bayesian optimization, surrogate-assisted optimization                               |
| Routing                           | A*, bidirectional A*, Dijkstra, JPS, Theta*                                          |
| Network design                    | MST, Steiner-tree approximation, min-cost flow                                       |
| MEP global refinement             | GA, ACO, SA, NSGA-II/III                                                             |
| Search                            | BM25                                                                                 |
| Semantic retrieval                | dense embeddings                                                                     |
| ANN                               | HNSW, optionally IVF/PQ at larger scale                                              |
| Retrieval fusion                  | RRF                                                                                  |
| Reranking                         | cross-encoder, ColBERT-style late interaction                                        |
| Spatial index 2D                  | R-tree / STRtree                                                                     |
| Spatial index 3D                  | BVH, AABB trees, octrees                                                             |
| Geometry                          | robust predicates, polygon clipping, Minkowski operations                            |
| Meshing                           | Delaunay / constrained Delaunay                                                      |
| Space subdivision                 | Voronoi                                                                              |
| Shape skeleton                    | medial axis, straight skeleton                                                       |
| Structural analysis               | direct stiffness, FEM, eigen/modal analysis                                          |
| Nonlinear structure               | Newton-Raphson-family iterative methods via validated solvers                        |
| Fluid networks                    | Darcy-Weisbach, network flow equations, Newton-Raphson/Hardy-Cross where appropriate |
| Daylight                          | ray tracing / Radiance-class simulation                                              |
| Thermal                           | EnergyPlus-class dynamic simulation                                                  |
| Airflow                           | multizone network models; optional CFD                                               |
| Uncertainty                       | Monte Carlo                                                                          |
| Sensitivity                       | Sobol-family methods                                                                 |
| Personalization                   | contextual bandits                                                                   |
| Collaboration                     | CRDT/event-sourced hybrid                                                            |
| Rendering                         | LOD, batching, instancing, culling                                                   |
| Collision                         | BVH broad phase + exact narrow phase                                                 |

Do not implement all algorithms merely because they appear in this table.

Benchmark them against the actual problem and retain the methods that demonstrate value.

---

# 69. WHAT NOT TO DO

Do not create a dashboard full of fake cards.

Do not implement mocked engineering calculations and present them as functional.

Do not allow LLM-generated geometry to bypass constraints.

Do not use one giant prompt containing the whole building on every interaction.

Do not treat rendered meshes as authoritative project data.

Do not hardcode one country's building rules into core application logic.

Do not silently use outdated regulations.

Do not hardcode one AI provider.

Do not create a “score” without exposing its components.

Do not regenerate whole models when one element changes.

Do not load the entire project into the browser if progressive loading is possible.

Do not force professional users through chat for operations that are faster by direct manipulation.

Do not reproduce the complexity and sensory overload of traditional BIM software.

Do not create a toy UI.

---

# 70. USER EXPERIENCE PRINCIPLE

The interface should reveal complexity progressively.

Default experience:

```text
canvas
project status
AI co-designer
essential properties
contextual tools
```

Advanced engineering details appear when needed.

Use command search.

Use natural-language operations.

Use direct manipulation.

Use context-sensitive inspectors.

Use ghost previews.

Use compare mode.

Use intelligent defaults.

Every major action should feel reversible.

The product should be approachable to a small developer while still exposing professional engineering detail to specialists.

---

# 71. BUSINESS VALUE PRINCIPLE

Optimize for shortening this workflow:

```text
idea
→ feasibility
→ concept
→ design alternatives
→ preliminary engineering
→ costing
→ client iteration
```

A small developer should be able to evaluate a site faster.

An architect should produce and compare alternatives faster.

A structural engineer should receive a cleaner semantic model.

An MEP engineer should avoid avoidable routing clashes.

A contractor should receive better quantities.

A client should understand tradeoffs visually.

Automation is valuable only when it reduces actual project cycle time.

Measure this eventually through product analytics.

---

# 72. IMPLEMENTATION EXECUTION

Do not stop after writing an architecture document.

Inspect the repository.

Create the architecture documents.

Create ADRs for foundational decisions.

Set up the monorepo.

Create the canonical model.

Create units infrastructure.

Create command/event architecture.

Create dependency invalidation.

Create basic 2D editing.

Create synchronized 3D rendering.

Create geometry tests.

Then implement the first complete vertical slice described above.

Run tests continuously.

Fix failures rather than commenting tests out.

Commit coherent changes.

Do not produce enormous speculative modules that are never exercised.

Every foundational subsystem must be exercised by the running application.

---

# 73. DEFINITION OF DONE FOR THE FIRST MAJOR DEMO

The demo is successful when a user can open the website, create a residential project, enter a site and requirements, obtain several genuinely different feasible design alternatives, understand their objective tradeoffs, choose one, edit it in 2D, immediately see the semantic 3D representation update, obtain furniture suggestions, see basic habitability findings and quantities, control AI participation, preview an AI-proposed change, accept it, undo it, and inspect why the suggestion was made.

The alternatives must be generated from real constraints and optimization.

The 3D model must derive from the semantic model.

BOQ quantities must derive from actual geometry.

AI modifications must use typed operations.

The AI autonomy system must actually work.

Undo must actually work.

There must be no mocked engineering values represented as real analysis.

---

# 74. LONG-TERM NORTH STAR

The target system eventually behaves like this:

```text
USER INTENT
     ↓
AI UNDERSTANDING
     ↓
SEMANTIC BUILDING MODEL
     ↓
CONSTRAINT ENGINE
     ↓
GENERATIVE / OPTIMIZATION SYSTEM
     ↓
ARCHITECTURE
 ┌────────────┬───────────────┬───────────────┐
 │ STRUCTURE  │      MEP      │ ENVIRONMENTAL │
 └────────────┴───────────────┴───────────────┘
     ↓
COMPLIANCE ENGINE
     ↓
QUANTITIES / COST
     ↓
COORDINATED DIGITAL BUILDING
     ↓
CONTINUOUS AI DESIGN INTELLIGENCE
```

And every edit loops back through this system incrementally.

The product is not “AI that draws houses.”

It is:

AN INTELLIGENT, COMPUTATIONAL BUILDING-DESIGN ENVIRONMENT.

The goal is to make sophisticated building design, analysis, optimization and coordination dramatically easier and faster while maintaining explicit engineering provenance and professional control.

Build toward that architecture from the first commit.

Begin now.

First inspect the current repository, if any.

Then produce ARCHITECTURE.md and the initial ADRs.

Then scaffold the real implementation.

Do not wait for another instruction unless an external credential, paid standard, license decision or genuinely unavailable input blocks execution.

Where something cannot yet be safely implemented, create the correct interface, validation state and test harness rather than pretending the capability exists.
