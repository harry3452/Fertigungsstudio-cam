# Rectangular contour prototype workflow

Historical Rust/prototype guide. Set stock X/Y/Z, choose a flat end mill with diameter/cutting length, then outside or inside contour. Set side, depth, stepdown, cutting/plunge feeds, clearance and M3/M4. Inside contours use symmetric X/Y margins; outside follows stock. Calculate and inspect isometric or top view; Bahn-JSON exports neutral moves, not NC.

Tool centre is one radius outside/inside each straight rectangle edge. Inside profiles must exceed tool diameter and retain rounded corners. Each layer approaches at clearance, plunges vertically, follows four sides and retracts; start is lower-left tool-centre corner. With M3, outside climb is counter-clockwise and inside climb clockwise; M4 or conventional reverses this. Origin, G54-G59, XY rotation and reversed Z are transformed numerically.

Inside entry needs independently established free space or a pre-machined opening. No fixture/machine clearance, general CAD offset, tangential entry/exit or tabs are verified here. These four-side axis-aligned calculations are experimental and not approved machine output.

[Deutsch: dated original](contour-workflow.md) · [English documentation index](README.en.md)
