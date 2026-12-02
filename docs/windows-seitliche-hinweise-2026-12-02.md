# Kompakte seitliche Feldhinweise

**Vom Benutzer am 02.12.2026 bestaetigt:** Position und Groesse der seitlichen Hinweise entsprechen dem Wunsch (ja genau so). Automatisierte Entwicklerpruefungen sind separat dokumentiert.

[English](windows-seitliche-hinweise-2026-12-02.en.md)

Kompakte Hinweise rechts neben der linken Einstellleiste. Feld oder Infosymbol ueberfahren, anklicken zum Offenhalten. Esc schliesst den Hinweis. Konturgrafiken bleiben verkleinert erhalten. Neue Hinweise fuer Rohteil/Z-Ausrichtung/Nullpunkt. In Einstellungen koennen die Hinweise ein-/ausgeschaltet werden; eine vorhandene Aus-Einstellung bleibt erhalten. Enthalten sind alle bisherigen Setup-Aenderungen von heute. Programm schliessen, ZIP ganz entpacken und Update-starten.cmd starten. Browserpruefung DE/EN bestanden, Hinweis-Anzeige vom Benutzer bestaetigt. Kein vollstaendiger Installer.

Diagnose: Vorhandene Konturhilfe war auf dem Entwicklerstand aufrufbar; vollstaendiges Verschwinden nicht reproduziert. Setup hatte bisher keine Feldhilfen. Neue Fassung positioniert nichtmodale Hilfen unabhaengig vom scrollenden Dialog und ergaenzt Setup-Hilfen; explizite Aus-Einstellung bleibt erhalten.

Tests: windows/tests/field-help-sidebar.browser.cjs: actual pointer hover, position beside sidebar, width <=280px, DE/EN, unchanged project, Settings off/on, illustration height <=89px, Escape retains editor. Catalog parity passed.

HTML SHA256 35897bb22843127fcaaef4f9a5f7922c429c96de271e1b0549ea94baa92c1d18.
