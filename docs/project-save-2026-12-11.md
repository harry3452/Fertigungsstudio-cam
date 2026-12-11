# Projekte vollständig speichern – 11.12.2026

[English](project-save-2026-12-11.en.md)

## Änderung

Speichern prüft vor dem Dateidialog den vollständigen Projektinhalt durch einen Lese-Rücklauf. Alle Bearbeitungen, Einstellungen und eingebetteten Modelldaten bleiben erhalten. Die Statuszeile nennt die Anzahl der Bearbeitungen und aktuellen Bahnen. Nicht berechnete oder nach Parameteränderungen veraltete Bahnen werden mit Bearbeitungsnamen sichtbar gemeldet; ihre Einstellungen werden trotzdem gespeichert. Ungültige aktuelle Bahnen, auch Schlichtbahnen, führen zum sichtbaren Abbruch statt zu einem still unvollständigen Bahnpaket. Gleichzeitige Speichervorgänge werden verhindert. Schreibfehler im Windows-Starter und Browser erscheinen im Hinweisfenster; abgebrochene/fehlgeschlagene Vorgänge bleiben ungespeichert.

Wiederherstellung liest Werkzeugdaten für zusätzliche Bohr-/2D-/3D-Strategien aus deren Strategieparametern und prüft die konkrete Strategiekennung. Drehvorschauen bleiben vollständig in ihren Bearbeitungen eingebettet. DXF-Laserzeichnungen behalten Ebenen, Konturen und ursprüngliche Quelldaten. Keine Freischaltung weiterer NC-Ausgaben. Beim Test zusätzlich behoben: Der Worker für Schlichten nach Flächenschruppen lädt nun die benötigte Material-Verbindungsprüfung.

## Prüfung und Grenze

Automatisiert: 26 zusätzliche Strategiearten mit 19 berechneten Bohr-/2D-/3D-Bahnen und sieben Drehvorschauen gespeichert und auf neuer Browserseite vollständig wiederhergestellt, einschließlich 3D-Restmaterialquelle. Plan-/Kontur-/Taschenquellen und zugehörige Schlichtbahnen, echtes STEP samt Original/Vorschau/Topologie, modellgebundenes Flächenschruppen+Schlichten, Quellenänderungen, beschädigte optionale Bahndaten, Schreibfehler/Abbruch und unbestätigte Einstellungen geprüft. DXF-Daten und Drehvorschau numerisch geprüft. Benutzertest dieses Updates und native Linux-Abnahme offen.

Die gelieferte Datei fast komplett.fscam enthält nur Planen/Außenkontur und eine Konturbahn. Das genaue Zustandekommen der fehlenden Bearbeitungen ist damit nicht rekonstruierbar; ein Abschneiden von Bearbeitungen in der Serialisierung wurde nicht reproduziert. Das Update korrigiert die nachgewiesenen Wiederherstellungs-/Workerfehler und macht unvollständige Bahnpakete bzw. Speicherfehler sichtbar. Bereits fehlende Bearbeitungen lassen sich nicht aus dieser Datei zurückgewinnen. Falls der vollständige Stand noch geöffnet ist, nicht ohne Sicherung schließen.

Privates kumulatives Testupdate: CNC-PathForge-Projektspeichern-Update.zip. Enthält vorherige private Änderungen; UI-Build 2026.12.11-project-save.1. Selbst installieren, dann unter neuem Namen speichern, erneut öffnen und Anzahl/Bahnen vergleichen. Benutzerinstallation unverändert. Kein Push oder Release.
