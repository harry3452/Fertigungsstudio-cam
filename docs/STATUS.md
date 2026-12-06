# Aktueller Stand

[English](STATUS.en.md)

**06.12.2026 · Windows-Vorschau 0.3.6 öffentlich für Tester verfügbar.** Vollständiger Installer mit aktueller Werkzeugwahl und Laser-DXF; Update-/Meldekacheln neu. Veröffentlichung und Installationstests werden im [Releasebericht](windows-distribution-2026-12-06.md) festgehalten.

- Bestätigte Werkzeugauswahl mit Bibliotheken/Kategorien/Vorschau. Echte Planberechnung, Simulation und Mach4-Datenübernahme automatisiert geprüft.
- Updateprüfung am Start und manuell; geprüfter Download, Speicherschutz, Installation und Neustart. Zwei GitHub-Meldeformulare; kein automatischer Projektversand.
- 29 numerische JS-Suiten, Browserabläufe, C#-Updatepolicy und nativer GitHub-Kanal geprüft. Benutzerabnahme der neuen Updatefunktion steht aus.

## Grenzen

26 experimentelle Bohr-/Fräs-/3D-/Drehstrategien bleiben von NC ausgeschlossen. Keine Maschinenfreigabe, allgemeine Kollisionsprüfung, fertige 5-Achs-/Laser-NC-Ausgabe. SpacePilot und modellabhängige STEP-Auswahl bleiben offen. Separater automatischer H-Hinweis-Hovertest offen. Unsignierte Vorschau, keine Clean-VM- oder erzwungene WebView2-Neuinstallation geprüft.

[Umfang/Updates](windows-distribution-2026-12-06.md) · [Werkzeugwahl](windows-tool-library-picker-2026-12-06.md) · [Archiv](archive/README.md)

Im Entwicklungszweig vom Benutzer bestätigt: Maschinenverwaltung in Einstellungen, bebilderte Auswahl im Setup und zuletzt verwendete Maschine als Vorgabe. Noch nicht im öffentlichen Installer. [Details](windows-machine-library-2026-12-06.md).

Maschinenauswahl lokal mit zehn detaillierten CAD-artigen Renderbildern überarbeitet; neue Bilder im kumulativen Maschinenbilder-Testupdate. Neue Bilder und Funktion am06.12.2026 vom Benutzer bestätigt.

Am 06.12.2026 vom Benutzer positiv beurteilt: optionale Drehzahl-/Vorschubgrenzen, NC-Sperre bei Überschreitung und Projektformat v8. [Details](windows-machine-limits-2026-12-06.md). Nicht im öffentlichen Installer 0.3.6 enthalten.

Zum Test vorbereitet: Werkzeug-/Haltermaßprüfung vor NC und eigenes Auskragungsfeld. Alte Bahncaches neu berechnen. [Details](windows-tool-preflight-2026-12-06.md). Benutzerabnahme offen.

Live-Werkzeugeditor mit bemaßter Sofortvorschau am 06.12.2026 vom Benutzer als funktionierend bestätigt. [Details](windows-live-tool-editor-2026-12-06.md). Im Entwicklungszweig; nicht im Vollinstaller 0.3.6.

Weiteres Plattformziel: Linux. Portierung noch nicht begonnen; Windows-Starter, CAD-Laufzeit und Updates benötigen eigene Anpassung und Prüfung.

Aktuelle Ergänzungen im Entwicklungszweig:

- Körperhafter Werkzeugeditor mit Reitern: Rückmeldung zu Fräsern/Bohrern positiv. Drehvorschau noch unbefriedigend und vorerst zurückgestellt; keine geprüfte Herstellergeometrie. [Editor](windows-tool-body-editor-2026-12-06.md) · [Drehstatus](windows-turn-geometry-2026-12-06.md).
- Taschen-Rampe/Helix und Kurzschneidenprüfung wiederholter Tiefenlagen: erster Benutzereindruck am06.12.2026 positiv; vollständige Abnahme offen.35 numerische Suiten und echte Browser-CAM-/NC-Abläufe bestanden. [Details](windows-pocket-entry-2026-12-06.md).
- Diese Ergänzungen stehen im Entwicklungsquellcode/Testupdate, nicht im öffentlichen Vollinstaller0.3.6.
