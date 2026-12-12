# PathForge · Post processor development

[Deutsch](README.de.md)

1. Copy a file from `profiles` and give it a unique `name`. Keep `id` as the base dialect.
2. With Node.js installed, open a terminal in this folder. Run `node check.cjs` to check the 15 presets or `node check.cjs --preview profiles/linuxcnc.json` for one preview. No dependencies or network required.
3. In PathForge use **Settings → Post processors → Import → Check profile → Apply**. Import and export JSON only. A preview uses a separate fixture with 6000 rpm, 400 mm/min cutting feed and 100 mm/min plunge feed. A lower profile limit will reject this sample.

## Version 2

- `digits` selects 1 or 2 digits for motion codes. `step` selects a block increment of 1, 5, 10, 20 or 100 where numbering is supported.
- `repeatFeed`, `spindleFirst` and `wrap` are booleans. They control repeated feed words, spindle command order and percent delimiters.
- `end` inside `rules` selects M2 or M30. Estlcam uses eof. Estlcam and TNC lock dialect-specific settings. The top-level start and end fields are ASCII comments only.
- `maxRpm` and `maxFeed` are integers between 0 and 1000000. Zero adds no extra limit. Changing rules makes a profile review-only. Version 1 profiles inherit defaults.
- The check validates data and replays linear XYZ movements for a sample operation and a two-operation setup. It cannot certify machine compatibility. Never run these previews on a machine.

## New dialects

For a completely new language, edit a source checkout. The sample modules in this kit are for offline tests. `mach4-post.js` validates and composes typed events. `post-profiles.js` serializes the events and checks the result with `nc-replay.js`. Unsupported events fail. Keep the public preview lock. Add fixtures to `windows/tests/post-profiles.test.cjs` and synchronize the embedded modules in the application before packaging. Native arcs, canned cycles, machine macros, turning and laser are outside this XYZ adapter.
