# Distance/feed-based playback and revised speed scale

Developer and user tests passed on 29 November 2026. Playback commit a97662a; revised scale 465c6b3. Former 10 x is new displayed 1 x. Choices: 1, 1.5, 2, 2.5, 3, 4, 5, 6, 7.5 and 10 x. Default/minimum 1 x equals 10 times feed-based preview; maximum equals 100 times. cpf-playback-speed-v2 stores the choice. getState().speed is the actual multiplier; displaySpeed is speed/10.

Previously fixed 20-second animation allocated equal time per move, so one long straight rushed while segmented curves crawled. Embedded playback-timing.js/control.js now use length * 60 / feed in mm/min, cached cumulative times and binary position search. Exact fractional move-index progress still drives geometry/material; sliders/clock use elapsed time. seek retains index semantics, seekTime uses time; pause/stop/exact steps remain.

Setup moves retain operation feeds. Missing display values fall back to cutting 600, plunge 180 or available cutting feed, rapid 1800 mm/min. Zero-length moves add no delay. No acceleration model or verified machine cycle time is implied. Coordinates and stored strategy feeds are unchanged. Material percentage follows time; removal follows exact tool position.

Tests compare a 100 mm straight with 1000 subdivisions, polygonal arcs, motion/operation feeds, zero/invalid inputs, immutability and 100,000 moves. Browser checks cover distance/time equality, speed, pause/steps/seeking, material position, setup transfers and persistence. All 35 scripts passed syntax and updater copy/backup/repeat passed without uncaught errors.

Current package: windows/updates/simulation-temposkala-2026-11-29. Base 218619b23e38bd3b64b3c69e50a9283f78225ac18c118cc5e920ddcb8ec0d744; result 32726536f3038fb6cb574cd6dafb52cb70094bec88d4069ee69cb0db96813010. Older simulation-tempo package is historical. Tests: windows/tests/playback-timing.*. Issue #23 is completed; planes/SpacePilot remain open.

[Deutsch: dated original](windows-simulation-tempo-2026-11-29.md) · [English documentation index](README.en.md)

## Historical version identifiers

These belong to the dated report, not necessarily the current source. Base/result labels and exact archive names are retained in the linked original.

- `18d15de950f5240830373b1814177abf48219f5d0ebf609356c1d789486e5a5f`
- `218619b23e38bd3b64b3c69e50a9283f78225ac18c118cc5e920ddcb8ec0d744`
