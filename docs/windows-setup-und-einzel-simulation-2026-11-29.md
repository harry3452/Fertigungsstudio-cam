# Windows-Test: Setup- und Einzelsimulation (29.11.2026)

[Deutsch](windows-setup-und-einzel-simulation-2026-11-29.md) · [English](windows-setup-und-einzel-simulation-2026-11-29.en.md)

## Bestätigung und Versionsstand

Der Anwender hat das Windows-Update `CNC-PathForge-Studio-Setup-und-Einzel-Simulation-Update.zip` eingespielt und am **29.11.2026** mit „ok funktioniert“ bestätigt. Der praktische Test bestätigt die vom Anwender geprüfte Bedienung, **keine** umfassende geometrische Validierung oder Maschinenfreigabe.

- Kumulative HTML-Programmdatei: `fertigungsstudio-oberflaeche.html`
- SHA-256 vor dem Update: `cfffffc8dad1c5762c595c2704602e5ae605834ac82d2987a692bd74364e4141`
- SHA-256 nach dem Update: `a85637c18bdf83c333857e1e04b2713fca7265576d9dc811782a76022a650213`
- Letzte lokale Windows-Version mit zuvor installiertem leeren Bearbeitungsbaum und Drag & Drop als Updatevoraussetzung.
- Stand auf GitHub: Änderungen am Browser-/Rust-Prototyp und Windows-Desktop-HTML sind zu unterscheiden; die vollständige neue Windows-HTML wurde **bytegenau unter `windows/CNC-PathForge-Studio.html` mit GitHub synchronisiert** (Git-Blob `2f5f0273919def573261c94baa76e18bbdcaf9f9`). Ein kompletter reproduzierbarer Installer-/Laufzeit-Build ist weiterhin offen.

## Bedienung und Verhalten

1. Eine oder mehrere Bearbeitungen anlegen und ihre Werkzeugbahnen **jeweils berechnen**.
2. **▶ an einer Bearbeitung:** Nur diese Bearbeitung simulieren.
3. **▶ Sim am Setup:** Alle Bearbeitungen mit gültigen, aktuellen Werkzeugbahnen in der Reihenfolge des Bearbeitungsbaums nacheinander simulieren.
4. Start/Pause, Stopp sowie schrittweise vorwärts/rückwärts bleiben verfügbar. Der 2,5D-Materialabtrag wird in der kombinierten Darstellung fortgeführt; das Werkzeug wird anhand der jeweiligen Bahn dargestellt.
5. Wenn für irgendeine Operation die Bahn fehlt oder die verwendeten Daten veraltet sind, wird der Start abgewiesen und der Grund gemeldet. Die Software erfindet keine fehlenden Werkzeugbahnen.

Die Bahnen werden nur innerhalb der laufenden Programmsitzung gehalten. Nach erneutem Öffnen müssen sie neu berechnet werden. Abweichende Rohteile und Nullpunkte zwischen Operationen werden bei der Zusammenstellung abgewiesen.

## Grenzen und noch ausstehende Prüfungen

- Nur eine schematische 2,5D-Darstellung des Materialabtrags; **keine** realistische vollständige 3D-Zerspanung.
- Bohrungen werden in dieser Materialdarstellung zylindrisch angenähert; reale Bohrerspitzengeometrie wird nicht dargestellt.
- Werkzeugwechsel werden nur visuell dargestellt, nicht als validierte Werkzeugwechselbewegungen.
- Eilwege zwischen Operationen werden zur Simulation zusammengestellt; ihre Kollisionsfreiheit ist **nicht** nachgewiesen.
- Validierung gemischter Fräs-/Bohrstrategien, unterschiedlicher Werkzeuggeometrien, Grenzfälle und vollständiger Wiederherstellung aus Projektdateien steht noch aus.
- **Kein NC-Code und keine Freigabe für reale CNC-Maschinen.**

## Gewünschtes Windows-Updateverfahren

ZIP separat entpacken, `Update-CNC-PathForge.cmd` ausführen. Das Skript ermittelt die Installation automatisch unter `%LOCALAPPDATA%\Programs\Fertigungsstudio CAM`, prüft die erwartete Ausgangsversion per SHA-256, erstellt eine Sicherung, installiert und verifiziert die neue HTML-Datei. Keine manuelle Auswahl des Installationsordners.

## Weiterführende Dokumentation

- [Aktuelle Projektübersicht](aktueller-entwicklungsstand-2026-11-29.md)
- [Vorheriger Windows-Test zum Bearbeitungsbaum](windows-dragdrop-test-2026-11-29.md)
