# Private test group · 15 December 2026

Software checks only. No machine qualification. Private NC export remains independent of the collision report.

For three-axis milling and drilling the checker now sweeps cylindrical tool bands along the full linear move against supplied fixture boxes. It reports the first contact per component type and box. Curved cutter envelopes may report early contact. Model and remaining stock checks still depend on the sampling interval.

An independent distance calculation agreed on 272 contacts and 728 clear moves in 1,000 oblique cases. Further tests cover tangency, clearance, vertical movement, shank, holder and check limits. For one fixture, 144 generated programs cover G54 through G59, four rotations, operation and setup output for Mach4, Mach3 and LinuxCNC.

Complete the supplied test record for each setup. Compare model, stock, axes and work origin against the drawing. Include tool and fixture geometry. Recalculate after edits and save the collision report. Investigate missing coverage, incomplete checks and reported contacts.

The CAM check does not evaluate the complete emitted NC program. Compare the file separately in an independent simulator configured for the intended controller, including approaches, returns, tool changes, work offsets, units, axis directions and compensation. Record discrepancies with the project, profile, software version and affected line. A qualified review of the specific machine configuration is still required.

All eight benchmark outputs had identical SHA-256 hashes compared with af33218. The German companion file lists local median timings in milliseconds. Material rendering speed was not measured.

## Material simulation

Each milling move uses fixed sample locations. During playback the last displayed cut may trail the tool by up to 0.35 grid cells. Vertical depth updates directly. Incremental volume and depth tracking reduced median model computation time from 1,061 to 302 ms for 200 positions at resolution 360, excluding rendering. The material-seek test compares stepped and rewound playback against the final state for rectangular and cylindrical stock.
