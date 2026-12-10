# Aktueller Stand

Lokales Setup-Update: gemeinsamer Entwurf über die Reiter, Weiter durch Aufspannung/Rohteil/Nullpunkt und einmal Setup übernehmen am Ende. Abbrechen stellt den ursprünglichen Stand einschließlich Ausrichtung wieder her. Automatisiert geprüft; Benutzer bestätigt die Bedienung als „viel besser“. Kein Upload. [Details](setup-workflow-2026-12-10.md).

Lokales Z-Aufmaß-Update: oben/unten unabhängig einstellen; Maßänderungen erhalten Bauteil-Z. Automatisches Planfräsen nutzt nur das obere Aufmaß. Automatisiert geprüft, Benutzertest offen. Kein Upload. [Details](stock-z-allowance-2026-12-10.md).

Lokales Testupdate 10.12.: Taschenraster erhält alle freien Abschnitte an Inseln; vollständige geprüfte Wand-/Inselumläufe mit gewählter Eintauchart. Reales Drei-Inseln-STEP und Materialabtrag automatisiert geprüft, Benutzer bestätigt die Verbesserung; vollständige Strategieabnahme offen. Alle gesammelten Änderungen weiterhin lokal, kein Upload. [Details](pocket-islands-2026-12-10.md).

[English](STATUS.en.md)

**Öffentliche Windows- und Linux-Vorschau 0.3.9 am 08.12.2026 veröffentlicht.** Beide Pakete enthalten dieselben gesperrten Oberflächenbytes. [Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.9-preview.20261208) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.9-linux-preview.20261208).

**Keine Maschinentests. Öffentlicher NC-Export vollständig gesperrt**, einschließlich Fräsen und Drehen. Nummerierter Prüftext, Berechnung, Simulation und Projekte bleiben nutzbar. Keine Einstellung oder Bestätigung entsperrt die Ausgabe. Frühere Downloads benötigen ein Update. Persönliche Entwickler-Builds bleiben getrennt.

## Enthalten

- Vollpakete/Laufzeiten und getrennte Windows-/Linux-Updatekanäle; Fehler-/Ideenformulare.
- DE/EN-Oberfläche, Werkzeug-/Material-/Halterbibliotheken, Live-Werkzeugeditor, Maschinenprofile, Zylinder-/Quaderrohteil, STEP-/DXF-Import und gespeicherte Bahnen.
- Fräs-/Bohr-/experimentelle 3D-/Dreh-/Laservorschauen, gemeinsame Drehsimulation und rotationssymmetrischer Materialabtrag.
- Nominale Baugruppengeometrie, begrenzte Worker-Kollisionsprüfung, Mehrwerkzeug-Postprüfung und wiederhergestellte gespeicherte Postwerte.

## Automatisierte Prüfungen

47 numerische JS-Suiten, 10 C#-Updaterprüfungen, Public-/Private-Buildprüfungen und Browserabläufe bestanden. Native Windows-Oberfläche vor/nach Installation und Exportsperre, CAM/STEP/DXF, echtes Update0.3.8→0.3.9, Prüfsummenabwehr, erhaltene Projekt-/Profilmarker, vollständiges Installationsmanifest und Deinstallations-Datenerhalt bestanden. Benutzerinstallation unverändert. Native Linux-Qt-/CAM-/STEP-/DXF-Prüfung, Sperre, sieben Protokoll-/Updatetests, eingefrorene Payload und öffentliche Dateihashes verifiziert. [Details](release-0.3.9-2026-12-08.md).

## Grenzen

Softwarevorschau, keine Maschinenfreigabe. Kollisionsprüfung ist begrenzt/konservativ und beweist keine Maschinen-, beliebige Spannmittel- oder vollständige Halterfreiheit. Zylinderfräsen nutzt Rechteckhüllen; Drehabtrag ist rotationssymmetrisch. Kein vollständiges5-Achs-/Laser-/Gewinde-NC, exaktes Freiform-/Restmaterialmodell oder allgemeine Kontur-Rampe/Helix. Drehwerkzeuggrafik, SpacePilot-Navigation und modellabhängige STEP-Auswahl bleiben offen. Kein sauberer Windows-VM- oder breiter menschlicher Linux-Hardwaretest. Binärdateien unsigniert; Quell-Neuaufbau historischer Windows-CAM-/STEP-Laufzeit weiter offen.

[Aufgaben](../TASKS.md) · [Archive](archive/README.md) · [Build-Varianten](ui-build-variants-2026-12-08.md)
