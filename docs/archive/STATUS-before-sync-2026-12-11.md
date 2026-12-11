# Aktueller Stand

Kachelauswahl öffnet beim Überfahren mit Schließverzug; direkte Aktionen bleiben per Klick. Isoliert im Browser geprüft, Benutzerabnahme offen. [Details](../menu-hover-2026-12-11.md).

Projektspeicherung prüft vollständige Inhalte, nennt fehlende aktuelle Bahnen und zeigt Schreibfehler sichtbar. Weitere Bohr-/2D-/3D-Bahnen wiederherstellbar; alle26 Strategiearten geprüft. Benutzerabnahme offen. [Details](../project-save-2026-12-11.md).

STEP-Bodenzuordnung für zugeschnittene Taschenketten korrigiert; CAD-/Modellprüfung bleibt aktiv. Falsche Auswahl markiert die Bodenauswahl statt Tiefenzustellung. Automatisierte STEP-Prüfungen bestanden; Benutzer bestätigt Bodenauswahl und Vorschauablauf Tasche → Teilkontur → volle Außenkontur. [Details](../pocket-floor-match-2026-12-11.md).


Lokale Änderungen bleiben unveröffentlicht. Kantenanzeige vom Benutzer bestätigt. Neu im Teststand: engere Modellwand schützt Taschenfasen, auch beim Schlichten; Modelltaschen und Schlichtbahnen neu berechnen. Links+rechts ziehen verschiebt Modell und Simulation. Automatisiert geprüft; Fasenschutz und Zwei-Tasten-Verschieben vom Benutzer bestätigt. Lange Berechnung bleibt bis zur abschließenden Systemoptimierung offen. [Details](../pocket-chamfer-pan-2026-12-11.md).

[English](../STATUS.en.md)

**Öffentliche Windows- und Linux-Vorschau 0.3.9 am 08.12.2026 veröffentlicht.** Beide Pakete enthalten dieselben gesperrten Oberflächenbytes. [Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.9-preview.20261208) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.9-linux-preview.20261208).

**Keine Maschinentests. Öffentlicher NC-Export vollständig gesperrt**, einschließlich Fräsen und Drehen. Nummerierter Prüftext, Berechnung, Simulation und Projekte bleiben nutzbar. Keine Einstellung oder Bestätigung entsperrt die Ausgabe. Frühere Downloads benötigen ein Update. Persönliche Entwickler-Builds bleiben getrennt.

## Enthalten

- Vollpakete/Laufzeiten und getrennte Windows-/Linux-Updatekanäle; Fehler-/Ideenformulare.
- DE/EN-Oberfläche, Werkzeug-/Material-/Halterbibliotheken, Live-Werkzeugeditor, Maschinenprofile, Zylinder-/Quaderrohteil, STEP-/DXF-Import und gespeicherte Bahnen.
- Fräs-/Bohr-/experimentelle 3D-/Dreh-/Laservorschauen, gemeinsame Drehsimulation und rotationssymmetrischer Materialabtrag.
- Nominale Baugruppengeometrie, begrenzte Worker-Kollisionsprüfung, Mehrwerkzeug-Postprüfung und wiederhergestellte gespeicherte Postwerte.

## Automatisierte Prüfungen

47 numerische JS-Suiten, 10 C#-Updaterprüfungen, Public-/Private-Buildprüfungen und Browserabläufe bestanden. Native Windows-Oberfläche vor/nach Installation und Exportsperre, CAM/STEP/DXF, echtes Update0.3.8→0.3.9, Prüfsummenabwehr, erhaltene Projekt-/Profilmarker, vollständiges Installationsmanifest und Deinstallations-Datenerhalt bestanden. Benutzerinstallation unverändert. Native Linux-Qt-/CAM-/STEP-/DXF-Prüfung, Sperre, sieben Protokoll-/Updatetests, eingefrorene Payload und öffentliche Dateihashes verifiziert. [Details](../release-0.3.9-2026-12-08.md).

## Grenzen

Softwarevorschau, keine Maschinenfreigabe. Kollisionsprüfung ist begrenzt/konservativ und beweist keine Maschinen-, beliebige Spannmittel- oder vollständige Halterfreiheit. Zylinderfräsen nutzt Rechteckhüllen; Drehabtrag ist rotationssymmetrisch. Kein vollständiges5-Achs-/Laser-/Gewinde-NC, exaktes Freiform-/Restmaterialmodell oder allgemeine Kontur-Rampe/Helix. Drehwerkzeuggrafik, SpacePilot-Navigation und modellabhängige STEP-Auswahl bleiben offen. Kein sauberer Windows-VM- oder breiter menschlicher Linux-Hardwaretest. Binärdateien unsigniert; Quell-Neuaufbau historischer Windows-CAM-/STEP-Laufzeit weiter offen.

[Aufgaben](../../TASKS.md) · [Archive](../archive/README.md) · [Build-Varianten](../ui-build-variants-2026-12-08.md)

Benutzertest 11.12.2026: Planen, Außenkontur, Taschen mit/ohne Inseln und überwiegendes Schlichten laufen laut Benutzer im Gesamtprojekt. Codeanzeige noch offen. Die gelieferte Datei fast komplett.fscam enthält jedoch nur zwei Bearbeitungen (Planfräsen/Außenkontur) und eine gespeicherte Konturbahn; der vollständige getestete Stand ist darin noch nicht nachgewiesen. Simulationsfeinheit bleibt auf Benutzerwunsch bis zur späteren Optimierung offen. Kein Upload.
