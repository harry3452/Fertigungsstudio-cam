# Planfraesen: Tiefe, Werkzeug und seitliche Hilfen

[English](windows-planfraesen-2026-12-02.en.md)

Planfraesen: Abtragstiefe aus Rohteiloberseite minus Bauteiloberseite automatisch vorgeschlagen. Eingabe eigener Werte jederzeit moeglich; tippen wechselt zu Eigener Wert. Automatisch stellt den Vorschlag wieder her. Gespeicherte manuelle/alte Werte bleiben erhalten. Ohne Modell manuell; ohne Aufmass Hinweis statt erfundenem Abtrag. Eintauchvorschub unter Werkzeug, leerer Anfahrt-Reiter entfernt. Kompakte seitliche Feldhilfen wie Setup. Alle heutigen vorherigen Aenderungen enthalten. Programm schliessen, ZIP ganz entpacken und Update-starten.cmd ausfuehren. Automatische Tests bestanden; Benutzertest offen. Kein vollstaendiger Installer.

Automatische Tiefe nutzt Modellabmessungen und Lage im Rohteil, nicht Kamera oder WKS. Explizit automatische Werte werden beim Oeffnen neu berechnet; alte gespeicherte Tiefen ohne Modus bleiben manuell. Bestehende Engine-Pruefungen fuer Geometrie, Vorschub und Tiefe gelten weiter, auch die Ablehnung einer Nulltiefe fuer die Berechnung. Keine neue CAD-Flaechenauswahl/Maschinenfunktion hinzugefuegt.

Tests: windows/tests/facing-depth.test.cjs (placement/WCS independence, zero/missing/invalid model, saved manual/legacy preservation); facing-workflow.browser.cjs (3mm allowance from 12mm stock, part top 9mm; own 1.75mm value saved/reopened; automatic 5mm after stock height 14mm; plunge in Tool; no Approach tab; EN labels/help; zero/missing model; no JS exceptions). Catalog parity and inline syntax pass. Runtime calculation kernel unchanged; new end-to-end live toolpath not tested for this UI revision.

HTML SHA256 acbf738202f87dee909cca1ca234926daf39c33cb99f809a2780d6c70afe9c6b.
