# Two-tool test: facing and outside contour

[Deutsch](two-tool-acceptance-2026-12-08.md)

Local test build dated 2026-12-08. **Automated checks passed; user acceptance and actual machine testing remain pending.** The package includes the preceding tooling/collision/NC build and a fix for restoring post settings.

## Test case

Stock **60 × 40 × 12 mm**, G54, work origin at the front-left stock-top corner. No STEP import is required: the stock defines the test block. These values are software-test data, not machining recommendations.

| Order | Operation | Tool | RPM | H | Individual clearance above stock |
|---|---|---|---:|---:|---:|
| 1 | Facing, 1 mm removal | T9901, Ø32 face mill | 3000 | 11 | 3 mm |
| 2 | Outside contour, 6 mm depth | T9902, Ø8 end mill | 6000 | 12 | 8 mm |

The setup uses common G54 clearance **Z +8 mm** for the tool change. Exactly one manual change to T9902 uses M0; no automatic M6 is emitted. Spindle and coolant stop beforehand. XY0 is returned to at clearance only after the final operation.

## Test on your installation

1. Fully extract the ZIP, close the app, run **Update-starten.cmd** and reopen. The existing installation was not automatically changed here.
2. Use **File → Open project** to open **Testprojekt/Zwei-Werkzeug-Test.fscam**. Both calculated paths are already included.
3. Run whole-setup **Sim**: facing first, then the outside contour with the second tool.
4. Open **Postprocessor → Whole setup**. Compare **Manual with M0**, table mode and operation RPM/H values with the table above.
5. Generate the NC preview, close and reopen the post. Values must remain. The saved project can be reopened without recalculating.

**Testprojekt/Zwei-Werkzeug-Test-Referenz-nicht-ausfuehren.nc** is the generated reference for reading. Do not execute it on a machine. Actual tools, length/H table, work offset and fixtures are not configured for your machine.

## Result and fix

The actual Rust core generated **40 facing moves** and **21 contour moves**. All 35 cutting endpoints match emitted NC after independent coordinate verification. Tree order, both RPM/H assignments, retract before change, M5/M9, exactly one M0 change and the safe final return passed. Duplicate H offsets for different tools and zero RPM were rejected.

Found and fixed: reopening the post previously failed to fully restore tool-change mode and per-operation setup RPM/H values. Newly saved rows include their tool number; settings for a different tool assignment are not silently reused. Old setup rows without an unambiguous tool assignment may need entering once again.

Saving → opening the actual file → restoring both path caches → generating NC without recalculation produces identical code. Existing tooling/collision/turning-post browser workflows and numerical multi-tool/setup checks also passed.

User testing in the installed application and actual machine testing remain pending. Public 0.3.8 full installers do not yet include this local correction.
