# Research questions, decisions and risks

Status: planning register. Owners below are roles to assign, not named people or existing staffing commitments. Resolve consequential choices through observed workflows, representative fixtures and written decisions.

## Working decisions

| ID  | Decision                                                      | Reason                                                                       | Revisit when                                                         |
| --- | ------------------------------------------------------------- | ---------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| D01 | Begin with residential feasibility                            | Builds directly on existing semantics and connects architect/developer needs | Pilot evidence identifies a stronger repeatable initial workflow     |
| D02 | Use one semantic backbone and explicit capability packs       | Common identity is reusable; domain rules and validation differ              | A pack requires a genuinely incompatible representation              |
| D03 | Keep direct editing and bounded proposals together            | Users need precise control and understandable automation                     | Observation identifies a simpler interaction with equivalent control |
| D04 | Separate snapshot identity from live editing                  | Comparisons, reviews and exports need stable scope                           | A tested alternative provides equal durability and traceability      |
| D05 | Expose missing inputs and stale results                       | Plausible incomplete outputs undermine decisions                             | Never waive the underlying evidence requirement                      |
| D06 | Keep the current monorepo and add workers selectively         | Avoid infrastructure ahead of measured workload                              | Isolation, deployment or ownership requirements justify extraction   |
| D07 | Prefer verified exchange subsets over nominal format coverage | Receiving-tool usability matters more than a download button                 | Independent fixtures prove wider supported scope                     |
| D08 | Treat research as inspiration, not feature parity             | Official claims do not establish independent performance                     | Hands-on evaluation provides licensed, reproducible evidence         |

## Open decisions

| ID  | Question                                                      | Evidence needed                                                                   | Decision owner                     | Needed before                       |
| --- | ------------------------------------------------------------- | --------------------------------------------------------------------------------- | ---------------------------------- | ----------------------------------- |
| O01 | Which initial geographic market and jurisdiction?             | Customer pipeline, available authoritative sources, terrain/context/rate coverage | Product + domain lead              | Regional claims and regulation pack |
| O02 | What exact multifamily scale and topology?                    | Permitted project corpus, solver limits and pilot expectations                    | Architecture + geometry lead       | R2 capability manifest              |
| O03 | Which area and quantity measurement standards?                | Applicable practice requirements and source rights                                | Architect + quantity surveyor      | Economic comparisons                |
| O04 | Which geometry kernel and packing approach?                   | Degenerate fixtures, benchmark, deployment and license evaluation                 | Geometry lead                      | General polygon solver              |
| O05 | How should personal/local projects become organization-owned? | Migration and consent workflow, offline requirements                              | Platform + product                 | R1 ownership migration              |
| O06 | Which shared editing operations can merge safely?             | Command-conflict corpus and observed collaboration                                | Platform + design                  | Concurrent editing claims           |
| O07 | Which IFC schema/subset and receiving tools?                  | Consultant exchange samples and independent readers                               | BIM lead                           | R3 connector promise                |
| O08 | Which environmental methods are useful enough first?          | Customer decisions, data availability and validation cost                         | Environmental lead                 | Simulation service selection        |
| O09 | Which inference provider, data region and retention policy?   | Customer requirements, credentials process, cost and evaluation results           | Platform + administrator           | Any external inference execution    |
| O10 | Which source content may be stored and retrieved?             | Publisher terms, organizational rights and deployment policy                      | Standards curator + legal reviewer | Regulation ingestion                |
| O11 | What plan, compute and storage limits are sustainable?        | Metering, support cost and willingness-to-pay interviews                          | Commercial + operations            | Published pricing                   |
| O12 | Which construction/FM system owns each shared record?         | Pilot integration agreement and conflict policy                                   | Delivery + asset lead              | R5 sync workflows                   |

Geography is deliberately unresolved. The user's location, a currency default or a reference product's data coverage must not silently select the project's governing jurisdiction.

## Risk register

| Risk                                    | Observable trigger                                               | Mitigation and release response                                             | Owner                 |
| --------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------- |
| Scope expansion outpaces trust          | Many visible modules with incomplete core journeys               | Gate capabilities; fund the feasibility loop before unrelated surfaces      | Product               |
| Geometry instability                    | Self-intersections, opening-host loss or unreproducible failures | Robust invariants, topology fixtures, atomic rejection and limited envelope | Geometry              |
| Infeasible briefs disguised as layouts  | Hidden relaxation or unreported unmet target                     | Hard/soft separation and explicit infeasibility/search-limit reports        | Optimization          |
| Data loss during upgrades               | Saved payload cannot round-trip or restore                       | Recoverable originals, migration fixtures and restore drills                | Platform              |
| Tenant or review-scope exposure         | Hidden fields retrievable by API/artifact link                   | Resource-wide authorization matrix and revocation tests                     | Security/platform     |
| Overstated engineering confidence       | Proxy or unreviewed result labeled verified                      | Fidelity and scope fields; domain gates and report checks                   | Domain lead           |
| Incorrect commercial comparison         | Geometry and economic revisions differ                           | Snapshot-bound assumptions, receipts and stale-state prevention             | Cost/finance          |
| Unlicensed or outdated standards        | Source rights/adoption cannot be demonstrated                    | Registry, source lifecycle and restricted activation                        | Standards curator     |
| Nominal exchange fails in practice      | Consultant redraws core supported objects                        | Independent reader fixtures and honest loss manifests                       | BIM                   |
| Unbounded service spend                 | Repeated jobs or fallback providers exceed budget                | Preflight, quotas, cancellation, bounded retry and metering                 | Operations            |
| Imported content controls automation    | A drawing note changes tool permissions                          | Treat extracted content as data; adversarial tests and scoped tools         | Intelligence/platform |
| Customer data reused without permission | Raw models appear in telemetry or shared fixtures                | Minimize collection, record consent and use synthetic data                  | Research/data steward |
| Handover identity breaks                | Installed asset cannot trace to issued design                    | Explicit substitution and predecessor mapping                               | Delivery/asset        |

## Discovery work packages

### W01 — Follow one development decision

Observe a developer and architect from accepted brief through a meaningful revision. Record tools, source artifacts, unit/area definitions, constraints, decisions and reconstruction points. Deliver a redacted journey map and an evidence-backed priority order for J1. Do not treat interview enthusiasm as observed task completion.

### W02 — Establish the feasibility fixture corpus

Collect permitted examples that include ordinary success, near-feasible failure and known difficult geometry. Record survey confidence, typology, storeys, unit mix, circulation, parking assumptions and expected measurements. Keep a withheld evaluation set to reduce overfitting the solver to demonstration plans.

### W03 — Validate the comparison/report concept

Use original wireframes based on the [information architecture](INFORMATION_ARCHITECTURE.md). Ask users to explain which scenario they would choose and why. Check whether they notice missing inputs, area definitions and stale analyses without prompting. Deliver observed misunderstandings and revised interaction requirements.

### W04 — Prove a consultant exchange

Agree a small supported schema and export model with a receiving consultant. Measure preserved identity, dimensions, properties, manual correction and missing content. Deliver an exchange manifest, discrepancy report and decision on supported claims. Obtain permission before redistributing received files.

### W05 — Evaluate commercial and operational feasibility

Measure compute and support cost per completed workflow, discuss concrete paid-pilot terms, and identify administrative requirements. Deliver packaging hypotheses with evidence and gaps. Do not publish time-saving or financial-return claims without a defensible measurement basis.

## Change control for this folder

When scope changes, update the product note, capability map, affected stories and release allocation together. Keep stable IDs and record supersession rather than silently deleting accepted intent. When work ships, add implementation and validation links and update the baseline; do not mark the entire six-story module complete because one feature exists.

Review vendor references again before evaluating an integration or publishing a comparative claim. Official source pages can change, and several descriptions are marketing claims or historically scoped documentation. The dated research ledger is a starting point, not permanent proof of availability.
