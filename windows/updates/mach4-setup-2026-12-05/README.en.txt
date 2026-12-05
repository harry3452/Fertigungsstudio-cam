CNC PathForge Studio - Mach4 setup test update

Close the app, extract ZIP completely, run Update-starten.cmd. The original HTML is verified and backed up. HTML only, no new launcher. Accepts 0.3.4 and known updates including the initial Mach4 test post.

Post -> Output scope -> Entire setup - one tool. Calculate current facing/contour paths for ALL operations. Hidden operations are included in tree order. A different tool, missing/stale/preview-only path or unsupported strategy stops the entire output. No silent omissions.

Choose one shared RPM, coolant mode and tool length reference. Each strategy supplies its feed rates and spindle direction. Transfers: raise Z to the highest setup clearance, move XY, then reach that operation's clearance. One M0 check stop, no T/M6 tool changes. Single-operation and setup parameters are stored separately in the project.

Includes previous improvements. Single-operation mode remains available. No automatic home/park move, collision certification or machine approval. User and Mach4 configuration validation remain pending.
