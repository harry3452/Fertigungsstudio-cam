# Kontur-Z und direkte Modellauswahl

[English](windows-kontur-z-direkt-2026-12-02.en.md)

Modellkonturen duerfen unter der Rohteiloberseite liegen. Tatsaechliche gewaehlte Konturhoehe ist Start-Z; Ziel-Z ergibt sich aus Start-Z minus Tiefe. Rueckzug bleibt ueber der Rohteiloberseite. Kanten-/Flaechenauswahl erfolgt am grossen Modell bei offener linker Einstellleiste; keine separate Vollbildauswahl. Auch Taschen-/Bohr-Auswahl bleibt in der normalen Ansicht; deren bisherige Geometriepruefungen bleiben bestehen. Alle bisherigen heutigen Aenderungen inklusive Planfraesen enthalten. Programm schliessen, ZIP ganz entpacken und Update-starten.cmd starten. Echter CAM-Bahnlauf und STEP-Flaechenauswahl geprueft; Benutzertest offen. Kein vollstaendiger Installer.

Ursache: alte prepare()-Pruefung verlangte buendigen Modell-/Rohteilabschluss, obwohl Konturworkflow die gewaehlte Starthoehe bereits mitfuehrte und Schnitthoehen verschob. Ersetzt durch explizite Start-/Zielgrenzen im Rohteil. Backendanfrage behaelt echte volle Rohteilmasse; hoher Rueckzug unveraendert. Gespeicherte Modellauswahl enthaelt nun Z. Variablensichtbarkeit der Berechnungsstatusmeldung und Escape-Handler ebenfalls korrigiert.

Tests: contour-z.test.cjs validates lower contour and invalid Z bounds. contour-z-live.cjs + contour-z-inplace.browser.cjs uses actual pinned preview_server.exe via an isolated loopback bridge and real screen-picked synthetic model edge: stock top14, start9, depth2 => feed minimum7; clearance/start/rapid maximum19 and G54 feed minimum-7. Form remains visible during contour and target-face picking; Escape retains depth. contour-target-face.browser.cjs verifies real STEP face click, saved face reuse/project serialization, invalid target rejection and cancel. Facing-depth and catalog tests pass. No installed-app files changed. No claim that every pre-existing pocket/drilling geometric limitation is fixed.

HTML SHA256 cd3efb3a1c87e98d6d7b33c68b4942638d028b5e49839ef17a5e68d14f182707.
