# Aktueller Stand

[Deutsch](STATUS.md) · [English](STATUS.en.md)

**06.12.2026 · Vollständige Windows-Vorschau 0.3.5.** Auf Benutzerfreigabe öffentlich veröffentlicht und nach main übernommen. Download geprüft: HTTP200, 724605766Bytes; alle vier Release-Dateien nach Größe/Prüfsumme abgeglichen. Neue Strategien bleiben experimentell und ohne NC-Ausgabe.

## Enthalten und bestätigt

- Deutsch/Englisch, Programmeinstellungen, Werkzeug-/Halterbibliotheken, 294 Standardwerkzeuge mit Kategorien und technischen Prinzipzeichnungen.
- STEP/STL, Rohteil/Nullpunkt am Hauptmodell, bisherige Plan-/Kontur-/Taschen-/Bohrstrategien, Flächenschruppen und getrenntes Schlichten.
- Simulation und Navigation sowie normale Schruppbahnen mit Konturumfahrt wurden in früheren Benutzertests bestätigt; fachlicher Umfang siehe datierte Berichte.
- **06.12. vom Benutzer bestätigt:** Kachelreihenfolge und korrigierte Darstellung einschließlich Importsymbol und passender Beschriftungen. Werkzeugliste unter Datei; Zeichnung importieren öffnet DXF.

## Neu zum Testen

- 26 zusätzliche berechnete Bohr-/Fräs-/3D-/Drehvorschauen mit linker Einstellleiste, Modellwahl und Projektpersistenz. Alle 26 sind ausdrücklich von NC-Ausgabe ausgeschlossen. [Umfang](windows-local-strategies-2026-12-05.md).
- 37 Strategiebilder in Menüs, Baum und Einstellkopf. Eigene Bohrkachel mit Bohr-/Gewindeverfahren.
- Wirbelfräsen: Wirbelradius, Umlaufrichtung, Sehnentoleranz, automatische Aufbautenerkennung und genaue Segmentbudgetmeldung. Keine starre 40-Lagen-Grenze. [Details](windows-wirbelfraesen-bohren-2026-12-06.md).
- Vorhandener Mach4-Testpost für bisherige unterstützte 3-Achs-Verfahren und Setups mit einem Werkzeug; keine Maschinenfreigabe. [Postumfang](windows-mach4-strategies-2026-12-05.md).

28 numerische JS-Suiten sowie Browserprüfungen für reale Worker, Modellwahl, Projekt-Rundlauf, Menüs und DE/EN bestanden. Kacheldarstellung zusätzlich vom Anwender bestätigt; die neuen Strategie-Ergebnisse benötigen weitere Benutzertests.

## Grenzen und Updates

Wirbelfräsen benötigt offene rechteckige Rohteile mit vier freien Seiten; Engstellen können Restmaterial behalten. 3D arbeitet mit einer oberen Rasterhülle, Drehen mit eigener XZ-Vorschau. Keine allgemeine Halter-/Spannmittelkollisionsprüfung, 3+2/5-Achs-Ausgabe oder fertige Laserbearbeitung. SpacePilot steuert die Kamera beim Benutzer weiterhin nicht. STEP-Auswahl und reproduzierbarer kompletter Quell-Neuaufbau bleiben offen.

Aktuellstes kumulatives Testupdate: [Quellen und Anleitung](../windows/updates/ribbon-label-fit-2026-12-06/). Im lokalen Entwicklungsordner: Update-Downloads/CNC-PathForge-Kacheldarstellung-Testupdate.zip. Programm schließen, entpacken und Update-starten.cmd ausführen. Bekannte Ausgangsdatei und Zielhash werden geprüft, Original wird gesichert. Kein vollständiger Installer oder Bibliotheksbackup. NC bleibt auf 100000 Bewegungen begrenzt, Wirbelvorschau auf 490000.

[Berichte und frühere Teststände](archive/README.md).

Vollinstaller 0.3.5 isoliert installiert und geprüft: exakte aktuelle Oberfläche, Englisch, CAM-Berechnung, echter STEP- und DXF-Import, Schutz vor fremden Origins und Ende eigener Dienste. Alle Paketdateien geprüft; Testdeinstallation erhält eigene Dateien und Testprofil. Bestehende Benutzerinstallation nach Hash unverändert. [Releasebericht](windows-release-0.3.5-2026-12-06.md).

Neu lokal zum Benutzertest: flacher Laser-DXF-Import mit Ebenen und Projektpersistenz. PDF/Bilder später vorgesehen, noch nicht unterstützt. [Details](windows-laser-dxf-2026-12-06.md).

06.12.2026: Benutzer bestätigt den Laser-DXF-Import als funktionierend. Werkzeugliste wieder als letzte Kachel rechts hinter Postprozessor ergänzt; Zugriff unter Datei bleibt erhalten. Kachelposition und Bibliotheksaufruf im Browser geprüft und anschließend vom Benutzer als funktionierend bestätigt. Entwicklungszweig/Testupdate; öffentlicher Vollinstaller0.3.5 unverändert.

Grafische Werkzeugauswahl am 06.12.2026 im ersten Benutzertest als funktionierend bestätigt; im Entwicklungszweig enthalten. [Umfang und Prüfung](windows-tool-library-picker-2026-12-06.md).

Werkzeugauswahl bis echter Planbahn, Simulation und Mach4-NC automatisiert gepr?ft. Separater Hover-Pr?fpunkt f?r H-Nummer-Hilfe offen. [Nachweis](windows-tool-library-picker-2026-12-06.md#durchg?ngiger-funktionstest).
