import {
  emptyProject,
  optimize,
  QuantityEngine,
  createLayout,
  CommandBus,
} from "@craftman/core";
const p = emptyProject();
p.building = createLayout(p, [1, 1, 0.5, 0.5, 0.5, 0.5]);
const result = optimize(p);
const engine = new QuantityEngine();
engine.compute(p);
const bus = new CommandBus(p),
  window = p.building.openings.find((o) => o.kind === "window")!;
const start = performance.now();
bus.execute({
  revision: 0,
  actor: "user",
  reason: "Benchmark window update",
  action: {
    type: "RESIZE_WINDOW",
    openingId: window.id,
    width: window.width + 0.1,
  },
});
engine.compute(bus.project);
console.log(
  JSON.stringify(
    {
      fixture: "40 × 60 ft / two-bedroom / single-storey",
      node: process.version,
      optimizerMs: result.durationMs,
      evaluated: result.evaluated,
      feasible: result.feasible,
      paretoCount: result.archive.length,
      windowCommandAndTakeoffMs: performance.now() - start,
      wallsRecalculated: engine.recalculated,
    },
    null,
    2,
  ),
);
