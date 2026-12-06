# Shaded tool editor with profile segments

[Deutsch](windows-tool-body-editor-2026-12-06.md)

Replaces the rejected turning line-art revision with an upright shaded assembly and type-specific tabs. Shared portable SVG module tool-body-preview.js; no Windows dependency. Nominal tool proportions, drill point/ball/cone/corner radius, simplified flutes and clean turning insert. No fastener details. Radius and approach angle affect the schematic insert; no manufacturer-accurate holder/insert fit claimed.

Optional shaftSegments and holderSegments arrays per tool: height, lowerDiameter, upperDiameter, bottom to top, bounded to32 entries. Shaft profile starts above cutting length and must fit overall length. Custom holder profile is a tool-specific override, not a shared library edit. Profile changes invalidate paths through existing tool signatures. Project/library save preserves fields.

Holder API returns diameter/length envelope for existing simulation/preflight. Detailed profiles currently render in editor only; simulation remains simplified, no segment/STEP collisions. Old-project compatibility remains for non-profile data; older apps do not display profile geometry.

34 numerical JS suites passed. Browser: real CAM/simulation/NC plus tabs, live shape, invalid-save guard, segment preview/save/project persistence; seven turning insert forms and English tabs. Screenshots visually checked. Inline/module/locale and isolated updater checks passed. User acceptance pending. Public installer0.3.6 unchanged.
