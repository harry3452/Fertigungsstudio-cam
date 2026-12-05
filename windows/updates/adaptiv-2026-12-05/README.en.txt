Experimental adaptive roughing for OPEN rectangular stock. All four sides must be clear. Select raised features separately as islands, protected over the full machining depth. Not 3D adaptive or a closed-pocket strategy yet.

Close app, extract ZIP completely and run Update-starten.cmd. Then Milling > Adaptive roughing. Under Geometry pick all island edges on the main model; under Heights pick the target face or enter target Z measured from stock bottom. Engagement ae and radial allowance are under Passes; floor allowance under Heights. Both feeds are under Tool. Calculation runs in a cancellable background worker.

Beispiel-Adaptiv.stl is a generated 60 x 40 x 8 mm plate with base face at Z=3 and two raised features. Import as part, select a D8 end mill, both feature top edges as islands and the base as target. No personal models included.

Trochoidal paths, analytic island clearances and stock model, not renamed zigzag. Orbit space is wider than tool diameter (D8 needs about14 mm plus allowance). Narrow regions remain reported as residual material. No optimized cycle times, automatic 3D feature heights, finishing or general machine approval yet. Automated checks passed; user validation pending. Small interface update, not a full installer. Adaptive calculation needs no new Python component. The separate prepared DXF feature still requires its complete test package.
