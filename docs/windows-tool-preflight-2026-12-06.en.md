# Tool and holder dimensional checks

[Deutsch](windows-tool-preflight-2026-12-06.md)

Before NC: positive cutting/shank diameter, cutting/overall length and explicit stickout (tool tip to holder bottom). No estimate for existing tools: enter stickout in the tool editor, then recalculate. Stickout must be at least cutting length and strictly less than overall length, leaving clamping length. Maximum feed depth measured conservatively from stock top must fit cutting length and remain below stickout. This can reject jobs with already cleared stock; rest-stock-aware reach is not implemented.

Assigned holders need valid diameter/length; a missing assignment is explicitly reported as unchecked. No shape/STEP collision checking. Simulation uses entered stickout for holder placement; a schematic fallback remains when unknown. Tool/holder changes invalidate live and saved path signatures. Older path caches require recalculation (engine revision); project/library data remains intact.

32 numerical JS suites passed. Browser: real CAM/simulation/NC, saved paths, changed holder/stickout invalidation, editor field/save. Inline scripts/canonical modules/DE-EN catalogs and isolated updater backup checked. User acceptance pending. Public installer remains 0.3.6.
