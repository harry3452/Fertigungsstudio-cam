# Maschinenverwaltung und letzte Vorgabe

[English](windows-machine-library-2026-12-06.en.md)

06.12.2026: vom Benutzer als optisch verbessert und funktionierend bestätigt. Unter **Einstellungen → Maschinen verwalten** stehen zehn bebilderte Bauarten bereit: Portal-, Vertikal-, Horizontalfräse, Fräse mit Rundachse, 5-Achs-Tisch/Tisch, Kopf/Tisch, Kopf/Kopf, Drehmaschine, Dreh-Fräszentrum und Laserschneider. Eigene CAD-artige Renderbilder ohne Herstellerlogos, als kleine transparente WebP-Dateien eingebettet. Profile lassen sich neu anlegen, bearbeiten, kopieren und löschen; eigene Namen und Notizen bleiben erhalten.

Im **Setup** stehen nur **Maschine auswählen** und die aktuelle Bezeichnung. Auswahl zuerst mit Maschine verwenden, danach Setup speichern übernehmen. Abbrechen verändert weder Projekt noch letzte Vorgabe und erhält sonstige Setup-Eingaben.

Die zuletzt übernommene Bibliotheksmaschine wird lokal gespeichert und bei Programmstart/neuen Projekten vorbelegt. Projektdateien behalten ihre eigene Maschinenkopie. Bearbeiten oder Löschen in der Bibliothek überschreibt gespeicherte Projekte nicht; Löschen der letzten Vorgabe entfernt diese für künftige neue Projekte.

Bauart/Stammdaten sind keine Maschinenkinematik. Bestehende 3-Achs-Fräs-NC bleibt für die drei translatorischen Fräsbauarten nutzbar; Rundachsen, 5 Achsen, Drehen und Laser sind weiterhin nicht als passende NC-Ausgabe implementiert und werden mit diesem Profil nicht vom Mach4-Post ausgegeben. Keine neue Verfahrweg- oder Kollisionsprüfung.

Projekte mit Maschinenzuordnung speichern als v7, damit ältere Anwendungen die Zuordnung nicht still ignorieren. Zum Öffnen ist dieses oder ein neueres Update nötig. Ältere Projekte bleiben lesbar, Projekte ohne Maschine behalten v6. Berechnete Werkzeugbahnen werden auch mit Maschinenzuordnung gemeinsam gespeichert.

Prüfung:30 numerische JS-Suiten bestanden, Maschinenverwaltung/Neuanlage/Bearbeiten/Kopieren/Löschen, Abbruch, letzte Vorgabe nach Browserneustart, eigenes Projektprofil und DE/EN browsergeprüft. Echte Rust-Planbahn mit ausgewählter Maschine, Simulation, Mach4-Code und v7-Bahnspeicherung/Entpacken bestanden. 81 Inline-Skripte,53 eingebettete Module und Locale-Abgleich geprüft. Kleines Update von öffentlicher0.3.6 isoliert mit Originalbackup geprüft. Benutzerinstallation unverändert. Erster Benutzertest der aktuellen Bild-/Maschinenfassung bestanden; öffentlicher Vollinstaller0.3.6 unverändert.

[Updatequellen](../windows/updates/machine-library-2026-12-06/). Abholstelle: Update-Downloads/CNC-PathForge-Maschinen-Testupdate.zip.

Bildüberarbeitung nach Benutzerrückmeldung: zehn detaillierte Ansichten mit Führungen, Spindeln, Motoren und Werkstückaufnahmen. KI-generierte Illustrationen, keine maßhaltigen Maschinenmodelle. Zusammen583530Bytes,640×480Pixel je Bild; Auswahlkarten und größere Detailvorschau. Alle zehn Bildquellen im Browser dekodiert und Auswahl/Verwaltung/letzte Vorgabe erneut geprüft. Kumulatives Testupdate: Update-Downloads/CNC-PathForge-Maschinenbilder-Testupdate.zip; [Quellen](../windows/updates/machine-renders-2026-12-06/). Benutzer bestätigt am06.12.2026 die deutlich verbesserten Bilder und die Funktion. Dies bestätigt keine zusätzliche Maschinenkinematik oder NC-Freigabe.
