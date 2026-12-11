# Current status

[Deutsch](STATUS.md) · Source snapshot: **11 December 2026**

Public Windows/Linux download packages remain at **0.3.9, published 8 December 2026**. Current source includes additional changes; no new public installation package has been published for them. Public NC export stays locked. [Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.9-preview.20261208) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.9-linux-preview.20261208).

## Confirmed development status

- Toolbar dropdowns open on hover; user confirmed working on 11 December 2026. Direct commands remain click-only. [Details](menu-hover-2026-12-11.en.md).
- Facing, outside contours, pockets with/without islands and most finishing operations run in the combined project according to the user. Code display was still unresolved in that test.
- Pocket paths clear large regions before narrow gaps; checked links, helix/ramp/vertical entry and keep-tool-down option available. [Pocket paths](pocket-fronts-2026-12-11.en.md).
- Model edge chains, bridges across open pockets, model-based heights, STEP floor matching and chamfer protection corrected. User confirmed floor selection, pocket→partial contour→full outside-contour workflow and two-button panning. [Geometry](pocket-floor-match-2026-12-11.en.md) · [Chamfers/navigation](pocket-chamfer-pan-2026-12-11.en.md).
- Unified setup/strategy completion, compact icon tabs, side help, error-field navigation and local diagnostics.

## Persistence and validation

Saving reports operation/path counts and missing current paths, verifies complete contents and exposes failures. Additional drilling/2D/3D toolpaths and turning previews restore. Automated round trips for 26 additional strategy types, milling sources+finishing, STEP data and write failure/cancellation passed. **User acceptance of complete save/reopen remains pending**; the supplied file contained only two operations. [Details](project-save-2026-12-11.en.md).

64 numerical JavaScript suites plus syntax and exact module embeds checked. Relevant browser/updater evidence is in linked reports. Windows/POSIX-GitBash test updates checked in isolation; native Linux acceptance of new changes remains pending. Historical installer evidence refers to 0.3.9. [Release evidence](release-0.3.9-2026-12-08.en.md).

## Open

No machine approval. Collision checking remains limited; no complete 5-axis/laser/thread NC or exact general residual-stock model. Finer simulation contours and faster path generation are deferred. SpacePilot navigation, turning-tool illustrations, further model/geometry checks and full CAM/STEP source rebuild remain open.

[Current image](images/cnc-pathforge-studio-2026-12-11.jpg) · [Tasks](../TASKS.en.md) · [Detailed reports](archive/README.en.md)
