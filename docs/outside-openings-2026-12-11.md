# Außenform über offene Taschen – 11.12.2026

[English](outside-openings-2026-12-11.en.md)

Fehler vom Benutzer gemeldet: Außenkontur am STEP-Testteil führt in eine seitlich offene Tasche; beim Werkzeugradiusversatz überschneidet sich die Bahn. Mit originalem F65-W2 nachgestellt: Ø2/Ø4 werden berechnet, Ø6/Ø8 ergeben InvalidBounds. Vorschübe und Konturrampe sind nicht die Ursache.

**Bedienung:** Im Reiter Geometrie zuerst die ursprüngliche Außenkontur am Modell wählen. Dann **Außenform · Öffnungen schließen** anklicken. Die vorgeschlagene Kette wird am Teil angezeigt: grün die Modellkanten, orange gestrichelt die geraden Brücken. Prüfen und **Kontur übernehmen**, anschließend normal berechnen. Abbrechen behält die ursprüngliche Referenz. Taschen separat bearbeiten.

Es werden nur Öffnungen zwischen geraden fluchtenden Stützkanten der ausgewählten Außenkontur überbrückt. Kanten und Rundungen außerhalb dieser Öffnung bleiben erhalten. Kein Ersetzen durch konvexe Hülle, kein Überbrücken beliebiger konkaver Außenformen, keine automatische Änderung ohne Vorschau/Übernahme. Eine solche gerade Ausnehmung kann auch beabsichtigt sein: Brücke vor Übernahme prüfen. Nicht erkannte Öffnungen weiterhin mit Einzelkanten/Lückenverbindung zusammenstellen. Innenkonturen bleiben unverändert. Selbstkreuzende, veraltete oder nicht zum Modell passende Referenzen werden abgewiesen.

Übernahme verwendet vorhandene modellgebundene Kantenketten, Projektformat v15 und unveränderte Rust-Bahnrechnung; Stege, Konturrampe, Schlichten, Projektwiederherstellung und Post verwenden diese bestätigte Referenz. STEP-Modell bleibt unverändert.

Prüfung: CW/CCW, zyklische Startpunkte, mehrere Öffnungen, unveränderte Quelldaten, falsche Ebene/Referenz und Erhalt echter L-Form. Isolierter Edge-Browser am echten STEP mit Ø8, Tiefe20, Zustellung5: 38-mm-Brücke von Y19 nachY57 beiX240, neun erhaltene Modellkanten, orange Vorschau, Abbrechen ohne Übernahme, Rust-Berechnung mit Konturrampe, Fräser bleibt außerhalb der Tasche, Mach4-Prüfvorschau, v15 Speichern/Wiederöffnen samt Modellkette und Bahn. DE/EN und rechte Maustaste vor/nach Auswahl geprüft. Syntax/Moduleinbettung sowie öffentliche Exportsperre geprüft. Benutzerabnahme offen; native Linux-Abnahme offen.

Kumulatives privates Update **CNC-PathForge-Aussenform-Update.zip**, UI-Build 2026.12.11-outer-openings.1. Programm schließen, entpacken, Update-starten.cmd. Kein GitHub-Push/Release, keine automatische Installation und keine Maschinenfreigabe.

Abschlussprüfung: alle 62 numerischen Suiten bestanden. Windows-Updater mit Sicherung/Idempotenz/Ausgangsstand-/Manipulationsprüfung bestanden; POSIX-Updater unter Git Bash bestanden (native Linux-Ausführung offen).

Benutzer bestätigt diese Außenform-Auswahl anschließend als funktionierend. [Einzelkanten / Individual edges](manual-openings-2026-12-11.md).
