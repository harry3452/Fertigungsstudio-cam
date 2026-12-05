# Werkzeugbahnen im Projekt speichern

[Deutsch](windows-projekt-bahnen-2026-12-05.md) · [English](windows-projekt-bahnen-2026-12-05.en.md)

## Verhalten

Der gemeldete Fehler ist bestätigt: v5 speicherte Modell und Einstellungen, aber keine Bahnen. v6 enthält jetzt aktuelle berechnete Einzelbahnen komprimiert. Beim Öffnen werden Modell, Bearbeitung, Werkzeuge, Rohteil, WCS und Schlichtquelle geprüft; passende Bahnen und die zuletzt gewählte Einzel-/Setup-Vorschau sind direkt verfügbar. Setup-Gesamtbahnen werden aus Einzelbahnen zusammengesetzt, WCS-Koordinaten neu abgeleitet. Neue Berechnungen aktivieren den Speicherschutz auch ohne Parameteränderung.

Nicht passende oder beschädigte Caches werden mit Hinweis verworfen; Modell und Einstellungen bleiben nutzbar. Fehlende, veraltete oder falsch angeordnete Quellen bleiben gesperrt. Laufzeitabhängige Modellstempel werden nur nach Modell-/Parameterprüfung neu gebunden.

## Update und Test

[Update-Quellen](../windows/updates/projekt-bahnen-2026-12-05/): kleines HTML-ZIP, Originalprüfung und Backup; kein neuer Starter. Enthält bisherigen Setup-Fix. Benutzerinstallation bleibt unberührt, Benutzertest offen.

1. Update installieren, alte Projektdatei öffnen und alle benötigten Bahnen einmal berechnen.
2. Als Projekt speichern, schließen und erneut öffnen.
3. Bahnen und Einzel-/Setup-Simulation ohne Neuberechnung prüfen.

Alte v1-v5-Dateien bleiben lesbar, enthalten aber keine wiederherstellbaren Bahnen. Neue v6-Dateien benötigen diesen oder neueren Programmstand; alte Dateien für ein Downgrade aufbewahren.

## Automatisierte Nachweise und Grenzen

- Dateiöffnen nach vollständigem Seitenneuladen: sechs gemischte Plan-/Kontur-/Taschen-/Schlichtbahnen, reine Taschen-Wände, richtige Werkzeuge/Vorschübe/WCS und gespeicherte Setup-Ansicht ohne CAM-Neuberechnung.
- Generiertes STL mit Aufbauten: Flächen- und Wirbelschruppen plus Schlichten; geänderte Laufzeit-Modellnummer, Quelle und Vorschau korrekt wiederhergestellt. Privates STEP-Testmodell mit Original, Vorschau, Topologie und echter Planbahn separat bestanden; Testdaten nicht veröffentlicht.
- Parameteränderung verwirft Quelle samt Schlichten; beschädigter Bahnblock lässt das Projekt lesbar; v1-v5-Kompatibilität, Kompression/Rohdaten, Modellabweichung, Prüfsummen und Größenlimits bestanden.
- Speicherschutz: neue Bahnen, Abbruch, Schreibfehler, Projektwechsel und Beenden automatisiert geprüft. DE/EN-Hinweise und ZIP-Updater geprüft.

Tests: project-toolpaths.test.cjs, project-toolpaths.browser.cjs, project-toolpaths-model.browser.cjs, project-toolpaths-step.browser.cjs sowie project-lifecycle.browser.cjs unter windows/tests/. Browsertests benötigen eigenen Edge-CDP-Port; Standard-/STEP-Test zusätzlich lokalen CAM-Testdienst, STEP-Test eigene CPF_STEP_SOURCE/PREVIEW/TOPOLOGY-Dateien.

Grenzen: höchstens 200 Bearbeitungen, insgesamt 1.000.000 gespeicherte Bewegungen, 128 MB entpackter Bahnblock, 24 MB Bahn-Binärblock vor Base64-Kodierung, 50 MB Gesamtprojekt. Überschreitung bricht Speichern ab, statt passende Bahnen still wegzulassen. Andere Berechnungsversionen können erneutes Berechnen verlangen. Abtragssimulation wird erneut abgeleitet; kein gespeicherter Abtragfilm. Keine neue NC-/Maschinen- oder Kollisionsfreigabe.
