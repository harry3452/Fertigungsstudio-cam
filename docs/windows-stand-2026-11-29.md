# CNC PathForge Studio – Windows-Entwicklungsstand vom 29.11.2026

[Deutsch](windows-stand-2026-11-29.md) · [English](windows-stand-2026-11-29.en.md)

> **Versionshinweis (29.11.2026):** Die unten bezeichnete ZIP/Prüfsumme dokumentiert einen **älteren Windows-Zwischenstand**, nicht den letzten erfolgreich getesteten Drag-&-Drop-Stand. Aktuelle, übergreifende Informationen: [Entwicklungsstand 29.11.2026](aktueller-entwicklungsstand-2026-11-29.md). Den bestätigten Drag-&-Drop-Windows-Test und die zugehörige Dateiprüfung dokumentiert [dieser Bericht](windows-dragdrop-test-2026-11-29.md). Der vollständige neueste Desktop-Stand ist auf GitHub noch nicht als identischer Build belegt.


## Aktueller lokaler Teststand
Die zuletzt vom Anwender bestätigte Version ist das kumulative Paket **CNC-PathForge-Studio-Heller-Hintergrund-Versions-FIX.zip**.

SHA-256 der darin enthaltenen vollständigen HTML-Programmdatei `fertigungsstudio-oberflaeche.html`:

`2aa0346c4c4c6e03eb2f413b5ee683a8a57fb1e9778b899aa9eacc290b19f7db`

**Der lokale Windows-Teststand ist nicht automatisch identisch mit der älteren, modularen GitHub-Prototypversion.** Die vollständige Datei und die Grafik-Assets müssen separat in den Repository-Pfad `windows/` synchronisiert werden. Eine reine Änderung dieser Dokumentation stellt noch keine Quellcode-Synchronisierung dar.

## Bestätigter Stand
- Neue Produktbezeichnung: **CNC PathForge Studio** (Markenfreigabe noch offen).
- Silber-blaues CNC-Branding mit Programmsymbol und Startbild.
- Startbildschirm vorhanden; weißer Startbildschirm des Windows-Starters noch offen.
- Windows-Fenster soll maximiert mit sichtbarer Taskleiste starten.
- Setup und Bearbeitungsdialoge in Reiterstruktur; Praxistests der Frässtrategien noch erforderlich.
- 3D-Arbeitsfläche ohne Demoteil und ohne Gitternetz; heller blaugrauer Hintergrund; XYZ-Koordinatensymbol bleibt.
- Statusleiste weiterhin offen/fehlerhaft und zurückgestellt.

## Repository-Aufteilung
- `prototype/`: Bestehender modularer Entwicklungsstand mit GitHub-Actions-Build. Nicht durch einen extern generierten Gesamtstand überschreiben.
- `windows/`: Vollständiger aktueller Windows-HTML-Stand und dazugehörige Grafikdateien, nach gesondertem Dateiabgleich.

## Sicherheit
Experimentelle CAM-Software. Keine geprüfte Kollisionserkennung, Maschinenvalidierung oder Freigabe zum produktiven CNC-Betrieb.