import {
  type Project,
  type Building,
  type Room,
  type Wall,
  type Opening,
  type Rect,
  origin,
} from "./model";
import { siteBounds, length } from "./geometry";
export type Genome = [number, number, number, number, number, number];
const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, n));
export function createLayout(project: Project, genes: Genome): Building {
  const site = siteBounds(project.site),
    p = project.program,
    t = p.wallThickness;
  const width = (site.width - 2 * p.setback - t) * (0.84 + 0.16 * genes[0]),
    depth = (site.depth - 2 * p.setback - t) * (0.84 + 0.16 * genes[1]);
  const x = site.x + (site.width - width) / 2,
    y = site.y + (site.depth - depth) / 2,
    cw = p.corridorWidth + t;
  const leftWidth = (width - cw) * (0.43 + 0.14 * genes[2]),
    rightWidth = width - cw - leftWidth;
  const rooms: Room[] = [];
  const add = (id: string, kind: Room["kind"], name: string, rect: Rect) =>
    rooms.push({
      id,
      kind,
      name,
      rect,
      storeyId: "ground",
      revision: 0,
      state: "CONCEPT",
      provenance: origin("Feasible partition of the buildable envelope"),
    });
  add("corridor", "corridor", "Gallery", {
    x: x + leftWidth,
    y,
    width: cw,
    depth,
  });
  const kinds: Room["kind"][] = ["living", "bedroom", "kitchen", "bathroom"];
  for (let i = 1; i < p.bedrooms; i++) kinds.push("bedroom");
  const sides = [
    kinds.filter((_, i) => i % 2 === 0),
    kinds.filter((_, i) => i % 2 === 1),
  ];
  let bed = 0;
  sides.forEach((side, s) => {
    const weights = side.map(
      (kind, i) =>
        (kind === "bathroom" ? 0.7 : kind === "living" ? 1.2 : 1) *
        (0.82 + 0.36 * genes[3 + ((i + s) % 3)]),
    );
    const sum = weights.reduce((a, b) => a + b, 0);
    let ry = y;
    side.forEach((kind, i) => {
      const rd = (depth * weights[i]) / sum,
        id = kind === "bedroom" ? `bedroom-${++bed}` : kind;
      add(
        id,
        kind,
        kind === "bedroom"
          ? `Bedroom ${bed}`
          : kind === "living"
            ? "Living & dining"
            : kind === "kitchen"
              ? "Kitchen"
              : "Bathroom",
        {
          x: s ? x + leftWidth + cw : x,
          y: ry,
          width: s ? rightWidth : leftWidth,
          depth: rd,
        },
      );
      ry += rd;
    });
  });
  return rebuild(rooms, p.wallThickness, p.wallHeight, genes[5]);
}
export function rebuild(
  rooms: Room[],
  thickness: number,
  height: number,
  windowGene = 0.55,
): Building {
  type Edge = {
    v: boolean;
    k: number;
    start: number;
    end: number;
    room: string;
  };
  const edges: Edge[] = [];
  const round = (v: number) => Math.round(v * 1e7) / 1e7;
  for (const r of rooms) {
    const { x, y, width, depth } = r.rect;
    edges.push(
      { v: true, k: round(x), start: y, end: y + depth, room: r.id },
      { v: true, k: round(x + width), start: y, end: y + depth, room: r.id },
      { v: false, k: round(y), start: x, end: x + width, room: r.id },
      { v: false, k: round(y + depth), start: x, end: x + width, room: r.id },
    );
  }
  const groups = new Map<string, Edge[]>();
  for (const e of edges) {
    const key = `${e.v}:${e.k}`;
    groups.set(key, [...(groups.get(key) ?? []), e]);
  }
  const walls: Wall[] = [],
    openings: Opening[] = [];
  const counts = new Map<string, number>();
  for (const es of groups.values()) {
    const stops = [
        ...new Set(es.flatMap((e) => [round(e.start), round(e.end)])),
      ].sort((a, b) => a - b),
      { v, k } = es[0];
    for (let i = 0; i < stops.length - 1; i++) {
      const a = stops[i],
        b = stops[i + 1],
        mid = (a + b) / 2,
        roomIds = es
          .filter((e) => e.start < mid && e.end > mid)
          .map((e) => e.room)
          .sort();
      if (!roomIds.length) continue;
      const base = `wall-${roomIds.join("-")}-${v ? "v" : "h"}`,
        n = counts.get(base) ?? 0;
      counts.set(base, n + 1);
      walls.push({
        id: `${base}-${n}`,
        revision: 0,
        state: "CONCEPT",
        provenance: origin("Room boundary topology"),
        a: v ? { x: k, y: a } : { x: a, y: k },
        b: v ? { x: k, y: b } : { x: b, y: k },
        thickness,
        height,
        roomIds,
        material: "masonry",
        structuralRole: "UNASSESSED",
        storeyId: "ground",
      });
    }
  }
  for (const room of rooms.filter((r) => r.kind !== "corridor")) {
    const host = walls.find(
      (w) => w.roomIds.includes(room.id) && w.roomIds.includes("corridor"),
    );
    if (host) {
      const width = 0.9;
      openings.push({
        id: `door-${room.id}`,
        revision: 0,
        state: "CONCEPT",
        provenance: origin("Room access to gallery"),
        kind: "door",
        wallId: host.id,
        offset: clamp(0.35, 0.1, length(host) - width - 0.1),
        width,
        height: 2.1,
        sill: 0,
      });
    }
    const ext = walls
      .filter((w) => w.roomIds.length === 1 && w.roomIds[0] === room.id)
      .sort((a, b) => length(b) - length(a))[0];
    if (ext) {
      const width = Math.min(
        length(ext) - 0.4,
        room.kind === "bathroom" ? 0.6 : 1.1 + windowGene * 1.3,
      );
      openings.push({
        id: `window-${room.id}`,
        revision: 0,
        state: "CONCEPT",
        provenance: origin("External glazing proposal"),
        kind: "window",
        wallId: ext.id,
        offset: (length(ext) - width) / 2,
        width,
        height: room.kind === "bathroom" ? 0.6 : 1.3,
        sill: room.kind === "bathroom" ? 1.5 : 0.9,
      });
    }
  }
  const entrance = walls
    .filter((w) => w.roomIds.length === 1 && w.roomIds[0] === "corridor")
    .sort((a, b) => a.a.y - b.a.y)[0];
  if (entrance)
    openings.push({
      id: "entrance",
      revision: 0,
      state: "CONCEPT",
      provenance: origin("Exterior access"),
      kind: "door",
      wallId: entrance.id,
      offset: (length(entrance) - 0.95) / 2,
      width: 0.95,
      height: 2.1,
      sill: 0,
    });
  return { rooms, walls, openings, furniture: [] };
}
export function furnitureProposal(building: Building): Building["furniture"] {
  return building.rooms
    .filter((r) => r.kind !== "corridor")
    .flatMap((r) => {
      const kind =
        r.kind === "bedroom"
          ? "bed"
          : r.kind === "living"
            ? "sofa"
            : r.kind === "kitchen"
              ? "counter"
              : "fixture";
      const width =
          kind === "bed"
            ? 1.6
            : kind === "sofa"
              ? 2
              : kind === "counter"
                ? 2.4
                : 0.65,
        depth =
          kind === "bed"
            ? 2
            : kind === "sofa"
              ? 0.85
              : kind === "counter"
                ? 0.6
                : 0.8;
      const clearance = kind === "bed" ? 0.55 : 0.45;
      if (
        r.rect.width < width + 2 * (clearance + 0.1) ||
        r.rect.depth < depth + 2 * (clearance + 0.1)
      )
        return [];
      return [
        {
          id: `furniture-${r.id}`,
          revision: 0,
          state: "CONCEPT" as const,
          provenance: origin(
            "Dimensioned furnishing with clearance envelope",
            "packing-heuristic",
          ),
          roomId: r.id,
          kind,
          rect: {
            x: r.rect.x + (r.rect.width - width) / 2,
            y: r.rect.y + r.rect.depth - depth - clearance - 0.1,
            width,
            depth,
          },
          height: kind === "counter" ? 0.9 : 0.55,
          clearance,
        },
      ];
    });
}
