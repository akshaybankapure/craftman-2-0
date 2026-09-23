import { type Project, type Building } from "./model";
import { createLayout, type Genome } from "./layout";
import { validateProject } from "./geometry";
import { objectives, type Objectives } from "./analysis";
export interface Candidate {
  id: string;
  genes: Genome;
  building: Building;
  objectives: Objectives;
  rank: number;
  crowding: number;
}
export interface OptimizationResult {
  candidates: Candidate[];
  archive: Candidate[];
  evaluated: number;
  feasible: number;
  seed: number;
  generations: number;
  durationMs: number;
}
export function random(seed: number) {
  let s = seed | 0;
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const vector = (c: Candidate) => [
  -c.objectives.usableArea,
  -c.objectives.glazingRatio,
  c.objectives.masonry,
];
export function dominates(a: Candidate, b: Candidate) {
  const x = vector(a),
    y = vector(b);
  return x.every((v, i) => v <= y[i]) && x.some((v, i) => v < y[i]);
}
export function fronts(pop: Candidate[]): Candidate[][] {
  const pending = new Set(pop),
    result: Candidate[][] = [];
  let rank = 0;
  while (pending.size) {
    const front = [...pending].filter(
      (c) => ![...pending].some((d) => d !== c && dominates(d, c)),
    );
    front.forEach((c) => {
      c.rank = rank;
      c.crowding = 0;
      pending.delete(c);
    });
    for (let k = 0; k < 3; k++) {
      const sorted = [...front].sort((a, b) => vector(a)[k] - vector(b)[k]);
      sorted[0].crowding = Infinity;
      sorted[sorted.length - 1].crowding = Infinity;
      const span = vector(sorted.at(-1)!)[k] - vector(sorted[0])[k];
      if (span)
        for (let i = 1; i < sorted.length - 1; i++)
          sorted[i].crowding +=
            (vector(sorted[i + 1])[k] - vector(sorted[i - 1])[k]) / span;
    }
    result.push(front);
    rank++;
  }
  return result;
}
export function optimize(
  project: Project,
  generations = 16,
  size = 36,
): OptimizationResult {
  const start = performance.now(),
    rng = random(project.program.seed);
  let evaluated = 0,
    feasible = 0;
  const evaluate = (genes: Genome): Candidate | null => {
    evaluated++;
    const building = createLayout(project, genes);
    if (validateProject({ ...project, building }).length) return null;
    feasible++;
    return {
      id: `alternative-${evaluated}`,
      genes,
      building,
      objectives: objectives({ ...project, building }),
      rank: 0,
      crowding: 0,
    };
  };
  let pop: Candidate[] = [];
  const first = evaluate([1, 1, 0.5, 0.5, 0.5, 0.5]);
  if (first) pop.push(first);
  for (let tries = 0; pop.length < size && tries < 1200; tries++) {
    const c = evaluate(Array.from({ length: 6 }, rng) as Genome);
    if (c) pop.push(c);
  }
  if (pop.length < 4)
    throw new Error(
      "No feasible alternatives found. Increase the site, reduce setbacks or minimum room widths, or request fewer bedrooms.",
    );
  let archive = fronts(pop)[0];
  const tournament = () => {
    const a = pop[Math.floor(rng() * pop.length)],
      b = pop[Math.floor(rng() * pop.length)];
    return a.rank < b.rank || (a.rank === b.rank && a.crowding > b.crowding)
      ? a
      : b;
  };
  for (let g = 0; g < generations; g++) {
    fronts(pop);
    const children: Candidate[] = [];
    for (let tries = 0; children.length < size && tries < size * 20; tries++) {
      const a = tournament(),
        b = tournament();
      const genes = a.genes.map((v, i) => {
        const alpha = rng();
        let n = alpha * v + (1 - alpha) * b.genes[i];
        if (rng() < 0.3) n += (rng() - 0.5) * 0.4;
        return Math.max(0, Math.min(1, n));
      }) as Genome;
      const child = evaluate(genes);
      if (child) children.push(child);
    }
    pop = fronts([...pop, ...children])
      .flatMap((f) => f.sort((a, b) => b.crowding - a.crowding))
      .slice(0, size);
    archive = fronts([
      ...new Map(
        [...archive, ...children].map((c) => [
          c.genes.map((n) => n.toFixed(4)).join(","),
          c,
        ]),
      ).values(),
    ])[0];
    if (archive.length > 100)
      archive = archive.sort((a, b) => b.crowding - a.crowding).slice(0, 100);
  }
  const ordered = [...archive].sort(
      (a, b) => a.objectives.masonry - b.objectives.masonry,
    ),
    selected: Candidate[] = [];
  for (const c of [
    ordered[0],
    [...ordered].sort(
      (a, b) => b.objectives.usableArea - a.objectives.usableArea,
    )[0],
    [...ordered].sort(
      (a, b) => b.objectives.glazingRatio - a.objectives.glazingRatio,
    )[0],
    ordered[Math.floor(ordered.length / 2)],
  ])
    if (c && !selected.includes(c)) selected.push(c);
  for (const c of ordered)
    if (selected.length < 4 && !selected.includes(c)) selected.push(c);
  return {
    candidates: selected,
    archive,
    evaluated,
    feasible,
    seed: project.program.seed,
    generations,
    durationMs: performance.now() - start,
  };
}
