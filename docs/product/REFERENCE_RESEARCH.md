# Reference research and evidence ledger

Research date: 2026-09-23. Only official product pages and vendor documentation were used for capability observations. No paid product was independently benchmarked, and no pricing comparison or market-leadership ranking was performed.

**Evidence labels:** documented workflow = specific official instructions; vendor claim = stated on a product page; historical reference = older documentation whose current packaging is unconfirmed; proposal = Craftman's original interpretation. A vendor's accuracy, speed or compliance language is not independently established evidence.

## Finch 3D

**F01 — Vendor claim.** Finch's product page describes a reusable plan library, firm rules, generated unit mixes and floor plans, linked-unit updates and BIM handoff. This supports studying reuse and generation as one workflow; it does not prove universal code compliance or lossless export. [Product](https://www.finch3d.com/product).

**F02 — Documented workflow.** The unit-mix guide describes a circulation core, corridor access, generation within selected floor-plate sections, unit-range feedback and subsequent direct editing. [Generate unit mix around circulation](https://docs.finch3d.com/docs/projects-and-variants/story-editor/generate-unit-mix-around-circulation).

**F03 — Documented workflow.** The unit-plan tutorial describes room graph rules and mirrored/synchronized units. [Generating unit plans](https://docs.finch3d.com/courses/finch-101/finch-101-generating-unit-plans).

**Craftman proposal:** add typed unit families, graph constraints, selected-region generation and instance override previews. Validate every adapted instance against its current host geometry and rule versions. Do not equate a reused plan with an approved plan. Mapped modules: BRF, LAY, LIB, AIX.

## TestFit

**T01 — Vendor claim.** TestFit connects site layouts, development alternatives, takeoffs, deal evaluation and exports. Its homepage explicitly spans several property typologies. [Platform](https://www.testfit.io/).

**T02 — Vendor claim.** Site Solver describes parcel inputs, exclusion areas, topography, earthwork, zoning parameters, unit presets, scenario filters and linked deal assumptions. Some data descriptions are explicitly US-specific. [Site Solver](https://www.testfit.io/product/site-solver).

**Craftman proposal:** create a scenario-bound feasibility ledger, separate site geometry from opportunities in the acquisition pipeline, and show data coverage by location. Price earthworks only when terrain quality and unit rates are known. Parking, loading and emergency access need testable geometry. Treat deal modeling as transparent scenario arithmetic, not a guarantee of investment outcomes. Mapped modules: PORT, SITE, MAS, FIN, QTO.

## Architechtures

**AR01 — Vendor claim with availability caveat.** The official page describes room/typology area bounds, online geometric iteration, project data and XLSX/DXF/IFC downloads, plus configurable presets and quantities. The same page describes some multi-editor/chat features as forthcoming while documenting copy-based sharing. [Official overview](https://architechtures.com/en).

**Craftman proposal:** keep a live requirement-versus-achieved schedule and explicitly distinguish copied scenarios from concurrent shared editing. Offer minimum and maximum area constraints before expanding generation. Reports should preserve area definitions, rate provenance and the chosen model revision. Do not repeat the page's absolute error-free or compliance language as a verified engineering guarantee. Mapped modules: BRF, LAY, QTO, COL, DOC.

## Autodesk Forma Site Design

**FO01 — Vendor claim.** The feature page lists site context, terrain tools, massing, parking, floor/unit editing, proposal comparison and environmental analyses. It distinguishes rapid predictions from detailed analysis for some methods, and lists multiple export paths. Availability and beta labels should be checked during actual integration evaluation. [Product details](https://www.autodesk.com/products/forma/product-details).

**FO02 — Documented workflow.** Autodesk's getting-started guide describes site creation, context-data ordering, units and site limits; contextual data availability varies by country. [Getting started](https://help.autodesk.com/cloudhelp/ENU/Forma-SD-Get-Started/files/Getting_Started_SD.html).

**FO03 — Documented learning scope.** The official learning collection covers analysis, comparisons, permissions and Revit/Rhino interoperability. [Learning collection](https://app.learn-one.autodesk.com/learn/ondemand/collection/get-started-with-forma).

**Craftman proposal:** bind each overlay to method, input geometry, climate/context source and fidelity. Compare only compatible analyses and show stale or unavailable results. Use map context as contextual evidence, not a replacement for a survey. Mapped modules: SITE, MAS, ENV, COL, DOC.

## Maket

**MK01 — Vendor claim with explicit boundary.** Maket describes starting with a generated plan, an existing image/PDF or a blank canvas, then editing and visualizing residential concepts. Its FAQ says professional review is needed before construction or permitting. [Official home and FAQ](https://www.maket.ai/).

**MK02 — Documented guide.** Maket's usage guide describes a home-design workflow and exported outputs. No affordability ranking is inferred from its published plan prices. [How to use Maket](https://www.maket.ai/blog/how-to-use-maket).

**Craftman proposal:** simplify the first-run brief, support progressive editing, and make imported-plan scale confirmation unavoidable before dimensional use. Keep illustrative style exploration distinct from semantic and engineering changes. Mapped modules: BRF, EDT, AIX, DOC.

## Snaptrude

**SN01 — Vendor claim.** Snaptrude describes brief/RFP intake, linked program tables, 2D/3D editing, mass-to-BIM conversion, object libraries, presentations, collaboration and Revit/Rhino exchange. Its export and security statements require separate verification in a pilot. [Official product overview](https://www.snaptrude.com/).

**Craftman proposal:** make schedules editable views of the program, support reversible semantic conversion from massing, and bind presentation frames to chosen snapshots. A requested table edit becomes a validated operation with a visible spatial diff. A presentation can be pinned or live, with the distinction visible. Mapped modules: BRF, MAS, EDT, LIB, COL, DOC.

## Hypar

**HY01 — Current documented workflow.** Hypar's current documentation emphasizes space planning from a program and site, target-versus-placed metrics, equipment counts, design options, collaboration and handoff. The page identifies a September 2026 verification version. [Current documentation](https://docs.hypar.io/).

**HY02 — Historical/reference workflow.** Separate official documentation describes composable design functions. It is useful architectural background, but current commercial packaging and API availability need confirmation. [Making Hypar functions](https://docs.hypar.io/3971e126b9ab4f5cb808023b6f386916).

**Craftman proposal:** start with bounded, versioned automation recipes behind typed inputs and outputs. Sandbox computation, declare permissions and limits, and retain reproducibility receipts. Do not expose arbitrary script execution in the main editor. Mapped modules: BRF, LIB, EXT.

## Cross-reference decisions

| Pattern                        | Evidence              | Craftman interpretation                       | Proof required before a claim                |
| ------------------------------ | --------------------- | --------------------------------------------- | -------------------------------------------- |
| Reusable planning knowledge    | F01–F03               | Versioned unit families and instance deltas   | Adaptation and override regression fixtures  |
| Deal linked to physical scheme | T01–T02               | Scenario-bound quantities and assumptions     | Reconciled schedules and arithmetic fixtures |
| Live requirements              | AR01, SN01, HY01      | Program and model reconciliation              | No hidden edits or unclassified area         |
| Early environmental comparison | FO01–FO03             | Receipts, fidelity labels and comparable runs | Validated method-specific benchmarks         |
| Accessible starting point      | MK01–MK02             | Guided brief and calibrated imports           | First-run usability and rejection-path tests |
| Connected handoff              | F01, AR01, SN01, HY01 | Export manifest with omissions and GUID map   | Cross-tool import and round-trip fixtures    |
| Repeatable automation          | HY02                  | Typed recipes with bounded execution          | Isolation, replay and permission tests       |

The observations above are deliberately narrow. Every acceptance criterion elsewhere in this folder is a Craftman requirement, not a claim that a referenced product implements it. Verify vendor availability, export fidelity, service terms and licensing again when evaluating a connector. No vendor account, subscription or integration has been created by this research.
