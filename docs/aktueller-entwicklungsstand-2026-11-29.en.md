# CNC PathForge Studio: current development status

**Confirmed 1 December 2026:** direct model setup without miniatures, including free work-origin picking. [Details](windows-teilsetup-direkt-2026-12-01.en.md).

**1 December 2026: language settings confirmed.** German/English/Follow Windows works according to the user. 611 catalog keys; rare legacy messages may remain German. [Details](windows-sprache-2026-12-01.en.md). Current HTML SHA256 c42a299bef9c888aa455d1e488c40f2b6f691a735375827431eb351e2a9bc2cd. Earlier provisional Z/picking tests remain separate.

**Current test status:** Initial feedback is provisional; additional user-reported problems await detailed reproduction. Not finally accepted.


**30 November 2026, user-confirmed follow-up:** Part-setup Z orientation and expanded picking with corrected STEP edge extraction. Current HTML SHA256 b1bc4a88256da79a51e43974fb20a03334888ccf769fa3ae1f6a70e09c7890b4. [Details](windows-step-auswahl-2026-11-30.en.md). Older version identifiers below describe previous builds; target-face issue #22 and SpacePilot #21 remain open.

Updated 29 November 2026. Latest confirmed Windows code is commit 465c6b3: distance/feed-based playback with the revised 1-10 x display scale. Current bundled HTML SHA-256: 32726536f3038fb6cb574cd6dafb52cb70094bec88d4069ee69cb0db96813010. Historical hashes in older reports identify their respective snapshots, not the current application.

## Source layout and builds

windows/CNC-PathForge-Studio.html is the leading desktop UI. Editable additions in windows/modules must also be embedded into that HTML. windows/assets contains branding/icons. windows/updates contains version-specific payloads, manifests and checksum-checked update scripts. Those ZIPs update a matching installation; they are not full installers or backups of user libraries.

prototype/ is an older separate browser/Rust preview; crates/cam-core is the Rust core. GitHub Actions rust.yml and Fertigungsstudio-CAM-Windows-Test artifacts do not by themselves reproduce the user's current Windows installation. Complete clean-checkout runtime/installer reproduction remains issue #24. Backend/STEP/Open-CASCADE sources, versions, licenses and packaging need a documented build chain; copying existing installed binaries is not proof.

## Confirmed and provisional functionality

| Area | Evidence and limits |
| --- | --- |
| STEP/STL, stock and origin | Local desktop import/model placement and G54-G59 display developed; broader geometry validation remains necessary |
| Tool libraries | Explorer-style library/content layout, editing and persistence; user liked the new view |
| Holders | Shared holders and real STEP import confirmed by user; metadata export does not include original STEP bytes |
| Preferences | Theme, scale, accent, tree width and tile density confirmed; field-help toggle persists |
| Strategy cutting data | Material-profile transfer and editable overrides initially confirmed; further practical tests remain |
| Tree/preview | Row selects paused path, pencil edits, drag/drop reorders; model display and visibility fixes confirmed |
| Setup/single simulation | Calculated current paths play individually or in tree order; missing/stale paths reject playback |
| Playback timing | Segmentation-independent length/feed timing, time slider, exact material position and saved speed confirmed |
| Material display | 2.5D height grid looks better, still imperfect; not exact volumetric verification |
| Contour dialogs | Compact Tool/Geometry/Heights/Paths/Entry tabs and graphical hover/focus help confirmed |
| Target faces | Developer fixture passes, user's part remains unreliable; open #22 |
| SpacePilot | Connects but no real camera movement; open/deferred #21 |

Basic facing/contour paths exist; pocket geometry, entry/exit, allowances, Z references and broader CAD cases still need independent validation. Turning, laser and 3+2/5-axis remain future scope, not validated machining features.

## Playback details

Former 10 x is displayed as new 1 x, default/minimum. Steps are 1/1.5/2/2.5/3/4/5/6/7.5/10 x, corresponding to actual feed multipliers 10-100. Speed never rewrites machining feed values. Missing feeds use documented preview fallbacks; acceleration is not modeled. See the English playback report for API semantics and tests.

The material quality change uses grids Fast/Normal/High 100/220/320, configurable maximum 360, up to 12 million sampling points and sampling factor 0.35. User feedback: better, not perfect. Greater time/memory use is possible. The corrected marker insertion is recorded in commit 3a1846f.

## Updating and verification

Close the installed app, unpack the appropriate ZIP separately and run its included CMD launcher (names vary by historical package). It finds LOCALAPPDATA Programs/Fertigungsstudio CAM/Quellcode/fertigungsstudio-oberflaeche.html, verifies expected SHA-256, backs up and checks the replacement. Do not replace current desktop HTML with the smaller prototype.

Developer syntax/numerical/browser tests and actual user confirmation are recorded separately. A simple fixture does not validate all user parts. Keep pending features open until their real acceptance evidence exists. Preserving operation order in preview does not validate future NC output.

## Open work and contributions

See TASKS.en.md and issues #21 (SpacePilot), #22 (STEP planes), #24 (reproducible Windows build). Existing #1-4 cover milestone scope, optional SolidCraft research, multilingual UI and interface refinement. Help with fixtures, reproducible reports, reviews, hardware and translations is welcome.

The project is independent and Apache-2.0 licensed under LICENSE/NOTICE. No approved postprocessor, full collision/kinematics validation or productive machine-operation approval is provided. The intended multilingual interface is separate work; English documentation does not claim an already working full UI language switch.

[Deutsch: dated original](aktueller-entwicklungsstand-2026-11-29.md) · [English documentation index](README.en.md)

## Historical version identifiers

These belong to the dated report, not necessarily the current source. Base/result labels and exact archive names are retained in the linked original.

- `f2981f2ba3caeda95597d4d0a9ed6c54a5a882caaf1398f5d44c3a4a19ddaed5`
- `a85637c18bdf83c333857e1e04b2713fca7265576d9dc811782a76022a650213`


1 December 2026: complete installer with current UI/CAM/STEP and offline WebView2 built and tested in isolation. [Details](windows-installer-2026-12-01.en.md). #24 remains for the full legacy source build chain.
