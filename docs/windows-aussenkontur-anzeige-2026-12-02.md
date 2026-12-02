# Aussenkontur: vollstaendige Anzeige und Fehlerkarten

**Positive Anwender-Rueckmeldung am 02.12.2026:** sieht gut aus. Diese Rueckmeldung bestaetigt die sichtbare Verbesserung; keine pauschale Maschinen-/Geometriefreigabe. Automatisierte Nachweise unten separat.

[English](windows-aussenkontur-anzeige-2026-12-02.en.md)

Fehler der Bearbeitungsstrategien erscheinen als kompakte Karte neben der linken Einstellleiste; Esc oder X schliesst die Karte. Erneute fehlgeschlagene Aktion zeigt den Fehler wieder. Bahnanzeige zeichnet jetzt alle Bewegungen statt nur der ersten 5000; letzte Tiefenlage/Endpunkt bleiben sichtbar. Projektion wird gepuffert, Zeichenoperationen werden gebuendelt. Eintauchvorschub unter Werkzeug bei Kontur und Tasche, Bohrvorschub unter Werkzeug beim Bohren. Leerer Kontur-Anfahrt-Reiter entfernt; echte Taschen-Rampen-/Helixparameter erhalten. Alle heutigen vorherigen Aenderungen enthalten. Programm schliessen, ZIP ganz entpacken und Update-starten.cmd starten. Automatische Tests bestanden; bitte pruefen. Kein vollstaendiger Installer.

Ursache: vorhandene 3D-Bahnanzeige begrenzte das Zeichnen explizit auf die ersten 5000 Bewegungen. Die CAM-Daten selbst wurden dadurch nicht abgeschnitten. Neuer Renderer behaelt alle Bewegungen innerhalb der bisherigen 100000-Bewegungen-Validierung, puffert Kameraprojektion und buendelt Segmente gleicher Darstellung mit Path2D. Sichtbarkeits-/Kategorieschalter bleiben wirksam. Beim Verlassen der Bahnanzeige wird der Cache freigegeben. Damit ist eine konkrete Abschneidung der Anzeige behoben; Der Benutzer hat die sichtbare Verbesserung positiv bewertet; weitergehende Praxistests bleiben moeglich.

Fehlerkarten nutzen die wirklichen Fehlertexte von Planen/Kontur/Tasche/Bohren; allgemeine Warntexte ueberschreiben sie nicht. Originaldiagnosen bleiben im DOM, doppelte Fehltexte im Formular sind verborgen. Fehler bleiben unabhaengig vom Feldhilfe-Schalter sichtbar. Insel-/Schrupp-Erweiterung ausdruecklich zurueckgestellt und nicht enthalten.

Tests: path-rendering.test.cjs covers 12000 complete segments, final index, cache reuse, category visibility and unchanged geometry. strategy-feedback.browser.cjs covers side error card, repeated failure, Escape, English/error priority, plunge/feed in Tool for contour/pocket/drilling, retained real pocket entry parameters; 12007 visible moves to last endpoint in <=5 batches without JS errors. Isolated real Rust contour regression confirms stock14/start9/depth2 => feed7/retract19/G54-7. Existing Z bounds and DE/EN catalog tests pass. No broad performance benchmark or new machine verification claimed.

HTML SHA256 e3b59ccd8378f3b78cd4b3cacf7bf4bf61f363c074552b5792dfdfa3d4ade1b7.
