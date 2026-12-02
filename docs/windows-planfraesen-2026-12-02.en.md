# Facing: depth, tool and sidebar help

[Deutsch](windows-planfraesen-2026-12-02.md)

Facing: removal depth suggested from stock top minus part top. Enter a custom value at any time; typing switches to Custom value. Automatic restores the suggestion. Saved manual/legacy values are retained. Missing model requires manual input; zero allowance displays a note rather than inventing a cut. Plunge feed is under Tool; empty Approach tab removed. Compact sidebar field help as in Setup. Includes all earlier changes from today. Close app, extract ZIP completely and run Update-starten.cmd. Automated checks passed; user validation pending. Not a complete installer.

Automatic depth uses stock-local model bounds and placement, not the camera or WCS. Reopening recalculates explicitly automatic values; old saved depths without mode remain manual. Existing engine geometry/feed/depth validation remains active, including rejection of zero-depth calculation. No CAD face picking or new machine capability added.

Tests: windows/tests/facing-depth.test.cjs (placement/WCS independence, zero/missing/invalid model, saved manual/legacy preservation); facing-workflow.browser.cjs (3mm allowance from 12mm stock, part top 9mm; own 1.75mm value saved/reopened; automatic 5mm after stock height 14mm; plunge in Tool; no Approach tab; EN labels/help; zero/missing model; no JS exceptions). Catalog parity and inline syntax pass. Runtime calculation kernel unchanged; new end-to-end live toolpath not tested for this UI revision.

HTML SHA256 acbf738202f87dee909cca1ca234926daf39c33cb99f809a2780d6c70afe9c6b.
