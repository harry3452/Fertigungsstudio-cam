# Adaptive surface roughing: automatic raised-feature recognition

[Deutsch](windows-adaptiv-2026-12-05.md)

Milling → Adaptive roughing creates a separate operation. Pick a horizontal target face on the main model or enter target Z measured from stock bottom: raised features are detected automatically, without individual island selection. The settings sidebar stays open. Tool/Geometry/Heights/Passes/Entry tabs; both feeds under Tool. Radial and floor allowances remain editable.

Recognition uses ALL positioned/oriented model triangles above target height, conservatively projects and combines them in XY, then extracts protected boundaries. No decimated display geometry. Different feature heights and overlapping projections are included; triangles crossing target Z are clipped. Recognition runs after picking the face and again before every toolpath calculation in a cancellable worker. Detected geometry and parameters are saved in the project. Changed model/setup invalidates an old target-face reference; pick it again or re-enter target Z.

Limits: first open rectangular-stock operation, all four sides accessible. Conservative projection cells have minimum edge length 0.08 mm and up to 420 cells along the longest side, slightly enlarging protected features. Holes within features and areas underneath overhangs are NOT cleared. Protected projections apply to every depth layer, without changing 3D cross-sections. Closed adaptive pockets, precise 3D freeform machining, previous-operation stock transfer and separate finishing remain open. Invalid or overly complex geometry stops with an error instead of being treated as free material.

Paths use actual 24-segment trochoids, bounded radial engagement, analytic tool/island clearance and a conservative stock model. Z entry is outside stock; D8 needs about 14 mm plus radial allowances for loops. Narrow regions remain reported as estimated residual area. Cycle times are not optimized. Limits: 95000 moves, 200000 centre nodes, 400000 stock cells, 2 million model triangles and 50 million projection-cell tests. No machine approval.

Automated checks: adaptive-recognition.test.cjs covers two feature heights, changed target height, overlapping and detached raised components, clipped sloped triangles, protected inner holes and independent material-coverage samples. adaptive-workbench.browser.cjs picks only the target face using real mouse input and checks two automatically recognized features, subsequent worker-generated paths, cancellation, responsive UI, locked inputs, project round-trip and English help. Existing adaptive geometry/engagement tests still pass (independent sampler: 0.782 mm contact equivalent for requested ae 0.8 mm; full-slot negative control 1.739 mm, sampling tolerance 0.30 mm). User validation pending.

Test ZIP: Update-Downloads/CNC-PathForge-Adaptiv-Update.zip includes a generated STL example. No new native dependency. Development branch only, no main release.
