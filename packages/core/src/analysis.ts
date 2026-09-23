import { type Project, type Wall, type Room } from "./model";
import { clearArea, length } from "./geometry";
export interface Quantities {
  masonryM3: number;
  floorM2: number;
  glazingM2: number;
  wallNetM2: number;
  doorM2: number;
}
export function wallQuantity(w: Wall, p: Project) {
  const opening = p.building.openings
    .filter((o) => o.wallId === w.id)
    .reduce((a, o) => a + o.width * o.height, 0);
  const net = Math.max(0, length(w) * w.height - opening);
  return { net, volume: net * w.thickness };
}
export class QuantityEngine {
  private cache = new Map<
    string,
    { key: string; net: number; volume: number }
  >();
  recalculated = 0;
  compute(p: Project): Quantities {
    this.recalculated = 0;
    const alive = new Set(p.building.walls.map((w) => w.id));
    for (const id of this.cache.keys())
      if (!alive.has(id)) this.cache.delete(id);
    let wallNetM2 = 0,
      masonryM3 = 0;
    for (const w of p.building.walls) {
      const key = JSON.stringify([
        w.a,
        w.b,
        w.thickness,
        w.height,
        p.building.openings
          .filter((o) => o.wallId === w.id)
          .map((o) => [o.width, o.height]),
      ]);
      let q = this.cache.get(w.id);
      if (q?.key !== key) {
        q = { key, ...wallQuantity(w, p) };
        this.cache.set(w.id, q);
        this.recalculated++;
      }
      wallNetM2 += q.net;
      masonryM3 += q.volume;
    }
    return {
      masonryM3,
      wallNetM2,
      floorM2: p.building.rooms.reduce(
        (s, r) => s + clearArea(r, p.program.wallThickness),
        0,
      ),
      glazingM2: p.building.openings
        .filter((o) => o.kind === "window")
        .reduce((s, o) => s + o.width * o.height, 0),
      doorM2: p.building.openings
        .filter((o) => o.kind === "door")
        .reduce((s, o) => s + o.width * o.height, 0),
    };
  }
}
export const quantities = (p: Project) => new QuantityEngine().compute(p);
export function cost(p: Project, q = quantities(p)): number | null {
  const r = p.rates;
  return [r.masonry, r.floor, r.glazing].some((v) => v === null)
    ? null
    : q.masonryM3 * r.masonry! +
        q.floorM2 * r.floor! +
        q.glazingM2 * r.glazing!;
}
export function habitability(p: Project) {
  return p.building.rooms
    .filter((r) => r.kind !== "corridor")
    .map((r) => {
      const external = p.building.walls.filter(
        (w) => w.roomIds.length === 1 && w.roomIds.includes(r.id),
      );
      const windows = p.building.openings.filter(
        (o) => o.kind === "window" && external.some((w) => w.id === o.wallId),
      );
      const glazing = windows.reduce((s, o) => s + o.width * o.height, 0),
        ratio = glazing / clearArea(r, p.program.wallThickness);
      const faces = new Set(
        windows.map((o) => {
          const w = external.find((w) => w.id === o.wallId)!;
          return w.a.x === w.b.x ? `x:${w.a.x}` : `y:${w.a.y}`;
        }),
      );
      return {
        roomId: r.id,
        name: r.name,
        glazingRatio: ratio,
        crossVentilation: faces.size >= 2,
        method:
          "External glazing / clear floor area; not a daylight simulation",
        state: "estimated" as const,
      };
    });
}
export function circulation(p: Project) {
  const graph = new Map<string, string[]>();
  let entrance = "";
  for (const o of p.building.openings.filter((o) => o.kind === "door")) {
    const w = p.building.walls.find((w) => w.id === o.wallId)!;
    if (w.roomIds.length === 1) entrance = w.roomIds[0];
    else {
      const [a, b] = w.roomIds;
      graph.set(a, [...(graph.get(a) ?? []), b]);
      graph.set(b, [...(graph.get(b) ?? []), a]);
    }
  }
  const hops: Record<string, number> = { [entrance]: 0 },
    queue = [entrance];
  while (queue.length) {
    const id = queue.shift()!;
    for (const next of graph.get(id) ?? [])
      if (hops[next] === undefined) {
        hops[next] = hops[id] + 1;
        queue.push(next);
      }
  }
  const total = p.building.rooms.reduce(
      (s, r) => s + clearArea(r, p.program.wallThickness),
      0,
    ),
    corridor = p.building.rooms
      .filter((r) => r.kind === "corridor")
      .reduce((s, r) => s + clearArea(r, p.program.wallThickness), 0);
  return {
    hops,
    corridorRatio: total ? corridor / total : 0,
    method: "Door graph BFS; topology only, not certified egress distance",
  };
}
export interface Objectives {
  usableArea: number;
  glazingRatio: number;
  masonry: number;
  corridorRatio: number;
}
export function objectives(p: Project): Objectives {
  const q = quantities(p),
    c = circulation(p);
  return {
    usableArea: q.floorM2 * (1 - c.corridorRatio),
    glazingRatio: q.glazingM2 / q.floorM2,
    masonry: q.masonryM3,
    corridorRatio: c.corridorRatio,
  };
}
export function roomCenter(r: Room) {
  return { x: r.rect.x + r.rect.width / 2, y: r.rect.y + r.rect.depth / 2 };
}
