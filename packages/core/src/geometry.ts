import { orient2d } from "robust-predicates";
import {
  EPS,
  type Point,
  type Rect,
  type Project,
  type Room,
  type Wall,
} from "./model";
export const length = (w: Pick<Wall, "a" | "b">) =>
  Math.hypot(w.b.x - w.a.x, w.b.y - w.a.y);
export const area = (r: Rect) => r.width * r.depth;
export const clearArea = (r: Room, t: number) =>
  Math.max(0, r.rect.width - t) * Math.max(0, r.rect.depth - t);
export const overlap = (a: Rect, b: Rect) =>
  Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x) > EPS &&
  Math.min(a.y + a.depth, b.y + b.depth) - Math.max(a.y, b.y) > EPS;
export const containsRect = (a: Rect, b: Rect, margin = 0) =>
  b.x >= a.x + margin - EPS &&
  b.y >= a.y + margin - EPS &&
  b.x + b.width <= a.x + a.width - margin + EPS &&
  b.y + b.depth <= a.y + a.depth - margin + EPS;
export function siteBounds(points: Point[]): Rect {
  if (points.length !== 4)
    throw new Error(
      "The layout solver currently accepts four-corner rectangular plots only.",
    );
  const xs = points.map((p) => p.x),
    ys = points.map((p) => p.y),
    x = Math.min(...xs),
    y = Math.min(...ys),
    width = Math.max(...xs) - x,
    depth = Math.max(...ys) - y;
  if (width < 5 || depth < 5 || width > 100 || depth > 100)
    throw new Error("Plot dimensions must be between 5 and 100 metres.");
  if (
    new Set(points.map((p) => `${p.x},${p.y}`)).size !== 4 ||
    points.some(
      (p) => ![x, x + width].includes(p.x) || ![y, y + depth].includes(p.y),
    )
  )
    throw new Error("Plot must be an axis-aligned rectangle.");
  const turns = points.map((p, i) => {
    const b = points[(i + 1) % 4],
      c = points[(i + 2) % 4];
    return orient2d(p.x, p.y, b.x, b.y, c.x, c.y);
  });
  if (!turns.every((v) => v > 0) && !turns.every((v) => v < 0))
    throw new Error(
      "Site vertices must follow the perimeter without crossing.",
    );
  return { x, y, width, depth };
}
export function validateProject(p: Project): string[] {
  const errors: string[] = [];
  let site: Rect;
  try {
    site = siteBounds(p.site);
  } catch (e) {
    return [(e as Error).message];
  }
  const { rooms, walls, openings, furniture } = p.building,
    t = p.program.wallThickness;
  const ids = [...rooms, ...walls, ...openings, ...furniture].map((e) => e.id);
  if (new Set(ids).size !== ids.length)
    errors.push("Element identifiers must be unique.");
  if (!rooms.length) {
    if (walls.length || openings.length || furniture.length)
      errors.push("Geometry cannot exist without rooms.");
    return errors;
  }
  if (rooms.filter((r) => r.kind === "bedroom").length !== p.program.bedrooms)
    errors.push("Bedroom count does not match the design program.");
  if (rooms.filter((r) => r.kind === "corridor").length !== 1)
    errors.push("One connected circulation spine is required.");
  const roomIds = new Set(rooms.map((r) => r.id));
  for (const r of rooms) {
    const min =
      r.kind === "corridor"
        ? p.program.corridorWidth
        : r.kind === "bedroom"
          ? p.program.minimumBedroomWidth
          : r.kind === "bathroom"
            ? 1.8
            : 2.4;
    if (Math.min(r.rect.width, r.rect.depth) - t < min - EPS)
      errors.push(`${r.name}: minimum clear dimension is ${min} m.`);
    if (!containsRect(site, r.rect, p.program.setback + t / 2))
      errors.push(`${r.name}: outside the setback envelope.`);
  }
  for (let i = 0; i < rooms.length; i++)
    for (let j = i + 1; j < rooms.length; j++)
      if (overlap(rooms[i].rect, rooms[j].rect))
        errors.push(`${rooms[i].name} overlaps ${rooms[j].name}.`);
  const wallMap = new Map(walls.map((w) => [w.id, w]));
  for (const w of walls) {
    if (
      length(w) < 0.1 ||
      (Math.abs(w.a.x - w.b.x) > EPS && Math.abs(w.a.y - w.b.y) > EPS)
    )
      errors.push(`${w.id}: invalid wall geometry.`);
    if (w.roomIds.length < 1 || w.roomIds.some((id) => !roomIds.has(id)))
      errors.push(`${w.id}: missing bounding room.`);
    if (
      Math.abs(w.thickness - t) > EPS ||
      Math.abs(w.height - p.program.wallHeight) > EPS
    )
      errors.push(`${w.id}: wall dimensions differ from program.`);
  }
  for (const r of rooms) {
    const bound = walls.filter((w) => w.roomIds.includes(r.id));
    const perimeter = 2 * (r.rect.width + r.rect.depth);
    if (
      Math.abs(bound.reduce((sum, w) => sum + length(w), 0) - perimeter) > 1e-5
    )
      errors.push(`${r.name}: incomplete or duplicate boundary walls.`);
    for (const w of bound) {
      const q = r.rect;
      const vertical = Math.abs(w.a.x - w.b.x) < EPS;
      const fits = vertical
        ? (Math.abs(w.a.x - q.x) < EPS ||
            Math.abs(w.a.x - q.x - q.width) < EPS) &&
          w.a.y >= q.y - EPS &&
          w.b.y <= q.y + q.depth + EPS
        : (Math.abs(w.a.y - q.y) < EPS ||
            Math.abs(w.a.y - q.y - q.depth) < EPS) &&
          w.a.x >= q.x - EPS &&
          w.b.x <= q.x + q.width + EPS;
      if (!fits) errors.push(`${w.id}: wall does not bound its declared room.`);
    }
  }
  for (let i = 0; i < walls.length; i++)
    for (let j = i + 1; j < walls.length; j++) {
      const a = walls[i],
        b = walls[j],
        av = Math.abs(a.a.x - a.b.x) < EPS,
        bv = Math.abs(b.a.x - b.b.x) < EPS;
      if (av !== bv) continue;
      const same = av
        ? Math.abs(a.a.x - b.a.x) < EPS
        : Math.abs(a.a.y - b.a.y) < EPS;
      const amount = av
        ? Math.min(a.b.y, b.b.y) - Math.max(a.a.y, b.a.y)
        : Math.min(a.b.x, b.b.x) - Math.max(a.a.x, b.a.x);
      if (same && amount > EPS) errors.push("Duplicate wall solids overlap.");
    }
  for (const o of openings) {
    const w = wallMap.get(o.wallId);
    if (
      !w ||
      o.offset < 0.1 - EPS ||
      o.offset + o.width > length(w) - 0.1 + EPS ||
      o.sill + o.height > w.height + EPS
    )
      errors.push(`${o.id}: opening must fit inside its host wall.`);
  }
  for (let i = 0; i < openings.length; i++)
    for (let j = i + 1; j < openings.length; j++) {
      const a = openings[i],
        b = openings[j];
      if (
        a.wallId === b.wallId &&
        Math.min(a.offset + a.width, b.offset + b.width) >
          Math.max(a.offset, b.offset) + EPS &&
        Math.min(a.sill + a.height, b.sill + b.height) >
          Math.max(a.sill, b.sill) + EPS
      )
        errors.push("Openings overlap.");
    }
  const graph = new Map(rooms.map((r) => [r.id, new Set<string>()]));
  let entrance: string | undefined;
  for (const o of openings.filter((o) => o.kind === "door")) {
    const w = wallMap.get(o.wallId);
    if (!w) continue;
    if (w.roomIds.length === 1) entrance = w.roomIds[0];
    else {
      graph.get(w.roomIds[0])?.add(w.roomIds[1]);
      graph.get(w.roomIds[1])?.add(w.roomIds[0]);
    }
  }
  const seen = new Set<string>(),
    queue = entrance ? [entrance] : [];
  while (queue.length) {
    const id = queue.shift()!;
    if (seen.has(id)) continue;
    seen.add(id);
    queue.push(...(graph.get(id) ?? []));
  }
  if (seen.size !== rooms.length)
    errors.push(
      "Every room must have a door-connected path to the exterior entrance.",
    );
  for (const f of furniture) {
    const r = rooms.find((r) => r.id === f.roomId);
    if (!r || !containsRect(r.rect, f.rect, t / 2 + f.clearance))
      errors.push(`${f.kind}: insufficient room clearance.`);
  }
  for (let i = 0; i < furniture.length; i++)
    for (let j = i + 1; j < furniture.length; j++)
      if (overlap(furniture[i].rect, furniture[j].rect))
        errors.push("Furniture overlaps.");
  return [...new Set(errors)];
}
export interface GeometryKernel {
  bounds(points: Point[]): Rect;
  validate(project: Project): string[];
}
export const geometryKernel: GeometryKernel = {
  bounds: siteBounds,
  validate: validateProject,
};
