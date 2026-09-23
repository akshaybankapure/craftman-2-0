# License and dependency review

The repository's existing GNU GPL v3 license is retained. No third-party attribution required by dependency licenses is intentionally removed.

Direct production dependencies: React / React DOM (MIT), Three.js (MIT), lucide-react (ISC), Zod (MIT), robust-predicates (Unlicense), pg (MIT). Tooling includes TypeScript (Apache-2.0), Vite/Vitest (MIT), Playwright (Apache-2.0), fast-check (MIT), tsx (MIT). Preserve bundled license notices when distributing code.

The specification's research candidates (pymoo, IfcOpenShell, OR-Tools, OpenSees and learned reconstruction models) are not bundled. Their license, dataset rights and commercial implications must be reviewed before implementation. No copyrighted standards are redistributed.
