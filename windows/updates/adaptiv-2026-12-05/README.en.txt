CNC PathForge Studio - Adaptive roughing with automatic raised-feature recognition

Close app, extract ZIP completely and run Update-starten.cmd. Then Milling > Adaptive roughing. Under Heights pick a horizontal target face on the model or enter target Z measured from stock bottom. Features are detected automatically and checked again before each calculation. No individual island picking.

Included Beispiel-Adaptiv.stl: 60 x 40 x 8 mm, target face Z=3, two raised features. Choose a D8 end mill, pick the target face and calculate toolpath.

First open rectangular-stock operation, all four sides must be clear. Full model geometry is projected conservatively: features remain slightly enlarged, internal holes and areas under overhangs are not cleared. Protected projections apply to every depth layer. Not general 3D adaptive or a closed-pocket strategy. Narrow regions can retain material. No machine approval.

Small test update, not full installer. Automated checks passed; user validation pending. No new native CAD component required.

Move-limit correction: removed duplicate return-route trochoids. Long adaptive previews support up to 490000 generated moves; complete display/simulation up to 500000. No truncation. Local 200 x 100 x 35-mm model, D8, five layers: 339535 moves. User retest pending.
