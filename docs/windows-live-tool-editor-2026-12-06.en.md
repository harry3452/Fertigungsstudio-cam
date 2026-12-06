# Live tool geometry

[Deutsch](windows-live-tool-editor-2026-12-06.md)

Tool editor: side-by-side fields and sticky dimensioned SVG. Rotating tools respond on input: diameters, lengths, stickout, corner radius, teeth, drill/cone angle and thread pitch/hand. Click dimensions to focus the field. Type-specific irrelevant fields are hidden. Invalid values retain the last valid drawing and block saving. Library data changes only on Save. Turning tools retain the existing principle sketch.

Holder preview uses stored diameter/length and explicit stickout; no guessed holder if not assigned. No STEP shape or collision detection. Existing tool preflight included; older toolpaths must be recalculated.

Numerical geometry validation and browser checks passed: immediate redraw, no premature library mutation, last-valid behavior, invalid save rejection, dimension focus, drill angle and saving. Desktop screenshot inspected. Package inline syntax, modules and DE/EN checked; isolated updater backup verified. Live editor confirmed working by the user on 2026-12-06. Tool preflight has not been separately user-validated. Public installer remains 0.3.6.
