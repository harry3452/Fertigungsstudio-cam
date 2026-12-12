# Strategy timings · 2026-12-13

Windows, Node v24.22.1, local planning against 00701f1. Excludes import, rendering and NC output. All nine serialized results had matching SHA-256 hashes.

| Case | Moves | Before (ms) | After (ms) |
|---|---:|---:|---:|
| pocket-0 | 3840 | 1573 | 508 |
| pocket-1 | 4962 | 1002 | 514 |
| 3d-parallel | 3483 | 134 | 87 |
| 3d-cross | 6951 | 270 | 144 |
| 3d-radial | 8853 | 376 | 191 |
| 3d-spiral | 3370 | 153 | 88 |
| 3d-rough | 315 | 152 | 48 |
| adaptive | 5335 | 19 | 20 |
| STEP 3 | 14584 | 15372 | 7049 |

Run `node windows/tests/strategy-benchmark.cjs` for the eight synthetic cases. Median of three runs after one warm-up. The 1 ms difference in adaptive clearing is inconclusive. STEP 3 is a single additional run per version using local PathForge_25D_V2.step pocket geometry with three islands, Ø8 mm, 3 mm stepover and two 4 mm layers. For repeated runs set CPF_STEP_POCKET_JSON to the local JSON file of pocket calculation options.

In Edge the worker produced 14,584 moves in about 15 s during concurrent testing. This is separate from the Node timings. The complete UI workflow required a connected Rust server. A narrow synthetic gap still fails the engagement check and reports its XY position. No Linux or machine tests.
