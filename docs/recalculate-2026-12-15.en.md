# Recalculate toolpaths

Use ↻ in the right-hand operation tree to recalculate an operation and dependent paths. Recalculate all processes saved operations in tree order. The separate laser job list is excluded.

- Apply & calculate runs the edited strategy. Parameter changes also queue linked finishing and rest operations.
- After saving a tool or holder, affected operations run when the library and any active editor have closed.
- Applying a changed setup queues all operations. Changing just the view does not trigger a calculation.

The queue stops on error. Saved tools must remain compatible. Check geometry and references, reselect as needed and recalculate. Completed paths are retained. The normal strategy checks apply. Recalculation does not verify collision clearance or machine safety.
