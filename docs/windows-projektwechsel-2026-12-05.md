# Projektwechsel und Speicherschutz · 05.12.2026

**Benutzerrückmeldung 05.12.2026:** Das Update wird als funktionierend bestätigt. Die frühere Einschränkung der Dateidialog-Automation bleibt als Testnachweis dokumentiert; eine gesonderte Beschreibung einzelner Speicherdialogfälle liegt nicht vor.

[English](windows-projektwechsel-2026-12-05.en.md)

Neue Modelle ersetzen das bisherige Projekt samt Bearbeitungen, Auswahl, Modellorientierung und Bahncaches. Werkzeug-/Materialbibliotheken bleiben erhalten. Projektdateien werden vor Übernahme validiert; ungültige Dateien und abgebrochene Auswahl erhalten das aktuelle Projekt.

Bei Änderungen fragt Neu, Projekt öffnen, Modellimport und Beenden nach **Speichern, Verwerfen oder Abbrechen**. Das Fensterkreuz verwendet denselben Schutz. Speichern im aktualisierten Windows-Starter wartet auf den Dateidialog und den erfolgreichen Schreibabschluss; Abbruch/Fehler verhindern Wechsel und Beenden. Vorhandene Dateien werden über eine temporäre Datei ersetzt. Unübernommene Eingaben bleiben bei Abbrechen erhalten; vor Projektspeicherung zuerst Parameter speichern/Übernehmen verwenden. Im normalen Browser gibt es zusätzlich beforeunload; ein Download-Fallback verlangt eine ausdrückliche Speicherbestätigung.

Update: windows/updates/projektwechsel-2026-12-05; Abholstelle lokal Update-Downloads/CNC-PathForge-Projektwechsel-Update.zip. Enthält auch den Eingabemarkierungsfix. Aktualisiert HTML und Windows-Starter, erkennt Desktop/Fertigungsstudio.Desktop.exe und CNCPathForgeStudio.exe im Installationsstamm. Das vorhandene DesktopProfile und Bibliotheksdaten bleiben erhalten. Der Updater prüft Ausgangs-/Payloadhashes, sichert alle überschriebenen Dateien und nimmt bei Austauschfehlern bereits ausgeführte Ersetzungen zurück. Kein Vollinstaller; installierte Benutzeranwendung nicht automatisch verändert.

## Prüfung und offene Punkte

Bestanden: project-lifecycle.browser.cjs mit Neu/Modell-/Projektwechsel, Abbrechen, fehlerhaftem Import, fehlgeschlagenem/abgebrochenem Speichern, erfolgreichen Schreibantworten, offenen Eingaben und DE/EN. Speicherschreibzugriffe dabei kontrolliert simuliert. project-lifecycle.native.cjs prüft den real kompilierten Windows-Starter per WM_CLOSE: Abbrechen erhält das Projekt, Verwerfen beendet Fenster und zugehörige Dienste. 56 Inline-Skripte parsebar.

Die automatische Bedienung des nativen Windows-Dateidialogs gelang in dieser Umgebung nicht zuverlässig. Dies ist kein bestätigter erfolgreicher Speichertest. Bitte **Speichern und Abbrechen im Windows-Dateidialog manuell testen**, ebenso Projektwechsel bei eigenen Dateien. Benutzerrückmeldung jetzt positiv; Einzelheiten siehe oben. Hauptrelease und CAM-Berechnungen unverändert.

Entpackter ZIP-Updater gegen beide Installationslayouts bestanden; Payload- und Originalbackup-Prüfsummen exakt. Nativer Start aus dem alten Desktop-Unterordner mit isoliertem Profil bestanden. Generierte Host-/SDK-Binärdateien liegen lokal/in der ZIP; Git enthält Quellcode, Build-Desktop.ps1 und BUILD.txt zum Wiederaufbau.

Regression Eingabemarkierung am finalen Stand bestanden: echte Mausauswahl/Ersetzen in Strategie, Setup und Projektname; Dialoge und andere Eingaben bleiben erhalten.
