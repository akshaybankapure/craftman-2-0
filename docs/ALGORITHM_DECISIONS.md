# Algorithms in the running slice

## Constructive feasibility

A central circulation spine separates two room bands. Bedrooms, kitchen, bathroom and living room receive dimensions from a six-parameter genome: footprint width, footprint depth, side split and three allocation/glazing parameters. Boundary walls and door connections derive from the partition, never from free-form text. All candidates pass geometry validation. The domain is deliberately bounded; failure to find alternatives is shown to the user.

The constructive topology makes CP-SAT unnecessary for this family. It is not a general arrangement solver and does not claim optimality across all residential designs. CP-SAT/MIP becomes the preferred feasibility layer for arbitrary adjacency, vertical cores and irregular sites. No benchmark claim is made about those unimplemented alternatives.

## NSGA-II

Seeded PRNG; feasible initial population; binary tournament selection using rank and crowding distance; blend crossover; bounded mutation; elitist population truncation by non-dominated fronts. Three objectives are minimized: negative usable room area, negative glazing/clear-floor ratio, and net masonry volume. An archive stores up to 100 non-dominated candidates, pruned by crowding. Representative points are selected from the archive, and all retained points are selectable.

Sources: Deb et al., “A fast and elitist multiobjective genetic algorithm: NSGA-II,” IEEE Transactions on Evolutionary Computation 6(2), 2002, DOI 10.1109/4235.996017; https://pymoo.org/algorithms/moo/nsga2.html ; https://developers.google.com/optimization/cp .

The TypeScript implementation is small enough to audit and runs in a browser worker without transmitting the building. Future scientific optimization should cross-validate against pymoo before more advanced operators are added.

## Geometry and circulation

Robust orientation predicates validate ordered site corners. Axis-aligned interval operations construct partitions, test overlap and enforce envelopes at 1e-7 m tolerance. Free-form polygons and boolean operations are intentionally unsupported. Door connectivity uses BFS; the output is connection hops, not physical egress travel distance. Furniture packing checks containment, explicit room-edge clearances and pairwise non-overlap, but not a certified free-space route or all door-swing collisions.

## Quantities and environmental indicators

Wall length = hypot(Δx, Δy). Net wall area = length × height − Σ opening width × height. Volume = net area × thickness. Clear room area = (reference rectangle width − wall thickness) × (depth − thickness). Glazing ratio = external window area / clear area. Ventilation potential counts distinct exterior opening faces, with no weather or airflow model.

Unit rates are user supplied and require source/date. No labour, tax, foundations, reinforcement or hidden commercial rate is invented.
