# Historical landing page – before cleanup on 2 December 2026

Archived intermediate text with obsolete/conflicting statements. Do not use as current instructions. [Current entry point](../../README.en.md).

# Fertigungsstudio CAM

**2 December 2026:** user positively reviewed the outside-contour update: complete path display, sidebar error cards and Tool-grouped feeds. [Evidence](../windows-aussenkontur-anzeige-2026-12-02.en.md). Full ZIP for distribution prepared at the end-of-session checkpoint.

Outside contour: full path display without 5000-move truncation, sidebar error cards and Tool-grouped feeds prepared; user validation pending. [Details](../windows-aussenkontur-anzeige-2026-12-02.en.md).

Facing with automatic/custom depth, plunge feed under Tool and sidebar help prepared; user validation pending. [Details](../windows-planfraesen-2026-12-02.en.md).

**2 December 2026:** user confirmed compact field help beside the settings sidebar; includes today's setup tab and material-sidebar changes. [Details](../windows-seitliche-hinweise-2026-12-02.en.md). Complete end-of-session package for distribution: extract the ZIP and run the included setup.

Setup now uses the main model without miniature previews; user confirmed. [Details](../windows-teilsetup-direkt-2026-12-01.en.md).

**Install on Windows:** [Complete Windows ZIP 0.3.2](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.2-preview.20261202) for Windows 10/11 x64, with current German/English UI, CAM and STEP. [Installation/test record](../windows-installer-2026-12-01.en.md). Development preview; existing limitations remain.

German/English/Follow Windows selection in Settings confirmed working by the user on 1 December 2026. [Details](../windows-sprache-2026-12-01.en.md).

**Updated test status:** Initial positive feedback is provisional. The user reports further problems; detailed testing and reproduction information are pending. Not finally accepted.

**Current confirmed update (30 November 2026):** Part-setup Z-edge orientation, expanded model picking and corrected STEP edge extraction work according to the user. Rotation/rendering continue after picking. [Details and tests](../windows-step-auswahl-2026-11-30.en.md). Earlier pending/failure notes for these intermediate updates below are historical.

[English documentation index](../README.en.md) · [Current Windows status](../aktueller-entwicklungsstand-2026-11-29.en.md) · [Tasks](../../TASKS.en.md)

**Playback confirmed by the user:** Distance/feed-based motion and speed selection work. [Validation record (English)](../windows-simulation-tempo-2026-11-29.en.md). The revised scale is confirmed in 465c6b3: previous 10 × = new displayed 1 ×, with intermediate steps up to 10 ×. Target-face selection and SpacePilot remain open.

**Contributors welcome:** [Current tasks and known issues](../../TASKS.en.md) cover SpacePilot input, STEP face selection, Windows packaging. Please coordinate in the issue; reproducible models and hardware tests are welcome too.

**Open issue:** Direct target-face selection is not yet reliable according to the user. Edge-based height selection remains available. [Status (English)](../windows-kontur-zielflaechen-2026-11-29.en.md).

**Latest menu test (29 November 2026):** The user confirmed compact contour tabs and optional illustrated field help. [Details (English)](../windows-kontur-feldhilfen-2026-11-29.en.md). Direct STEP target-face selection remains open; the existing STEP height workflow selects a contour edge. SpacePilot navigation remains experimental and deferred.

**Experimental SpacePilot work in progress (29 November 2026):** The driver connects, but the user reports no camera movement. Real hardware navigation is not working as confirmed by the user; further work is deferred at their request. Disabled by default. [Known issue and test limits (English)](../windows-spacepilot-2026-11-29.en.md). The previous user-confirmed application revision is `e8efcbe`.

**Latest Windows update (29 November 2026): path preview and operation tree.** Selecting an operation displays computed paths; a separate pencil button opens editing. Drag-and-drop replaces move arrows. The preview uses full model rendering, and visibility toggles work again. The user confirmed the basic behavior and the visibility fix. [Preview/tree record (English)](../windows-bahnvorschau-baum-2026-11-29.en.md), [visibility fix and current checksum (English)](../windows-bahnsichtbarkeit-2026-11-29.en.md). This supersedes older Windows checksums below.

**Latest Windows update (29 November 2026): tool data in machining strategies.** Facing, contouring, pocketing and drilling use material-specific tool values while preserving editable operation overrides. The user reported initial success; broader practical testing remains open. [Update and validation record (English)](../windows-werkzeugdaten-strategien-2026-11-29.en.md). Its checksum supersedes older Windows checksums below.

**Latest user-confirmed Windows update (29 November 2026): application settings.** The new tile provides persistent theme, accent color, interface scaling, compact tiles and operation-tree width. The user confirmed it works in the installed application. [Update package, current checksum and validation (English)](../windows-einstellungen-2026-11-29.en.md). This version supersedes older Windows checksums below.

**User test confirmed (29 November 2026):** The user tested holder management with STEP import in the installed Windows application and reported that it works. [Validation record and update (English)](../windows-halterverwaltung-2026-11-29.en.md).

**Latest Windows update: holder management and STEP import (29 November 2026).** Create, edit and delete holders, assign them to tools, and import/export STEP originals with an independent rotatable preview. [Update package, persistence and validation (English)](../windows-halterverwaltung-2026-11-29.en.md).

**Latest Windows update (29 November 2026):** Explorer-style tool libraries, with libraries on the left, tools on the right and create/edit/delete actions for both. Positively reviewed by the user. [Update ZIP, source checksum and validation record (English)](../windows-werkzeugbibliotheken-2026-11-29.en.md). This version supersedes the older Windows checksums below.

[Deutsch](../../README.md) · **English**

A proposed community CAM project with a shared core, a standalone application
and optional integration into SolidCraft. Clear workflows and a multilingual
interface are central requirements. Fertigungsstudio is a working name, not
an official SolidCraft project.

**Development status as of 29 November 2026:** Experimental CAM software, not approved for real CNC machining. Read the [current development overview (English)](../aktueller-entwicklungsstand-2026-11-29.en.md) before contributing. It distinguishes the locally tested **CNC PathForge Studio** Windows desktop application from the separate GitHub browser/Rust prototype and identifies what is actually confirmed versus planned. The following older feature descriptions are prototype-specific and may not represent the latest desktop build.

**Updated desktop CAD rendering (29 November 2026):** The user confirmed a clear visual improvement with smoother, depth-tested shading. The complete tested Windows HTML is now byte-identical to [`windows/CNC-PathForge-Studio.html`](../../windows/CNC-PathForge-Studio.html). [Version/checksum and remaining checks (English)](../windows-cad-darstellung-2026-11-29.en.md). Toolpath and contour-selection regressions have not yet been revalidated.

**Confirmed Windows simulation update (29 November 2026):** The user confirmed that the Windows desktop can simulate either the entire setup or an individual operation. Precomputed toolpaths are required for every participating operation. [Versioned test record (English)](../windows-setup-und-einzel-simulation-2026-11-29.en.md). The complete, user-tested Windows **HTML source** is now synchronized as [`windows/CNC-PathForge-Studio.html`](../../windows/CNC-PathForge-Studio.html) (SHA-256 `a85637c18bdf83c333857e1e04b2713fca7265576d9dc811782a76022a650213`). A complete reproducible desktop installer/runtime build remains unverified.

**Windows user test:** Drag-and-drop ordering in the operation tree was confirmed on the user's installation on 29 November 2026. The updated desktop HTML has been verified byte-for-byte against the GitHub source; this is not yet a complete, reproducible installer/runtime build. The `Fertigungsstudio-CAM-Windows-Test` GitHub Actions artifact is a separate Rust preview, not necessarily the user-tested desktop application. [Windows test record](../windows-dragdrop-test-2026-11-29.en.md).

![Fertigungsstudio CAM: German ribbon tiles, operation tree and schematic part preview](../images/fertigungsstudio-preview.jpg)

*Earlier interface concept, 24 November 2026. The current one-row ribbon and left-side operation tree are not yet reflected in this screenshot.*

Open `prototype/fertigungsstudio-kacheln.html` directly in a browser (offline interface prototype, no installation). The German UI now has a single icon ribbon for **File / Setup / Tools / Milling / 3D Milling / Turning / Laser / Simulation / Post**, a left-side operation tree, a large rotatable 3D viewport, and dark/light controls. File includes JSON project save/open and a browser-only exit action.

**Setup** supports stock size, workpiece material, a material library, origin-point selection at stock corners, edges or free XYZ coordinates, and XY-axis rotation/Z reversal. The **tool library** holds milling/turning tool geometry, editable holder associations and material-dependent feed/speed settings with numerical RPM/feed previews. STEP/STL/IGES uploads are currently only filename references, **not imported CAD geometry**. Saved JSON projects are editor data, not real machining programs. In **Simulation**, neutral Rust paths can be filtered by rapid/feed/Z-entry movement with illustrative scaled tool/holder display. No axis transformation, material removal, collision detection or NC output is implemented.

The initial Rust core calculates restricted facing paths for rectangular raw
blocks.
The updated UI has prominent cards for facing, contouring, pocketing and drilling,
which open the corresponding calculation form when served locally by Rust.
When opened as a standalone HTML file, they show only illustrative paths. The prototype's “Rust-Demo” button displays a calculated dataset, and
“Rust-Bahn laden” imports additional Rust-generated JSON paths. For live local
calculation run `cargo run --locked --offline --example preview_server`, open
the printed address and select “Live-Planfräsen”. There is no collision
verification. See
[the core contract and limitations](../core-first-step.md).

**Experimental development branch:** The Rust core additionally calculates
simple rectangular outer contours, pockets and axial drilling with optional
full-clearance retracts between pecks. These operations are connected to the
shared machining plan and are available in the local Rust preview under
**Live-Bearbeitung → Bearbeitungsart**. This is experimental neutral motion,
not machine output. Run `cargo run --locked --offline --example milling_ops`
to inspect motion counts. See [live UI](../live-milling-preview.en.md). [Scope and limitations](../milling-operations.md).

The modular Rust extension in PR #7 introduces machine, tool, setup and
operation records for milling, turning and laser. An explicit adapter validates
a 3-axis facing request and reuses the existing bounded facing planner and tool
library. Turning, laser and 5-axis operations remain **data contracts only**.
See the [architecture document](../ARCHITECTURE.en.md).

**Facing feed-direction control:** Facing now offers one-way climb or conventional passes with a direct XY rapid return only after a safety-Z retract, as well as semicircular zigzag turns at cutting depth. The climb/conventional classification is conditional on M3/M4 and material engagement at the +Y tool edge, not automatically proven for full-width face milling.

**Facing turnaround choice:** The facing editor lets you select continuous semicircular row-to-row turns at cutting depth or the previous safe retract after each row. The Rust path is a bounded chord-error segmented curve, with retracts retained between depth levels. Unchecked clearance outside stock is required.

**Visible real toolpaths:** Calculated Rust facing paths now open in a dedicated high-contrast XY plan view with individual depth layers and a toggle back to the 3D stock. Green marks feed cuts, dashed red rapid traverses, yellow entries. The 2D view uses the actual numeric Rust moves, not schematic mock paths.

**Initial end-to-end facing workflow:** With the local Rust preview server, choose rectangular stock and a flat milling tool from the new studio setup, set depth/stepdown/stepover/clearance and manual or material-derived feeds, then calculate and inspect a **neutral facing path**. Export the path as JSON for numerical inspection, not as NC/G-code. Custom work origins and rotations are still not applied to the path. [Workflow (English)](../facing-workflow.en.md).

There is no CAD import, general machining toolpath calculation, stock-removal or
collision verification, usable NC output, or SolidCraft integration. Do not
use this prototype to control machinery.

## Direction

- One UI-independent CAM core for both application modes.
- An optional CAD integration that leaves CAD-only installations lightweight.
- A clear ribbon, operation tree, large viewport and contextual parameter editor.
- Central application settings and a saved per-user language choice.
- German and English first; additional languages through translation catalogs.
- The core is structured for **3-/5-axis milling, turning and laser cutting**.
  The first implemented calculation is restricted **3-axis facing**.
  Contours, pockets, drilling, turning, laser and simultaneous 5-axis
  toolpaths are not implemented yet.

The intended application language is Rust. HTML/JavaScript is only a design
prototype. The SolidCraft integration route remains to be researched; no
plugin capability or upstream approval is assumed. All design work must be
original or properly licensed, without copied vendor interfaces or assets.

## Join the development

We welcome future collaborators in Rust, interface development, machining,
verification, post processors and translations. See [TASKS.md](../../TASKS.en.md) for
bounded initial work and [CONTRIBUTING.md](../../CONTRIBUTING.md) for the proposed workflow.
No tasks have been assigned yet.

Multilingual requirements are recorded in [docs/multilingual.md](../multilingual.md).
The prototype does not yet use translation catalogs. Machine output, project
data and command identifiers must remain independent of the display language.

## License and participation

The project's own code, documentation and symbols in this package are licensed
under the [Apache License 2.0](../../LICENSE). See [NOTICE](../../NOTICE) for provenance.
The license does not grant trademark rights in the project name or logo.
Material released under Apache 2.0 remains available under those terms; a later
license change cannot revoke those permissions.
No SolidCraft/CamCraft code or earlier Rust patches are bundled.
The [repository](https://github.com/harry3452/Fertigungsstudio-cam) is public.
Browse the [open issues](https://github.com/harry3452/Fertigungsstudio-cam/issues)
and join a task discussion if you would like to contribute.


### Windows simulation edge-quality update (29 November 2026)

The Windows 2.5D material-removal simulation in `windows/CNC-PathForge-Studio.html` now uses higher raster settings: Fast/Normal/High **100/220/320** (previously 80/140/180), with denser path sampling and a higher sample cap. The user tested the corrected Windows updater and confirmed it looks **better, but not perfect**; further visual refinement remains open. The update-marker insertion failure was fixed in the corrected updater. See [current development status (English)](../aktueller-entwicklungsstand-2026-11-29.en.md). A full installer/runtime reproduction from GitHub has not yet been verified.


Playback scale confirmed by the user on 29 November 2026: previous 10 x = new 1 x, intermediate steps up to 10 x. Default and minimum 1 x; selection persists.


Part-setup Z edge orientation prepared; user confirmed. [Details](../windows-teilsetup-z-kante-2026-11-30.en.md).


Expanded model picking and clearer edges prepared following user feedback; user confirmed. [Details](../windows-modellauswahl-2026-11-30.en.md).


Previous expanded-picking update failed the user test. Corrected start/empty-candidate behavior prepared; user confirmed. [Report](../windows-modellauswahl-fix-2026-11-30.en.md).

Model-picking FIX still fails for the user: no edges and subsequent navigation failure. Specific model file and mouse button requested for reproduction; unresolved.


STEP picking/render-loop failure reproduced and corrected; real screen-click and redraw tests pass on both reported local STEP parts. User confirmation pending. [Details](../windows-step-auswahl-2026-11-30.en.md).
