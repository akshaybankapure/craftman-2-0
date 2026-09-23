import { z } from "zod";
export const EPS = 1e-7;
export const PointSchema = z.object({
  x: z.number().finite().min(0).max(1000),
  y: z.number().finite().min(0).max(1000),
});
export type Point = z.infer<typeof PointSchema>;
export const RectSchema = z.object({
  x: z.number().finite(),
  y: z.number().finite(),
  width: z.number().positive().max(1000),
  depth: z.number().positive().max(1000),
});
export type Rect = z.infer<typeof RectSchema>;
export const DisciplineSchema = z.enum([
  "architecture",
  "interiors",
  "environmental",
  "cost",
  "structure",
  "plumbing",
  "electrical",
  "hvac",
  "fire",
  "compliance",
]);
export type Discipline = z.infer<typeof DisciplineSchema>;
export const disciplines = DisciplineSchema.options;
export const autonomyLabels = [
  "Off",
  "Observe",
  "Suggest",
  "Preview",
  "Auto-safe",
  "Delegated",
] as const;
export const ValidationSchema = z.enum([
  "CONCEPT",
  "PRELIMINARY_ANALYSIS",
  "ENGINEER_REVIEW_REQUIRED",
  "VERIFIED",
  "APPROVED",
  "STALE",
]);
const provenance = z.object({
  actor: z.string(),
  reason: z.string(),
  method: z.string(),
  confidence: z.number().min(0).max(1),
});
const base = {
  id: z.string().min(1).max(180),
  revision: z.number().int().nonnegative(),
  state: ValidationSchema,
  provenance,
};
export const ProgramSchema = z.object({
  bedrooms: z.number().int().min(1).max(3),
  storeys: z.literal(1),
  setback: z.number().min(0).max(10),
  minimumBedroomWidth: z.number().min(2.4).max(5),
  corridorWidth: z.number().min(1).max(2),
  wallHeight: z.number().min(2.4).max(4),
  wallThickness: z.number().min(0.15).max(0.35),
  seed: z.number().int().min(1).max(2147483647),
  brief: z.string().max(3000),
});
export type DesignProgram = z.infer<typeof ProgramSchema>;
export const RoomSchema = z.object({
  ...base,
  kind: z.enum(["living", "bedroom", "kitchen", "bathroom", "corridor"]),
  name: z.string().min(1).max(80),
  storeyId: z.string(),
  rect: RectSchema,
});
export type Room = z.infer<typeof RoomSchema>;
export const WallSchema = z.object({
  ...base,
  a: PointSchema,
  b: PointSchema,
  thickness: z.number().positive(),
  height: z.number().positive(),
  roomIds: z.array(z.string()).max(2),
  material: z.literal("masonry"),
  structuralRole: z.literal("UNASSESSED"),
  storeyId: z.string(),
});
export type Wall = z.infer<typeof WallSchema>;
export const OpeningSchema = z.object({
  ...base,
  kind: z.enum(["door", "window"]),
  wallId: z.string(),
  offset: z.number().nonnegative(),
  width: z.number().positive(),
  height: z.number().positive(),
  sill: z.number().nonnegative(),
});
export type Opening = z.infer<typeof OpeningSchema>;
export const FurnitureSchema = z.object({
  ...base,
  roomId: z.string(),
  kind: z.enum(["bed", "sofa", "counter", "table", "fixture"]),
  rect: RectSchema,
  height: z.number().positive(),
  clearance: z.number().nonnegative(),
});
export type Furniture = z.infer<typeof FurnitureSchema>;
export const BuildingSchema = z.object({
  rooms: z.array(RoomSchema).max(100),
  walls: z.array(WallSchema).max(500),
  openings: z.array(OpeningSchema).max(500),
  furniture: z.array(FurnitureSchema).max(200),
});
export type Building = z.infer<typeof BuildingSchema>;
export const RatesSchema = z.object({
  masonry: z.number().nonnegative().nullable(),
  floor: z.number().nonnegative().nullable(),
  glazing: z.number().nonnegative().nullable(),
  currency: z.enum(["INR", "USD", "EUR"]),
  source: z.string().max(200),
  date: z.string().max(30),
});
export type Rates = z.infer<typeof RatesSchema>;
export const ProjectSchema = z.object({
  schemaVersion: z.literal(1),
  id: z.string().min(1).max(100),
  name: z.string().min(1).max(100),
  location: z.string().max(120),
  revision: z.number().int().nonnegative(),
  site: z.array(PointSchema).min(4).max(100),
  program: ProgramSchema,
  building: BuildingSchema,
  autonomy: z.record(DisciplineSchema, z.number().int().min(0).max(5)),
  delegated: z.array(DisciplineSchema),
  rates: RatesSchema,
  assumptions: z.array(z.string()).max(100),
});
export type Project = z.infer<typeof ProjectSchema>;
export const defaultProgram: DesignProgram = {
  bedrooms: 2,
  storeys: 1,
  setback: 1.2,
  minimumBedroomWidth: 3,
  corridorWidth: 1.2,
  wallHeight: 2.8,
  wallThickness: 0.2,
  seed: 42,
  brief: "Two bedrooms, generous daylight and a simple building footprint.",
};
export const defaultAutonomy = Object.fromEntries(
  disciplines.map((d) => [
    d,
    d === "architecture" || d === "environmental" || d === "interiors" ? 2 : 0,
  ]),
) as Project["autonomy"];
export const origin = (reason: string, method = "deterministic-layout") => ({
  actor: "design-engine",
  reason,
  method,
  confidence: 1,
});
export function emptyProject(name = "Courtyard residence"): Project {
  return {
    schemaVersion: 1,
    id: crypto.randomUUID(),
    name,
    location: "Bengaluru, India",
    revision: 0,
    site: [
      { x: 0, y: 0 },
      { x: 12.192, y: 0 },
      { x: 12.192, y: 18.288 },
      { x: 0, y: 18.288 },
    ],
    program: { ...defaultProgram },
    building: { rooms: [], walls: [], openings: [], furniture: [] },
    autonomy: { ...defaultAutonomy },
    delegated: [],
    rates: {
      masonry: null,
      floor: null,
      glazing: null,
      currency: "INR",
      source: "",
      date: "",
    },
    assumptions: [
      "Single storey, one residential dwelling.",
      "Setbacks and room minimums are user design constraints, not municipal compliance.",
      "Daylight and ventilation are geometric estimates; no climate simulation.",
      "Wall centre-line quantities exclude junction corrections; no foundations, structure, services or labour included.",
    ],
  };
}
export function parseBrief(
  brief: string,
  program: DesignProgram,
): DesignProgram {
  const count = brief.match(/\b([1-3])\s*(?:bed|bhk)/i);
  if (
    /\b(?:G\s*\+|[2-9]\s*(?:storey|story|floor)|apartments|parking)/i.test(
      brief,
    )
  )
    throw new Error(
      "This release supports one single-storey dwelling. Multi-storey, multiple units and parking require an expanded solver.",
    );
  return ProgramSchema.parse({
    ...program,
    bedrooms: count ? Number(count[1]) : program.bedrooms,
    brief,
  });
}
export const toMetres = (value: number, unit: "m" | "ft") =>
  value * (unit === "ft" ? 0.3048 : 1);
export const fromMetres = (value: number, unit: "m" | "ft") =>
  value / (unit === "ft" ? 0.3048 : 1);
