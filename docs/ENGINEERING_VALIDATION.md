# Validation and capability status

The deliverable is an architectural concept slice, not verified engineering software.

| Capability                           | State                          | Evidence / limit                                                                         |
| ------------------------------------ | ------------------------------ | ---------------------------------------------------------------------------------------- |
| Semantic model and command execution | Implemented                    | Runtime schemas; atomic rejection; stale revision tests; undo invariants                 |
| Rectangular layout feasibility       | Implemented for bounded family | Site, minimum dimensions, wall topology, connected door graph                            |
| Multi-objective alternatives         | Implemented                    | Seeded NSGA-II, non-dominance and reproducibility regression tests                       |
| Quantity takeoff                     | Preliminary                    | Algebraic formulas, host-specific cache invalidation test; junction corrections excluded |
| Furniture                            | Concept proposal               | Containment and non-overlap; door swing and accessible circulation still need review     |
| Daylight / ventilation               | Estimated geometric indicators | No illuminance, annual climate or airflow simulation                                     |
| Structure, MEP, statutory compliance | Not implemented                | ENGINEER_REVIEW_REQUIRED for future derived models                                       |
| IFC / raster reconstruction          | Not implemented                | Semantic JSON exchange only                                                              |

No VERIFIED or APPROVED engineering output is generated. Room minimums and setbacks are user design requirements, not sourced statutory thresholds. Numerical benchmark suites for FEM, fluid flow and code clauses must precede enabling those capabilities.

## Verification record — 2026-09-23

- Production build and strict TypeScript check pass.
- 24 domain/API tests pass, including 280 seeded property-test cases.
- Five browser scenarios pass: optimization/editing/undo/persistence; automatic furniture policy; mobile overflow; export; and fresh project/import/local project recovery.
- Real PostgreSQL integration passes: idempotent migration, storage, tenant isolation, concurrent revision conflict and session lifecycle.
- Live browser account workflow passes: register, save, sign out, sign in and reload. The temporary verification account was removed afterward.
- Dependency audit reports zero vulnerabilities at verification time.
- Formatting and whitespace checks pass. Generated build and browser artifacts and local credentials are excluded from version control.
