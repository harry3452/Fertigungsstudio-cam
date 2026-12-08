# Aktueller Stand

[English](STATUS.en.md)

**Keine Maschinentests:** Der aktuelle Entwicklungsquellcode sperrt den NC-Export für Fräsen und Drehen. Berechnung, Simulation und nummerierte Textvorschau bleiben verfügbar. Keine Freigabe über Einstellungen. Bereits veröffentlichte 0.3.8-Downloads enthalten diese Sperre noch nicht. [Details](preview-lock-2026-12-08.md).

Persönliche Entwicklerpakete behalten den NC-Export für Software-/Postprozessortests und sind von der gesperrten Weitergabeversion getrennt. [Build-Varianten](ui-build-variants-2026-12-08.md).

**Windows- und Linux-Vorschau 0.3.8 am 07.12.2026 veröffentlicht.** Beide Pakete enthalten dieselben gemeinsamen Oberflächenbytes. [Release und Prüfungen](release-0.3.8-2026-12-07.md).

- Vollständiger Windows-Installer/Voll-ZIP und natives Linux-Paket, getrennte Updatekanäle und Fehler-/Ideenformulare.
- Werkzeug-/Material-/Halterbibliotheken, grafische Werkzeugwahl, Maschinenprofile und Maßprüfung; DE/EN-Einstellungen.
- Zylinder oder Quader als Rohteil, Prüfung tatsächlicher Modellpunkte, runde Anzeige/Materialabtrag und v11-Zylinderprojekte. Fräsbahnen nutzen noch die Rechteckhülle; zusätzliche Luftwege sind möglich.
- Sieben experimentelle 3D-Verfahren mit Polygonbereichen/Aussparungen, XY-/Z-Aufmaß, passenden Winkel-/Einwegbahnen, geprüfter Schrupp-Rampe/Helix und theoretischem Kugel-/Torus-Schlichtabstand.

## Prüfungen

39 numerische JS-Suiten, zehn C#-Updateprüfungen, native Windows-Oberfläche vor/nach Neuinstallation, STEP/DXF/CAM, Speicherschutz, echtes Upgrade 0.3.7→0.3.8 sowie Deinstallation mit erhaltener zusätzlicher Datei bestanden. Alle 10.741 installierten Dateien stimmen mit dem Manifest überein. Nativer Linux-Build, sieben Protokoll-/Updatetests, eingefrorene Qt-/CAM-/STEP-/DXF-Laufzeit und gemeinsame JS-Prüfungen bestanden. Originale Windows-/Linux-0.3.7-Updater erkennen die neuen öffentlichen Dateien mit korrekten Hashes; Downloadendpunkte und Prüfsummen geprüft. Die unabhängige Benutzerinstallation blieb unverändert.

Der Benutzer meldet die neuen Bedienelemente als vorhanden. Umfangreiche menschliche Funktionstests der neuen Strategien sowie Linux-Arbeitsplatz-/Grafik-/Hardwareabnahme bleiben offen. Frühere positive Werkzeug-/Tascheneinstiegsrückmeldungen sind keine vollständige Fallabnahme.

## Grenzen

Veröffentlichtes 0.3.8: Entwicklungsvorschau, keine Maschinenfreigabe. Alle 26 experimentellen Strategien bleiben ohne NC. Kein allgemeiner Halter-/Spannmittel-/Rohteilkollisionsnachweis, fertiges 5-Achs-/Laser-NC, exaktes Freiform-/Restmaterialmodell oder allgemeine Kontur-Rampe/Helix. Drehwerkzeugdarstellung, SpacePilot-Navigation und modellabhängige STEP-Auswahl bleiben offen. Kein sauberer Windows-VM-Test. Herkunft/Quell-Neuaufbau historischer Windows-CAM-/STEP-Laufzeit bleibt separat offen. Anwendung/Setup unsigniert; früheres Avast-Analyseergebnis nicht übermittelt. [Aufgaben](../TASKS.md) · [Archiv](archive/README.md).

## Lokales Testupdate: Drehsimulation

Gemeinsame Simulationsbedienung und rotationssymmetrischer Materialabtrag vorbereitet; automatisiert geprueft, Benutzertest und native Linux-Pruefung des neuen Pakets offen. Noch nicht im 0.3.8-Download. [Umfang und Grenzen](turning-simulation-2026-12-07.md).

## Neuer lokaler Teststand: Werkzeug, Prüfung und NC

Gemeinsame Rechengeometrie, begrenzte Kollisionsprüfung mit Abbruch, manuelle Mehrwerkzeug-Frässetups und eigener Mach4-Dreh-Testpost für sechs Verfahren eingebaut. 44 numerische Suiten und Browserabläufe bestanden. Benutzertest/native Linux-Prüfung offen; nicht im öffentlichen 0.3.8-Installer. Keine Maschinenfreigabe, kein Gewinde-NC, keine automatische M6-Folge. [Bedienung und Grenzen](tooling-collision-nc-2026-12-07.md).

## Zwei-Werkzeug-Prüffall, 08.12.2026

Echte Rust-Berechnung von Planen und Außenkontur mit zwei Werkzeugen geprüft. Wechselmodus/RPM/H beim Wiederöffnen des Posts korrigiert. Testprojekt mit gespeicherten Bahnen und identischem NC nach Datei-Rundlauf vorbereitet; Benutzertest offen. [Anleitung und Ergebnis](two-tool-acceptance-2026-12-08.md).
