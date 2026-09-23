# Threat model

Assets: private project geometry, design rationale, account credentials, session tokens and licensed standards (future).

Trust boundaries: browser → JSON API → PostgreSQL; untrusted JSON import → schema → geometry validation; suggestion → revision/policy check → command validation; renderer consumes semantics only.

Tenant substitution is mitigated by owner_id filters on reads and conditional writes. Revision conflicts return 409. Malformed geometry, duplicate IDs and unattached openings are rejected before persistence. Cross-origin browser requests fail origin checks; session cookies use strict same-site policy. Replayed stale proposals fail even after undo. External document prompt injection cannot execute commands because no inference provider or document parser is enabled.

Remaining risks: localStorage access by device users or future same-origin scripts; client-authored audit history; single-process rate limiting; account enumeration and login timing; missing recovery/verification; incomplete geometric accessibility checks. Those boundaries are explicit and must be addressed before commercial hosted use.
