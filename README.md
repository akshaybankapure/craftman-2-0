# Craftman

A browser-native computational building-design workspace. Explore feasible residential layouts, edit a semantic plan, inspect the synchronized 3D model, and understand the quantities and decisions behind it.

## Run the studio

Requires Node.js 22.12+ and npm.

```bash
npm ci
npm run dev
```

Open http://127.0.0.1:4178. The studio works locally without an account, external inference provider, or API key. Projects autosave on this device and remain available in the account menu; semantic JSON export is the portable backup. Undo/redo stacks last for the current session; the audit history persists.

## First workflow

1. Use **New / edit project** to enter plot dimensions in feet or metres, or import a rectangular GeoJSON polygon in local metre coordinates.
2. Enter one to three bedrooms and a setback assumption. The brief parser recognizes numeric bedroom counts; other preferences are retained as notes, not silently interpreted as constraints.
3. Explore NSGA-II alternatives, compare room area, glazing ratio and masonry volume, and choose an alternative or Pareto point.
4. Select rooms to rename them. Drag walls with 50 mm snap or enter an explicit signed offset in the inspector. Invalid commands are rejected atomically.
5. Preview and accept furniture/window proposals. Undo, redo and inspect the rationale in Design history.
6. View geometry-derived quantities. Add your own sourced unit rates for the limited priced scope. Export semantic JSON, history or quantities CSV.

## Account service

Account storage uses PostgreSQL, with tenant-scoped queries and optimistic concurrency. Local editing remains separate from account storage; saving to an account is explicit.

```bash
cp .env.example .env
# Set a private local password and matching DATABASE_URL in .env.
docker compose --env-file .env up -d
node --env-file=.env --import tsx apps/api/src/server.ts
```

Keep the studio running in another terminal. The API applies the idempotent initial migration and listens on 127.0.0.1:3018; Vite proxies `/api`. The default allowed browser origin is http://127.0.0.1:4178. Use the account button to register, save and open projects.

For production, deploy behind TLS, configure APP_ORIGIN, set NODE_ENV=production for secure cookies, move migrations into the deployment transaction, and add shared rate limiting, password recovery, email verification, monitoring and backups. This is not a production-hardened hosted service.

## Checks

```bash
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm run benchmark
npm audit
```

Browser tests cover optimization, preview/accept/undo, persistence, autonomy, export and mobile overflow. Domain tests cover runtime validation, geometry fuzzing, command invariants, incremental takeoff and deterministic optimization. API tests cover account ownership and conflicts. A separate PostgreSQL integration script exercises the real adapter when Docker is available.

## Scope and honesty

Implemented: one-storey, one-dwelling, rectangular-site architectural workflow using an actual canonical model. Autonomy levels operate on deterministic suggestions; automatic actions are limited to valid furniture placement. Glazing/floor ratio and ventilation potential are geometric estimates, not simulations. Quantities use wall centre lines with explicit junction limitations. Unit rates start empty.

Not implemented: multi-storey apartments, irregular-site packing, arbitrary raster/PDF reconstruction, IFC exchange, structural design, MEP engineering, statutory compliance, external language/vision inference, collaborative CRDT editing, verified accessibility or full environmental simulation. The architecture preserves those extension points without presenting fake results.

See [Architecture](docs/ARCHITECTURE.md), [building model](docs/BUILDING_MODEL.md), [algorithm decisions](docs/ALGORITHM_DECISIONS.md), and [validation](docs/ENGINEERING_VALIDATION.md). The original GPL license is preserved.

## Product direction and backlog

See the [product workspace](docs/product/README.md) for the research-backed product note, 20-module capability map, 120 proposed user stories, phased release gates and next implementation backlog. Proposed capabilities are distinguished from the working scope above.
