# Halterverwaltung und STEP-Import ? 29.11.2026

[Deutsch](windows-halterverwaltung-2026-11-29.md) · [English](windows-halterverwaltung-2026-11-29.en.md)

Die Windows-Werkzeugliste hat jetzt zwei Ansichten: Werkzeuge und Halter. Beide verwenden links Bibliotheken und rechts deren Inhalt. Halter k?nnen angelegt, bearbeitet und gel?scht sowie mehreren Werkzeugen zugeordnet werden. Bereits vorhandene Bezeichnungen und Dateiverweise werden ?bernommen. Ein Dateiverweis allein enth?lt noch keine Geometrie.

## STEP und Datenablage

Im Haltereditor importiert ?STEP importieren? STEP/STP bis 8 MB ?ber den vorhandenen lokalen Endpunkt /api/step-convert und die installierte Open-CASCADE-Komponente. Originaldatei und triangulierte Vorschau werden beim Speichern in IndexedDB abgelegt; Haltermetadaten stehen in localStorage. Die drehbare Vorschau bleibt unabh?ngig vom Werkst?ckimport. Ma?e werden aus dem achsparallelen Modellrahmen abgeleitet und k?nnen korrigiert werden. Die Vorschau wird noch nicht in der Simulation als Kollisionsmodell verwendet.

?STEP exportieren? gibt die Originaldatei aus. Der JSON-Bibliotheksexport enth?lt Haltermetadaten, aber keine STEP-Bin?rdaten. Zum ?bertragen der STEP-Originale diese separat exportieren. Ein Halter kann erst nach L?sen aller Zuordnungen im aktuellen Projekt gel?scht werden. Die Bibliothek kann erst nach Entfernen oder Verschieben ihrer Halter gel?scht werden. Nicht ge?ffnete Projektdateien werden durch Umbenennen oder L?schen eines Halters nicht umgeschrieben.

## Update und Version

[Update-ZIP](../windows/updates/halterverwaltung-2026-11-29/CNC-PathForge-Halterverwaltung-Update.zip) vollst?ndig entpacken, Programm schlie?en und Update-starten.cmd ausf?hren. Das Paket enth?lt auch die vorherige Explorer-Werkzeugverwaltung. Der Updater pr?ft die zwei unterst?tzten Ausgangspr?fsummen, pr?ft die Nutzdatei und erstellt vor dem Austausch eine datierte Sicherung. Wiederholte Installation wird erkannt.

Aktuelle [Windows-HTML](../windows/CNC-PathForge-Studio.html): SHA-256 6f7ef15bf4c5016235d0f434d4c267092735723d485c6c0ed712b50098613163.

## Validierung

Alle 31 ausf?hrbaren Inline-JavaScript-Bl?cke wurden auf Syntax gepr?ft. Im isolierten Edge-Profil wurden Migration, Halter anlegen, Bearbeiten, Zuordnung zu Werkzeugen, Schutz vor L?schen zugeordneter Halter sowie L?schen nach dem L?sen gepr?ft. Eine echte STEP-Testdatei wurde ?ber den installierten Open-CASCADE-Konverter trianguliert; positive Ma?e, gespeicherte Originalbytes und Vorschau sowie unver?ndertes Werkst?ck wurden gepr?ft. Halter und STEP-Zuordnung blieben nach Browser-Neustart erhalten. Es traten keine unbehandelten JavaScript-Fehler auf.

Der Updater wurde auf einer Kopie des vorherigen Stands einschlie?lich Sicherung und wiederholtem Aufruf gepr?ft. Die installierte Anwendung wurde nicht automatisch ersetzt. Ein neuer vollst?ndiger Installer wurde nicht erstellt. Der Browser-/Rust-Prototyp bleibt unver?ndert.

## Benutzerbestätigung vom 29.11.2026

Der Anwender hat die Halterverwaltung mit STEP-Import in seiner installierten Version getestet und bestätigt: „ja hab ich und funktioniert“. Der Stand aus Commit 6c4096f ist damit zusätzlich zum automatisierten Entwicklertest durch einen erfolgreichen Benutzertest bestätigt. Ein gesondertes Protokoll zu jedem einzelnen Bedienfall wurde nicht gemeldet. Diese Bestätigung betrifft die Halterverwaltung mit STEP-Import; sie ist keine Freigabe für NC-Ausgabe oder Kollisionsprüfung.