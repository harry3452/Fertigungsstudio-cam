CNC PathForge Studio - NC final XY0 return

Close app, extract ZIP completely, run Update-starten.cmd. Original HTML is verified and backed up. Eleven known baselines through direct finishing connections accepted. All previous changes included.

Regenerate NC preview after updating. At program end: stop coolant/spindle,explicit Z retract to clearance,then G0 X0 Y0 in the selected work coordinate system,then M30. Whole setup returns once after its last operation at the highest source clearance. Direct finishing connections between passes remain.

The final return is an NC program-completion move; pure toolpath simulation does not add this post-only move. No machine-coordinate home move,tool change or collision approval. User/controller validation pending.
