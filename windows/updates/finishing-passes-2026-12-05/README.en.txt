CNC PathForge Studio - Finishing passes and spring pass

Close the app, extract ZIP completely, run Update-starten.cmd. The original HTML is verified and backed up. Includes all previous Mach4 extensions. Accepts nine known baselines through the strategy test update. No new launcher or library data.

IMPORTANT: Recalculate existing finishing operations after this update. Old wall stepdowns/connections are blocked for simulation and NC. Roughing sources must still be current.

Finishing -> Passes: number of finishing passes (walls),1-100. Radial allowance is divided equally down to the requested remaining allowance. Each wall pass uses full depth. Optional spring pass: one extra repeat of the final contour without further infeed. Floor stepdown/stepover remain independent.

Open-stock finishing links now retract: Z to clearance, XY to next contour start, vertical entry at plunge feed. Return is elevated, avoiding long cutting-depth moves to the outside point. Simulation and NC share the same calculated path.

Project stores the new options; DE/EN help included. Setup still requires one shared tool. No collision or machine approval. User and controller validation pending.
