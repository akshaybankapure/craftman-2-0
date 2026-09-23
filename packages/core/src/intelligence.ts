import { type Project, type Discipline } from "./model";
import { type Command } from "./commands";
import { furnitureProposal } from "./layout";
import { habitability } from "./analysis";
import { length } from "./geometry";
export interface Suggestion {
  id: string;
  title: string;
  reason: string;
  tradeoff: string;
  discipline: Discipline;
  confidence: number;
  safe: boolean;
  command: Command;
}
export function suggestions(p: Project): Suggestion[] {
  const result: Suggestion[] = [];
  if (
    p.autonomy.interiors >= 2 &&
    !p.building.furniture.length &&
    p.building.rooms.length
  ) {
    const furniture = furnitureProposal(p.building);
    if (furniture.length)
      result.push({
        id: `furnish-${p.revision}`,
        title: "Make room for everyday life",
        reason:
          "A dimensioned furniture arrangement fits the clear room envelopes.",
        tradeoff:
          "Furniture is a packing proposal. Door swings and accessible routes require review.",
        discipline: "interiors",
        confidence: 0.85,
        safe: true,
        command: {
          revision: p.revision,
          actor: "co-designer",
          reason: "Place furnishings with explicit clearance envelopes",
          action: { type: "FURNISH", furniture },
        },
      });
  }
  if (p.autonomy.architecture >= 2) {
    const h = habitability(p)
      .sort((a, b) => a.glazingRatio - b.glazingRatio)
      .find(
        (h) =>
          h.glazingRatio < 0.15 &&
          p.building.rooms.find((r) => r.id === h.roomId)?.kind !== "bathroom",
      );
    if (h) {
      const o = p.building.openings.find(
        (o) =>
          o.kind === "window" &&
          p.building.walls.some(
            (w) => w.id === o.wallId && w.roomIds.includes(h.roomId),
          ),
      );
      if (o) {
        const w = p.building.walls.find((w) => w.id === o.wallId)!,
          width = Math.min(o.width + 0.4, length(w) - 0.4);
        if (width > o.width + 0.05)
          result.push({
            id: `window-${p.revision}`,
            title: `Bring more light to ${h.name.toLowerCase()}`,
            reason: `External glazing is ${(h.glazingRatio * 100).toFixed(1)}% of clear floor area. Widening this window adds ${((width - o.width) * o.height).toFixed(2)} m² of glazing.`,
            tradeoff:
              "Less opaque wall, more glazing. Thermal comfort, lintel design and actual daylight remain unverified.",
            discipline: "architecture",
            confidence: 1,
            safe: false,
            command: {
              revision: p.revision,
              actor: "co-designer",
              reason:
                "Increase external glazing based on measured window-to-floor ratio",
              action: { type: "RESIZE_WINDOW", openingId: o.id, width },
            },
          });
      }
    }
  }
  return result;
}
// External providers may propose typed intent or commands; they cannot mutate a Project.
export interface ReasoningProvider {
  id: string;
  propose(input: {
    revision: number;
    intent: string;
    affectedIds: string[];
  }): Promise<unknown>;
}
export interface VisionProvider {
  id: string;
  reconstruct(input: {
    artifactId: string;
    scaleMetresPerPixel?: number;
  }): Promise<unknown>;
}
export interface InferenceReceipt {
  provider: string;
  latencyMs: number;
  cost: number;
  currency: string;
  sourceRevision: number;
}
export const routeIntent = (
  intent: string,
): "deterministic" | "provider-required" =>
  /^(rename|quantity|area|door|window|furniture)\b/i.test(intent)
    ? "deterministic"
    : "provider-required";
