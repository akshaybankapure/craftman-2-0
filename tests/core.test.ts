import { describe, it, expect } from "vitest";
import fc from "fast-check";
import {
  emptyProject,
  createLayout,
  validateProject,
  CommandBus,
  ProjectSchema,
  quantities,
  QuantityEngine,
  optimize,
  dominates,
  invalidation,
  furnitureProposal,
  suggestions,
  toMetres,
  fromMetres,
  siteBounds,
  parseBrief,
  type Command,
} from "@craftman/core";
function fixture() {
  const p = emptyProject();
  p.building = createLayout(p, [1, 1, 0.5, 0.5, 0.5, 0.55]);
  return p;
}
const command = (revision: number, action: Command["action"]): Command => ({
  revision,
  actor: "user",
  reason: "Test operation",
  action,
});
describe("semantic model and geometry", () => {
  it("constructs a connected residential model with valid wall topology", () => {
    const p = fixture();
    expect(validateProject(p)).toEqual([]);
    expect(p.building.rooms.filter((r) => r.kind === "bedroom")).toHaveLength(
      2,
    );
    expect(p.building.openings.some((o) => o.id === "entrance")).toBe(true);
  });
  it("rejects crossing site corners, tiny sites and non-finite input", () => {
    expect(() =>
      siteBounds([
        { x: 0, y: 0 },
        { x: 10, y: 10 },
        { x: 0, y: 10 },
        { x: 10, y: 0 },
      ]),
    ).toThrow();
    expect(() =>
      siteBounds([
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: 1, y: 1 },
        { x: 0, y: 1 },
      ]),
    ).toThrow();
    expect(() =>
      ProjectSchema.parse({ ...fixture(), revision: NaN }),
    ).toThrow();
  });
  it("rejects missing boundary solids, room overlap and dangling openings", () => {
    const p = fixture();
    p.building.walls.pop();
    expect(validateProject(p).length).toBeGreaterThan(0);
    const other = fixture();
    other.building.rooms[1].rect = { ...other.building.rooms[2].rect };
    expect(validateProject(other).some((e) => e.includes("overlap"))).toBe(
      true,
    );
  });
  it("uses explicit reversible unit conversion", () => {
    expect(toMetres(40, "ft")).toBeCloseTo(12.192);
    expect(fromMetres(12.192, "ft")).toBeCloseTo(40);
  });
  it("does not silently interpret unsupported briefs", () => {
    expect(() => parseBrief("G+3 with parking", fixture().program)).toThrow();
    expect(parseBrief("3 bedrooms", fixture().program).bedrooms).toBe(3);
  });
  it("fuzzes feasible topology, quantities and finite geometry", () => {
    fc.assert(
      fc.property(
        fc.tuple(
          ...Array.from({ length: 6 }, () =>
            fc.double({ min: 0, max: 1, noNaN: true }),
          ),
        ),
        (genes) => {
          const p = fixture();
          p.building = createLayout(
            p,
            genes as [number, number, number, number, number, number],
          );
          const errors = validateProject(p);
          if (!errors.length) {
            const q = quantities(p);
            expect(q.masonryM3).toBeGreaterThan(0);
            expect(q.floorM2).toBeLessThan(12.192 * 18.288);
            expect(Number.isFinite(q.glazingM2)).toBe(true);
            new CommandBus(p);
          }
        },
      ),
      { numRuns: 200, seed: 42 },
    );
  });
});
describe("commands, provenance and dependency invalidation", () => {
  it("undo/redo restores semantic content while revisions only increase", () => {
    const p = fixture(),
      bus = new CommandBus(p);
    bus.execute(
      command(0, {
        type: "RENAME_ROOM",
        roomId: "living",
        name: "Family room",
      }),
    );
    expect(
      bus.project.building.rooms.find((r) => r.id === "living")?.name,
    ).toBe("Family room");
    bus.undo();
    expect(bus.project.building).toEqual(p.building);
    expect(bus.project.revision).toBe(2);
    bus.redo();
    expect(bus.project.revision).toBe(3);
    expect(bus.events).toHaveLength(3);
  });
  it("rejects stale suggestions, including after undo", () => {
    const bus = new CommandBus(fixture()),
      c = command(0, { type: "RENAME_ROOM", roomId: "living", name: "A" });
    bus.execute(c);
    bus.undo();
    expect(() => bus.execute(c)).toThrow("older revision");
  });
  it("rejects invalid mutations atomically", () => {
    const p = fixture(),
      bus = new CommandBus(p),
      w = p.building.walls[0];
    expect(() =>
      bus.execute(command(0, { type: "MOVE_WALL", wallId: w.id, delta: 8 })),
    ).toThrow();
    expect(bus.project).toEqual(p);
    expect(bus.canUndo).toBe(false);
  });
  it("moves a shared room boundary and updates both adjoining areas", () => {
    const p = fixture(),
      bus = new CommandBus(p),
      w = p.building.walls.find(
        (w) => w.roomIds.length === 2 && !w.roomIds.includes("corridor"),
      )!;
    bus.execute(command(0, { type: "MOVE_WALL", wallId: w.id, delta: 0.1 }));
    expect(validateProject(bus.project)).toEqual([]);
    expect(bus.project.building.rooms).not.toEqual(p.building.rooms);
    expect(bus.events[0].invalidated).toContain("structure");
  });
  it("invalidates only downstream dependencies", () => {
    expect(invalidation(["cost"])).toEqual(["cost", "suggestions"]);
    expect(invalidation(["metadata"])).not.toContain("geometry");
    expect(invalidation(["geometry"])).toContain("compliance");
  });
  it("incremental takeoff recalculates one host when a window changes", () => {
    const p = fixture(),
      bus = new CommandBus(p),
      engine = new QuantityEngine(),
      first = engine.compute(p),
      o = p.building.openings.find((o) => o.kind === "window")!;
    bus.execute(
      command(0, {
        type: "RESIZE_WINDOW",
        openingId: o.id,
        width: o.width + 0.2,
      }),
    );
    const next = engine.compute(bus.project);
    expect(engine.recalculated).toBe(1);
    expect(next.glazingM2 - first.glazingM2).toBeCloseTo(0.2 * o.height);
    expect(first.masonryM3 - next.masonryM3).toBeCloseTo(
      0.2 * o.height * p.program.wallThickness,
    );
    engine.compute(bus.project);
    expect(engine.recalculated).toBe(0);
  });
  it("requires rate provenance", () => {
    const bus = new CommandBus(fixture());
    expect(() =>
      bus.execute(
        command(0, {
          type: "SET_RATES",
          rates: {
            masonry: 20,
            floor: null,
            glazing: null,
            currency: "INR",
            source: "",
            date: "",
          },
        }),
      ),
    ).toThrow("source");
  });
  it("property checks undo across window size changes", () => {
    fc.assert(
      fc.property(fc.double({ min: 0.5, max: 2, noNaN: true }), (width) => {
        const p = fixture(),
          bus = new CommandBus(p),
          o = p.building.openings.find((o) => o.kind === "window")!;
        bus.execute(
          command(0, { type: "RESIZE_WINDOW", openingId: o.id, width }),
        );
        bus.undo();
        expect(bus.project.building).toEqual(p.building);
      }),
      { numRuns: 80 },
    );
  });
});
describe("autonomy and proposals", () => {
  it("proposes furniture with actual dimensioned clearance envelopes", () => {
    const p = fixture();
    p.building.furniture = furnitureProposal(p.building);
    expect(p.building.furniture.length).toBeGreaterThan(0);
    expect(validateProject(p)).toEqual([]);
  });
  it("suppresses proposals when off or observing", () => {
    const p = fixture();
    p.autonomy.architecture = 0;
    p.autonomy.interiors = 1;
    expect(suggestions(p)).toEqual([]);
  });
  it("gates automatic actions on discipline policy and delegation", () => {
    const p = fixture(),
      s = suggestions(p).find((s) => s.safe)!;
    expect(() => new CommandBus(p).execute(s.command, true)).toThrow(
      "not authorized",
    );
    p.autonomy.interiors = 4;
    expect(() => new CommandBus(p).execute(s.command, true)).not.toThrow();
    p.autonomy.interiors = 5;
    expect(() => new CommandBus(p).execute(s.command, true)).toThrow();
    p.delegated = ["interiors"];
    expect(() => new CommandBus(p).execute(s.command, true)).not.toThrow();
  });
  it("never automatically executes an architecture change", () => {
    const p = fixture();
    p.autonomy.architecture = 5;
    const o = p.building.openings[1],
      bus = new CommandBus(p);
    expect(() =>
      bus.execute(
        {
          ...command(0, { type: "RESIZE_WINDOW", openingId: o.id, width: 1.5 }),
          actor: "co-designer",
        },
        true,
      ),
    ).toThrow("acceptance");
  });
});
describe("optimization", () => {
  it("produces repeatable feasible, genuinely different non-dominated alternatives", () => {
    const p = fixture(),
      a = optimize(p, 5, 18),
      b = optimize(p, 5, 18);
    expect(a.candidates.length).toBeGreaterThanOrEqual(3);
    expect(a.candidates.map((c) => c.genes)).toEqual(
      b.candidates.map((c) => c.genes),
    );
    for (const c of a.archive) {
      expect(validateProject({ ...p, building: c.building })).toEqual([]);
      expect(a.archive.some((d) => dominates(d, c))).toBe(false);
    }
    expect(
      new Set(a.candidates.map((c) => JSON.stringify(c.building.rooms))).size,
    ).toBe(a.candidates.length);
  });
  it("reports infeasible programs instead of drawing invalid plans", () => {
    const p = fixture();
    p.site = [
      { x: 0, y: 0 },
      { x: 7, y: 0 },
      { x: 7, y: 7 },
      { x: 0, y: 7 },
    ];
    expect(() => optimize(p, 2, 8)).toThrow("No feasible");
  });
});
