# Modellkanten als Höhenbezug – 11.12.2026

[English](model-edge-height-2026-12-11.en.md)

Fehler: Beim Übernehmen einer Kantenkette wurde bisher eine gespeicherte Starthöhe oder die Rohteiloberseite statt der tatsächlichen Kantenebene eingesetzt. Bei 20-mm-Modell plus1mm oberem Rohteilaufmaß entstand dadurch eine Tiefe von21mm zur Modellunterkante. Die direkte Modellkantenwahl hatte bereits den richtigen Bezug; betroffen war die Kettenübernahme, auch nach Außenform-Brückenbildung und im Tascheneditor.

Kettenreferenzen verwenden jetzt immer ihre tatsächliche Modell-Z-Ebene. ModelloberkanteZ20 und UnterkanteZ0 ergeben20mm Bearbeitungstiefe; RohteiloberseiteZ21 beeinflusst weiterhin die Sicherheitshöhe. Mit5mm Abstand liegt diese beiZ26 im Rohteilkoordinatensystem. **G54 bleibt unverändert:** Bei Nullpunkt auf der Rohteiloberseite liegt der Modellstart beiZ−1 und der Modellboden beiZ−21. Die bearbeitete Höhendifferenz bleibt20mm. Die absolute NC-Zielkoordinate ist nicht die Bearbeitungstiefe.

**Nach dem Update betroffene Kantenketten neu übernehmen, Zielkante erneut wählen und Bahnen neu berechnen.** Bestehende Referenzen mit falscher Z-Höhe werden beim Auflösen auf die tatsächliche Kantenebene bezogen. Alte berechnete Quellen mit falschem Startbezug werden vor NC-Ausgabe und vor neuer Schlichtplanung abgewiesen; keine automatische Umschreibung vorhandener NC-Bahnen oder G54-Verschiebung.

Geprüft: tatsächliches STEP mit Rohteil21mm/Modell20mm, obere KetteZ20 und physischer Mausklick auf untere ModellkanteZ0 → Tiefe20mm. Berechnete Konturrampe startetZ20, endetZ0 und zieht bisZ26 zurück. Mach4 behält mit G54 auf Rohteiloberseite die ZielkoordinateZ−21. Alte manipulierte21mm-Quelle wird abgewiesen. Speichern/Wiederöffnen samt Modellkette und Bahn sowie Taschenketten unter1mm Rohteilaufmaß bestanden. Gezielte Ketten-/Höhen-/Einbettungsprüfungen bestanden; Benutzerabnahme offen, native Linux-Abnahme offen.

Privates kumulatives **CNC-PathForge-Modellhoehen-Update.zip**, UI-Build2026.12.11-model-height.1. Programm schließen, entpacken, Update-starten.cmd ausführen. Kein automatisches Installieren/Push/Release.

Abschlussprüfung: alle63 numerischen Suiten bestanden. Windows-Updater mit Sicherung/Idempotenz/Ausgangsstand-/Manipulationsprüfung und POSIX-Updater unter Git Bash bestanden; native Linux-Ausführung offen.
