# Left setup panel and coordinate preview

**Superseded:** The user requested no separate setup previews. Current unconfirmed revision: [direct setup](windows-teilsetup-direkt-2026-12-01.en.md).

[Deutsch](windows-teilsetup-links-2026-12-01.md)

Status: prepared and automatically checked; user validation pending. Stock/material, setup and work origin use the same modeless left sidebar as operation editors. Z-edge selection retains the setup panel and leaves the adjacent model interactive. Other operation pickers retain their expanded workspace. The stock preview includes a fixed-size XYZ arrow triad using the same isometric projection: red X+, green Y+, blue Z+. It represents current setup axes; Reverse Z rotates the model relative to those axes, rather than reversing the preview camera.

Checks: setup-panel.browser.cjs covers actual screen-edge selection, Z reversal, project round-trip, unchanged source model bytes, cancel/Escape and draft preservation, sidebar position, rendered XYZ triad and English controls. step-axis.browser.cjs uses local Test inv.stp for a real visible STEP edge in English and right-drag/redraw before and after selection. Screen picking excludes obscured points and uses desktop viewport dimensions. Pure orientation and catalog tests pass. No private model is bundled.

Update directory windows/updates/teilsetup-links-2026-12-01 accepts base HTML c42a299bef9c888aa455d1e488c40f2b6f691a735375827431eb351e2a9bc2cd, result b76ff36784e9932e0780b4518b044b9062ee4f7b28b1d8d3bf339abac61737b9; 39 inline executable scripts parse. Updater validates hashes and backs up the old source. Existing user installation is unchanged. The GitHub installer remains at the previously confirmed version until user validation. This does not close target-face or SpacePilot issues.

Also removed a visible leftover script-text fragment already present in the base HTML, without changing the active language module. Final screenshot inspection and isolated updater backup/hash checks passed.
