# Turning geometry input fix

[Deutsch](windows-turn-geometry-2026-12-06.md)

User confirmed milling preview, but reported turning changes visible only for length. Previous turning body used assumed dimensions and capped screen-space plate sizes. Replaced with optional turnGeometry fields insertIC, insertThickness, headLength, headWidth, shankHeight, insertOffset and hand. Values drive actual SVG paths and persist with the tool/project. Radius and approach angle alter the plate path; thickness has a visible side face.

Code chooses ISO shape only, no automatic numeric-code decoding. Missing dimensions retain explicitly labelled schematic fallback; not manufacturer CAD, compatibility validation or collision geometry. Shank/head are parametric simplified bodies, not arbitrary supplied contours. Milling/drilling branch unchanged.

Browser checks actual part path changes for shank width, head length/width, shank height, insert size/thickness, offset, angle and radius; also persistence and no premature library mutation. Full milling CAM/simulation/NC plus profile-save browser workflow passed again. Numerical geometry tests and package/backup checks passed. User remains dissatisfied with the turning display; deferred at their request. Public installer remains0.3.6.
