# Taschenöffnungen bei Einzelkanten – 11.12.2026

[English](manual-openings-2026-12-11.en.md)

Benutzer bestätigt die Außenform-Auswahl als funktionierend und wünscht dieselbe Behandlung für Einzelkanten.

**Geometrie → Kontur aus Einzelkanten:** Außenkantenkette vollständig zusammenstellen und gegebenenfalls schließen. Dann **Taschenöffnungen schließen** wählen. Orange Brücken am Teil prüfen und **Kontur übernehmen**. **Letzte Auswahl zurück** stellt die Kanten vor der Brückenbildung wieder her. Abbrechen übernimmt nichts. Der neue Button ist bei offener Kette und Innenkonturen deaktiviert.

Es gelten dieselben Grenzen wie bei der bestätigten Außenform-Auswahl: nur gerade fluchtende äußere Stützkanten; echte konkave Außenformen bleiben erhalten. Keine konvexe Hülle oder unsichtbare Korrektur. Ein beabsichtigter gerader Ausschnitt kann dabei ebenfalls geschlossen werden; Vorschau prüfen. Ursprüngliches CAD-Modell bleibt erhalten. Bereits vorhandene Lückenverbindungen werden mitgeprüft, keine automatischen Brücken bei ungültiger oder nicht mehr zum Modell passender Kette. Bestehende Referenz-/Projekt-/Postprüfung bleibt aktiv.

Geprüft: vorhandene Kontur- und neue Kettentests, unveränderte Entwürfe, falsches Modell und verfälschte Referenz abgewiesen, DE/EN-Symbole/Diagnoseversion sowie Syntax/Einbettung und öffentliche Exportsperre. Isolierter Edge: alle13 echten STEP-Kanten einzeln per Maus angeklickt, geschlossene Kette → eine38mm-Brücke, orange Anzeige, Rückgängig exakt, erneute Bildung, Ø8-Rustbahn mit Konturrampe, Mach4-Prüfvorschau, v15 Speichern/Wiederöffnen samt Modellkette und Bahn. Bisherige Außenform-Auswahl ebenfalls erneut geprüft. Neue Benutzerabnahme offen, native Linux-Abnahme offen.

Kumulatives privates Update **CNC-PathForge-Einzelkanten-Update.zip**, UI-Build 2026.12.11-manual-openings.1. Programm schließen, entpacken und Update-starten.cmd. Keine automatische Installation, kein Push/Release.

Abschlussprüfung: Ketten aus getrennten CAD-Kantenquellen bestanden. Windows-Updater mit Sicherung/Idempotenz/Ausgangsstand-/Manipulationsprüfung bestanden; POSIX-Updater unter Git Bash bestanden (native Linux-Ausführung offen).
