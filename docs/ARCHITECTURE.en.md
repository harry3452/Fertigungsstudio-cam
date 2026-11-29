# Shared Rust architecture

This guide describes the Rust core and prototype, separately from the latest Windows application. Restricted rectangular 3-axis facing and experimental rectangular contour/pocket/drilling planners exist. Indexed 3+2, simultaneous 5-axis, turning and laser have domain types, not working planners or machine kinematics. No verified NC output or proven SolidCraft integration exists.

crates/cam-core contains lib.rs (facing), tools.rs (numbered preview tools), domain/machine.rs (machines and turning radius/diameter conventions), motion.rs (neutral poses/feeds/process), operation.rs (process-specific operations), tool.rs (cross-process tools/kerf), setup.rs (stock/work coordinates), plan.rs (references/compatibility), bridge.rs (shared adapters) and milling.rs (experimental rectangular operations).

ToolDefinition is the cross-process model; MillingTool carries existing preview geometry/feeds. The facing adapter requires matching number/diameter/cutting length, a centre-cutting flat tool and rectangular stock. Mismatches fail. face_plan_operation delegates to MillingTool::face and face_with_cancel. Coordinates are already work coordinates; no CAD transform or safe arrival is implied. The caller establishes the explicit start. Cancellation drops incomplete paths and is not machine emergency stop. PlanDefinition is in-memory, not a versioned persisted file.

Five-axis fields do not implement TCP, rotary kinematics, travel limits or collisions. Turning needs verified compensation/diameter semantics; laser needs verified beam-off travel. Next steps: persistence, CAD geometry, independent planner verification, machine/holder/fixture models, turning/laser planners, reviewed posts including later Mach4, multilingual desktop and optional host adapter. Keep core independent of GUI.

[Deutsch: dated original](ARCHITECTURE.md) · [English documentation index](README.en.md)
