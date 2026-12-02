# Historical task list

Not the current work plan. [Current tasks](../../TASKS.en.md).

# Tasks and known issues

Updated 29 November 2026. Coordinate in the corresponding issue before starting. Actual user/device tests are distinct from browser tests and simple developer fixtures.

| Task | Current status | Help needed |
| --- | --- | --- |
| [#21 SpacePilot connects without navigation](https://github.com/harry3452/Fertigungsstudio-cam/issues/21) | Confirmed failure, deferred by owner; contributions welcome | Windows COM/TDxInput, real device, focus and camera redraw |
| [#22 Unreliable STEP target-face/plane selection](https://github.com/harry3452/Fertigungsstudio-cam/issues/22) | Simple fixture passes, actual user part unreliable | Open CASCADE, face picking, shareable regression geometry |
| [#24 Reproducible current Windows build](https://github.com/harry3452/Fertigungsstudio-cam/issues/24) | Full setup and source-built host available; complete legacy CAM/STEP source rebuild remains open | Windows packaging, Rust, Python/Open CASCADE, CI |

Completed: [#23 uniform distance/feed playback](https://github.com/harry3452/Fertigungsstudio-cam/issues/23), confirmed by developer and user tests. The requested speed-label follow-up is also confirmed in 465c6b3: previous 10 x = new 1 x.

Existing planning: [#1 milestone scope](https://github.com/harry3452/Fertigungsstudio-cam/issues/1), [#2 optional SolidCraft research](https://github.com/harry3452/Fertigungsstudio-cam/issues/2), [#3 multilingual foundation](https://github.com/harry3452/Fertigungsstudio-cam/issues/3), [#4 UI refinement](https://github.com/harry3452/Fertigungsstudio-cam/issues/4). These are historical planning issues; read current sources before assuming their old scope describes today's desktop.

Start with [current development status](../aktueller-entwicklungsstand-2026-11-29.en.md). windows/CNC-PathForge-Studio.html is the leading desktop source; prototype/ and its CI artifacts are separate older work. Reports, shareable fixtures, device tests, reviews and translations help as well as patches. Do not publish private customer/device data unnecessary for reproduction.

The original planning table remains in [TASKS.md](../../TASKS.md), already in English. It describes proposed scope/dependencies, not present feature claims or delivery dates. Agree on contracts before parallel contributor work. The existing private Mach4 post is deferred, not bundled or assumed compatible. [Contributing](../../CONTRIBUTING.md).

- 30 November 2026: part-setup Z orientation, expanded picking and STEP edge correction confirmed by the user. [Evidence](../windows-step-auswahl-2026-11-30.en.md). Target-face issue #22 remains separate and open.

1 December 2026: DE/EN settings language selection confirmed by the user; [report](../windows-sprache-2026-12-01.en.md). #3 remains open for remaining legacy messages, plural rules and localization completion.
