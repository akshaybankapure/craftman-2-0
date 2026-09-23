import { z } from "zod";
import {
  BuildingSchema,
  FurnitureSchema,
  RatesSchema,
  DisciplineSchema,
  ProjectSchema,
  type Project,
} from "./model";
import { validateProject } from "./geometry";
import { rebuild } from "./layout";
const action = z.discriminatedUnion("type", [
  z.object({ type: z.literal("APPLY_LAYOUT"), building: BuildingSchema }),
  z.object({
    type: z.literal("MOVE_WALL"),
    wallId: z.string(),
    delta: z.number().finite().min(-10).max(10),
  }),
  z.object({
    type: z.literal("RENAME_ROOM"),
    roomId: z.string(),
    name: z.string().trim().min(1).max(80),
  }),
  z.object({
    type: z.literal("RESIZE_WINDOW"),
    openingId: z.string(),
    width: z.number().min(0.3).max(5),
  }),
  z.object({ type: z.literal("FURNISH"), furniture: z.array(FurnitureSchema) }),
  z.object({ type: z.literal("SET_RATES"), rates: RatesSchema }),
  z.object({
    type: z.literal("SET_AUTONOMY"),
    discipline: DisciplineSchema,
    level: z.number().int().min(0).max(5),
    delegate: z.boolean(),
  }),
]);
export const CommandSchema = z.object({
  revision: z.number().int().nonnegative(),
  actor: z.enum(["user", "co-designer"]),
  reason: z.string().min(1).max(1000),
  action,
});
export type Command = z.infer<typeof CommandSchema>;
export type Action = Command["action"];
export type Domain =
  | "geometry"
  | "rooms"
  | "furniture"
  | "environment"
  | "quantities"
  | "cost"
  | "structure"
  | "mep"
  | "compliance"
  | "suggestions"
  | "metadata";
const dependencies: Partial<Record<Domain, Domain[]>> = {
  geometry: ["rooms", "quantities", "structure", "mep"],
  rooms: ["furniture", "environment", "compliance"],
  quantities: ["cost"],
  environment: ["suggestions"],
  cost: ["suggestions"],
  furniture: ["suggestions"],
};
export function invalidation(roots: Domain[]): Domain[] {
  const seen = new Set<Domain>(),
    todo = [...roots];
  while (todo.length) {
    const d = todo.shift()!;
    if (seen.has(d)) continue;
    seen.add(d);
    todo.push(...(dependencies[d] ?? []));
  }
  return [...seen];
}
export interface AuditEvent {
  id: string;
  revision: number;
  type: string;
  actor: string;
  reason: string;
  affectedIds: string[];
  invalidated: Domain[];
  timestamp: string;
}
export class CommandBus {
  project: Project;
  readonly events: AuditEvent[] = [];
  private past: Project[] = [];
  private future: Project[] = [];
  constructor(project: Project) {
    this.project = ProjectSchema.parse(project);
    const errors = validateProject(this.project);
    if (errors.length) throw new Error(errors.join(" "));
  }
  get canUndo() {
    return this.past.length > 0;
  }
  get canRedo() {
    return this.future.length > 0;
  }
  execute(input: Command, automatic = false) {
    const c = CommandSchema.parse(input);
    if (c.revision !== this.project.revision)
      throw new Error(
        "This operation belongs to an older revision. Recompute the proposal.",
      );
    if (automatic) {
      const discipline = c.action.type === "FURNISH" ? "interiors" : null;
      if (c.actor !== "co-designer" || !discipline)
        throw new Error("This operation requires explicit user acceptance.");
      const level = this.project.autonomy[discipline];
      if (
        level < 4 ||
        (level === 5 && !this.project.delegated.includes(discipline))
      )
        throw new Error("Automatic operation is not authorized.");
    }
    const before = this.project,
      next = structuredClone(before),
      a = c.action;
    let affected: string[] = [],
      roots: Domain[] = [];
    switch (a.type) {
      case "APPLY_LAYOUT":
        next.building = a.building;
        affected = [...before.building.rooms, ...next.building.rooms].map(
          (r) => r.id,
        );
        roots = ["geometry"];
        break;
      case "RENAME_ROOM": {
        const r = next.building.rooms.find((r) => r.id === a.roomId);
        if (!r) throw new Error("Room does not exist.");
        r.name = a.name;
        r.revision++;
        affected = [r.id];
        roots = ["metadata"];
        break;
      }
      case "MOVE_WALL": {
        const w = next.building.walls.find((w) => w.id === a.wallId);
        if (!w) throw new Error("Wall does not exist.");
        const v = Math.abs(w.a.x - w.b.x) < 1e-7,
          k = v ? w.a.x : w.a.y,
          lo = v ? w.a.y : w.a.x,
          hi = v ? w.b.y : w.b.x;
        for (const r of next.building.rooms) {
          const q = r.rect,
            start = v ? q.x : q.y,
            size = v ? q.width : q.depth,
            cross = v ? q.y : q.x,
            crossEnd = cross + (v ? q.depth : q.width);
          if (crossEnd <= lo + 1e-7 || cross >= hi - 1e-7) continue;
          if (Math.abs(start - k) < 1e-6) {
            if (v) {
              q.x += a.delta;
              q.width -= a.delta;
            } else {
              q.y += a.delta;
              q.depth -= a.delta;
            }
            r.revision++;
            affected.push(r.id);
          } else if (Math.abs(start + size - k) < 1e-6) {
            if (v) q.width += a.delta;
            else q.depth += a.delta;
            r.revision++;
            affected.push(r.id);
          }
        }
        const rebuilt = rebuild(
          next.building.rooms,
          next.program.wallThickness,
          next.program.wallHeight,
        );
        // Preserve explicit opening edits while relocating openings with their host walls.
        for (const o of rebuilt.openings) {
          const old = next.building.openings.find((e) => e.id === o.id);
          if (old) {
            o.width = old.width;
            o.height = old.height;
            o.sill = old.sill;
          }
        }
        rebuilt.furniture = next.building.furniture;
        next.building = rebuilt;
        affected.push(w.id);
        roots = ["geometry"];
        break;
      }
      case "RESIZE_WINDOW": {
        const o = next.building.openings.find(
          (o) => o.id === a.openingId && o.kind === "window",
        );
        if (!o) throw new Error("Window does not exist.");
        o.offset += (o.width - a.width) / 2;
        o.width = a.width;
        o.revision++;
        affected = [o.id, o.wallId];
        roots = ["geometry"];
        break;
      }
      case "FURNISH":
        next.building.furniture = a.furniture;
        affected = a.furniture.map((f) => f.id);
        roots = ["furniture"];
        break;
      case "SET_RATES":
        if (
          [a.rates.floor, a.rates.masonry, a.rates.glazing].some(
            (v) => v !== null,
          ) &&
          (!a.rates.source.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(a.rates.date))
        )
          throw new Error("Provide a rate source and a YYYY-MM-DD rate date.");
        next.rates = a.rates;
        roots = ["cost"];
        break;
      case "SET_AUTONOMY":
        next.autonomy[a.discipline] = a.level;
        next.delegated = next.delegated.filter((d) => d !== a.discipline);
        if (a.level === 5 && a.delegate) next.delegated.push(a.discipline);
        roots = ["suggestions"];
        break;
    }
    next.revision++;
    ProjectSchema.parse(next);
    const errors = validateProject(next);
    if (errors.length) throw new Error(errors.join(" "));
    this.past.push(before);
    if (this.past.length > 100) this.past.shift();
    this.future = [];
    this.project = next;
    this.record(a.type, c.actor, c.reason, affected, invalidation(roots));
    return next;
  }
  undo() {
    if (!this.past.length) return this.project;
    this.future.push(this.project);
    const prev = this.past.pop()!;
    this.project = { ...prev, revision: this.project.revision + 1 };
    this.record(
      "UNDO",
      "user",
      "Undo previous model operation",
      [],
      invalidation(["geometry", "cost", "suggestions"]),
    );
    return this.project;
  }
  redo() {
    if (!this.future.length) return this.project;
    this.past.push(this.project);
    const next = this.future.pop()!;
    this.project = { ...next, revision: this.project.revision + 1 };
    this.record(
      "REDO",
      "user",
      "Redo model operation",
      [],
      invalidation(["geometry", "cost", "suggestions"]),
    );
    return this.project;
  }
  reject(reason: string) {
    this.record("REJECT_SUGGESTION", "user", reason, [], []);
  }
  private record(
    type: string,
    actor: string,
    reason: string,
    affectedIds: string[],
    invalidated: Domain[],
  ) {
    this.events.unshift({
      id: crypto.randomUUID(),
      revision: this.project.revision,
      type,
      actor,
      reason,
      affectedIds,
      invalidated,
      timestamp: new Date().toISOString(),
    });
  }
}
