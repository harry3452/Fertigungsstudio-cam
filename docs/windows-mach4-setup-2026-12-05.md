# Mach4: Setup mit einem Werkzeug

[Deutsch](windows-mach4-setup-2026-12-05.md) · [English](windows-mach4-setup-2026-12-05.en.md)

Post → Ausgabeumfang → **Gesamtes Setup · ein Werkzeug**. Alle aktuellen Plan-/Konturbearbeitungen werden in Baumreihenfolge zusammen ausgegeben, auch ausgeblendete. Einzelbearbeitung bleibt verfügbar. Ein Werkzeug und ein gemeinsamer Längenbezug, Drehzahl und Kühlung; Vorschübe und Spindelrichtung je Strategie. Die komplette Setup-Ausgabe stoppt bei anderen Werkzeugen, nicht unterstützten Strategien, fehlenden, veralteten oder reinen Vorschaubahnen. Keine stillen Auslassungen.

Zwischen den Bearbeitungen: Rückzug auf die höchste Sicherheitshöhe aller Quellen, XY zum nächsten Start, dann Z zur eigenen Sicherheitshöhe. Spindel/Kühlung werden zwischen Abschnitten gestoppt und entsprechend neu gestartet. Ein Längenaufruf und Kontrollhalt M0 am Anfang, ein Programmende. Keine T/M6-Wechsel oder angenommenen Maschinen-Parkfahrten. Quell-/Reihenfolgeprüfung erneut beim Export. Setup-Parameter getrennt von Einzelparametern im Projekt-v6 gespeichert; nach Öffnen NC neu erzeugen.

Automatisierte Nachweise: 18 JS-Suiten, darunter 48 unabhängig zurückgelesene Setup-/Koordinaten-/Längenvarianten, unterschiedliche Sicherheitshöhen, Vorschübe, Drehrichtungen, Reihenfolge und negative Fälle. Browser mit echtem CAM prüft Planen/Kontur, verdeckte Operationen, gemeinsamen Rückzug, vollständigen Download, Reihenfolgesperre, benannte Fehler, englische Bedienung und Parameterpersistenz. Updater prüft sieben kompatible Ausgangsstände mit Originalbackup.

Benutzer hat die Codeansicht des vorherigen Einzelposts als gut beurteilt; das ist keine Ausführung in Mach4. Neue Setup-Ausgabe bleibt im Benutzertest offen. Keine Kollisions-/Maschinenfreigabe. Werkzeugwechsel, weitere Strategien und anschließende Kollisionsprüfung bleiben nächste Schritte.

[Update-Quellen](../windows/updates/mach4-setup-2026-12-05/) · [Grundpost und Befehlsreferenz](windows-mach4-post-2026-12-05.md). Entwicklungszweig dev/mach4-post-20261205; noch nicht im vollständigen Installer 0.3.4.

Fortsetzung: [weitere Strategien](windows-mach4-strategies-2026-12-05.md), einschließlich Flächenschruppen und verknüpftem Schlichten.
