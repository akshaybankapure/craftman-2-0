# Canonical building model

Schema version 1 uses metre-based local coordinates. Site is an ordered rectangular polygon; world latitude/longitude is not interchangeable with local metres. ProjectSchema is the runtime boundary for storage/import/API and CommandSchema guards edits.

Entities have immutable string identifiers, revision, validation state, storey ID where applicable and provenance. Rooms store rectangles and semantic function. Walls store reference-line endpoints, thickness, height, room adjacency, material and unassessed structural role. Openings are hosted by wall ID with distance-along-host, sill and dimensions. Furniture has a room, dimensions and clearance envelope. All are independent of SVG and Three.js.

Walls are reconstructed from the partition topology, splitting edges and deduplicating shared segments. Validation checks complete room perimeters, on-boundary walls, duplicate solids, clearance minima, site containment, room non-overlap, opening placement and door-graph connectivity.

Commands never partially apply. The command bus clones, applies, validates, then swaps project state. Rejected commands produce no revision. Successful edits increment the project revision; undo/redo also increment it to prevent an old proposal from becoming valid again. Revision comparison is monotonic within a project session; server compare-and-swap resolves concurrent saves.

Event history stores actor, reason, source/result revision context, affected IDs and invalidated domains. The current slice records client rationale; it is not a cryptographically tamper-evident engineering signoff log. Existing validation states never imply that a licensed reviewer approved a generated concept.
