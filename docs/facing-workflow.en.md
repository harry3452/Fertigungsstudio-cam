# Facing: historical prototype workflow

This Rust/prototype guide is separate from the latest Windows desktop source. Unpack the Actions Windows test artifact and run Start-Fertigungsstudio-Test.cmd, or use Start-Fertigungsstudio.cmd with Rust. Standalone HTML cannot calculate live Rust paths. Set stock X/Y/Z, flat/face mill, removal depth, stepdown, row spacing, clearance and feeds. Choose climb/conventional/zigzag and M3/M4 independently. Calculate, inspect isometric/top views, layers and numerical work coordinates. Project parameters and neutral path JSON are separate exports.

Stock spans (0,0,0) to (X,Y,Z). X rows extend one tool diameter beyond each end; external space is assumed clear. Lift mode retracts each row. Alternating mode uses tangent half-circle turns at cutting depth outside stock, approximated with at most 0.02 mm chord deviation, not G2/G3. Extra turn clearance is needed. Stepover is at most half the diameter. Depth cannot exceed stock height/cutting length; ceil(depth/stepdown) layers end exactly at target.

Origin, quarter-turn XY rotation and reversed Z transform output coordinates, while 3D remains raw geometry. Climb/conventional assumes +Y-side engagement; calculated cutting data is not a recommendation. Valid output shows RUST-WERKZEUGBAHN and a 2D/3D switch; otherwise inspect the error. Sim opens isometric. No verified machine arrival, kinematics, holder/fixture clearance or Mach4 post exists in this prototype.

[Deutsch: dated original](facing-workflow.md) · [English documentation index](README.en.md)
