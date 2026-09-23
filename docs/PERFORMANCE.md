# Performance measurement

Run `npm run benchmark` for reproducible fixture measurements. Numbers are observations on the development machine, not universal SLAs.

2026-09-23, Node v25.6.1, 40 × 60 ft rectangular plot, two bedrooms, one storey, seed 42:

- 16 generations, population 36: 620 candidate evaluations, 612 feasible, 100 retained Pareto points.
- Optimization: approximately 74 ms in the initial Node run.
- Window command plus quantity update: approximately 1.95 ms; exactly one wall quantity recomputed.

Browser optimization runs in a Web Worker. View interaction remains on the main thread. Three.js renders on orbit/resize/model change rather than an idle animation loop. The current renderer rebuilds the small concept scene when building geometry changes; metadata can be separated further if measurements warrant it. Three.js is lazy-loaded; large-building LOD, BVH, instancing and progressive streaming are not claimed.

Future budgets must use larger named fixtures, percentile timings and calibrated CI hardware. The small-scene benchmark does not establish G+4 or city-scale capability.
