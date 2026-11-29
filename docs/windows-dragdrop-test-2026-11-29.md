# Windows-Teststand: Bearbeitungsbaum per Drag & Drop (29.11.2026)

[Deutsch](windows-dragdrop-test-2026-11-29.md) · [English](windows-dragdrop-test-2026-11-29.en.md)

## Anwenderbestätigung
Der Anwender hat das Paket `CNC-PathForge-Studio-DragDrop-Update.zip` am 29.11.2026 auf seiner Windows-Installation eingespielt und anschließend gemeldet: „geht doch funktioniert“.

## Bedienung
- Bearbeitung im Bearbeitungsbaum mit der linken Maustaste halten.
- Nach oben/unten ziehen; Einfügeposition wird markiert.
- Loslassen ändert die Reihenfolge der Operationen in `project.operations`.
- Projekt über den bestehenden Projektdatei-Export speichern, um die Reihenfolge dauerhaft zu erhalten.
- Setup selbst wird nicht verschoben.

## Updateverfahren für die Windows-Installation
1. Programm schließen.
2. ZIP separat entpacken.
3. `Update-CNC-PathForge.cmd` ausführen.
4. Das Skript verwendet automatisch `%LOCALAPPDATA%\Programs\Fertigungsstudio CAM\Quellcode\fertigungsstudio-oberflaeche.html`.
5. Prüfsummenprüfung und Sicherung vor Austausch; keine manuelle Ordnerwahl.

Die vom Anwender getestete Windows-Update-HTML-Datei ist nicht mit dem kleineren Prototyp `prototype/fertigungsstudio-kacheln.html` identisch. **Nicht** den Windows-Stand durch die Prototyp-Datei ersetzen. Die Drag-and-Drop-Implementierung im Prototyp wurde bereits in Commit `9ad3cefb0eb8013da4b58fd42196cc8ef1b7b4db` eingetragen; der praktische Windows-Test bezieht sich auf das gesonderte Updatepaket.

## Geprüfte Update-Identität
- Windows-Update-Archiv: `CNC-PathForge-Studio-DragDrop-Update.zip`
- Erwartete neue HTML-SHA256: `a5df926d3c4f405e4504393d6dd046c844d99148d6f274b4f4af0b76ce54840c`
- Vorherige HTML-SHA256: `28f4835fcc8f1ddc54086ee7b04f4ed981f09c8e84391fb86f69c5a62fd350f7`

Der praktische Windows-Test ersetzt keine Freigabe für die Maschinenbearbeitung.

## Reproduzierbarer Windows-Quellcode
Die genaue, durch den Nutzer getestete Drag-and-Drop-Erweiterung liegt jetzt unter [windows/dragdrop-operation-tree.js](../windows/dragdrop-operation-tree.js).
Das Prüfsummen-kontrollierte Quellcode-Aufbauskript [windows/apply-dragdrop-update.cjs](../windows/apply-dragdrop-update.cjs) erzeugt aus der exakt bezeichneten Windows-HTML-Ausgangsdatei die aktualisierte HTML-Datei (Node.js erforderlich). Bei einer abweichenden Eingangsversion wird abgebrochen. Das ist **kein vollautomatischer Neuaufbau aller Windows-Bestandteile** und ersetzt noch nicht das Einchecken der vollständigen aktualisierten HTML.
