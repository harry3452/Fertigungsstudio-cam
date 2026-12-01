# German and English in application settings - 1 December 2026

[Deutsch](windows-sprache-2026-12-01.md)

Status: interface language switching implemented, automatically tested and confirmed working by the user on 1 December 2026. This adds an initial switchable UI to the already bilingual project documentation.

Settings > Language offers German, English and Follow Windows. Save applies immediately and stores language under the existing user preference key cpf-program-settings-v1; default remains German. System mode selects German for a German browser/system locale, otherwise English. Cancel discards the selection; defaults apply only after Save. Language is independent of machining project data.

Catalogs windows/locales/de.json and en.json contain 611 shared stable keys with matching placeholders. They and windows/modules/ui-i18n.js are embedded in the full Windows HTML, without network or new external dependencies. New UI code can call t(key,params). A compatibility bridge resolves existing German display text to keys, processes parameterized messages and translates newly created dialogs using targeted mutation observation. User project/model/tool/material/library names are retained.

Coverage includes ribbon, settings, tool/holder libraries, setup, all four operation editors/tabs, illustrated contour field help, picking guidance and many dynamic readouts. Option IDs/values stay canonical while labels translate. Numeric inputs are not reinterpreted; no new decimal-comma rules are introduced. Playback speed formatting follows the language. Rare uncatalogued legacy/backend errors retain their original text rather than losing diagnostics; exhaustive translation of every error branch is not claimed. User-defined names intentionally remain unchanged.

Tests: ui-language.test.cjs verifies key/placeholder parity, parameter interpolation, whitespace, English fallback and unchanged unknown values. ui-language.browser.cjs checks save/cancel/restart/switch-back, unchanged values and full project JSON in four operation forms, translated tool labels with canonical types, custom names, unchanged loaded path geometry/feeds and English playback steps. Actual STEP picking/right drag on Test inv.stp also passes in English; fixture remains local. No uncaught JS errors; 38 executable scripts pass syntax. No approved NC output exists for cross-language comparison.

Update directory windows/updates/sprache-de-en-2026-12-01 accepts base HTML b1bc4a88256da79a51e43974fb20a03334888ccf769fa3ae1f6a70e09c7890b4 and produces c42a299bef9c888aa455d1e488c40f2b6f691a735375827431eb351e2a9bc2cd. User installation is not changed automatically. This language update does not close the still-provisional Z/picking practical tests.
