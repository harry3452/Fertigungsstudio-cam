# Compact sidebar field help

**User confirmed on 2 December 2026:** sidebar help position and size match the requested presentation. Automated developer checks are documented separately.

[Deutsch](windows-seitliche-hinweise-2026-12-02.md)

Compact help appears beside the left settings sidebar. Hover a field or info icon; click to pin. Escape closes help. Contour illustrations are retained at smaller size. Adds stock/Z-alignment/work-origin field explanations. The Settings help switch remains respected, including an existing Off preference. Includes all earlier setup changes from today. Close app, extract ZIP completely and run Update-starten.cmd. DE/EN browser checks pass; sidebar help confirmed by the user. Not a complete installer.

Diagnosis: contour help could still be opened on the developer build; complete disappearance was not reproduced. Setup previously had no field help. This revision makes modeless popup placement independent of the scrolling dialog and adds setup help, while preserving the explicit disabled preference.

Tests: windows/tests/field-help-sidebar.browser.cjs: actual pointer hover, position beside sidebar, width <=280px, DE/EN, unchanged project, Settings off/on, illustration height <=89px, Escape retains editor. Catalog parity passed.

HTML SHA256 35897bb22843127fcaaef4f9a5f7922c429c96de271e1b0549ea94baa92c1d18.
