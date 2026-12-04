# Local DXF-to-solid test update

[Deutsch](windows-dxf-3d-2026-12-04.md)

File → Create from DXF opens the left sidebar. Choose a geometry layer, units and constant thickness; preview on the main model with normal mouse navigation. Confirm checked dimensions/cut-outs and Apply to load a real STEP B-Rep through the existing STEP pipeline. Cancel leaves the original project untouched. The result uses normal STEP project storage; DXF extrusion history is not editable yet.

The cumulative local ZIP includes a portable Python/CadQuery/ezdxf component; users do not install Python or fetch packages. No AI or external service. Constant-thickness single parts with through cut-outs only; no pockets, blind holes, PDF/photo or dimension interpretation. Previous pocket/material/camera test changes are included and remain pending user validation.

Windows checks: 8 real geometry/STEP round-trip tests, 3 request-protocol tests, and an isolated browser using the actual bridge, CAD helper and STEP converter. Verified preview, unchanged project before Apply, normal model navigation, cancellation, applying an 80×50×5 mm solid including original STEP and CAD topology, and rejection of foreign origins. Screenshot inspected. The updater verifies package and staged files, checks known predecessor hashes and backs up/rolls back HTML, bridge and component directory. No installed-user files were changed during these checks.

Sources, build instructions and limits: [drawing module](../windows/drawing/README.en.md). Installed-user validation pending.

Additional regression checks passed: original STEP file import and English drawing sidebar.

HTML SHA256 db673133f54fa9885b0fb028c488d36ac7684a0ba72b7b6a9910de01b74d1d51. 9784 payload files; 1136437157 bytes unpacked.

Final package: 330067684 bytes, SHA256 `c431daa8dde6f119194b3870187100dc2344a642aa57c9aeeca9e8f1331dab69`. Full isolated update, installed portable helper and forced rollback checks passed.
