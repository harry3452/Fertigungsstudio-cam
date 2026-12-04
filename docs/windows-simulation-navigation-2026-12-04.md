# Materialsimulation bewegen

[English](windows-simulation-navigation-2026-12-04.en.md)

Materialsimulation bewegen: rechte Maustaste ziehen = drehen; Mausrad = am Mauszeiger zoomen; mittlere Taste oder Umschalt+rechte Taste ziehen = verschieben. Einpassen oder Doppelklick links stellt die Bildgroesse zurueck. Isometrisch/Draufsicht bleiben waehlbar. Kamera bleibt beim Abspielen, Rueckwaertsspringen und Sichtbarkeitsschaltern erhalten. Gleiche Navigation mit WebGL und Canvas-Ersatzdarstellung. Enthaelt Taschen-/Insel- und Oberflaechenupdate von gestern. Programm schliessen, ZIP ganz entpacken und Update-starten.cmd ausfuehren. Automatisch geprueft; Simulation vom Anwender am 04.12.2026 bestaetigt. Kein vollstaendiger Installer.

Gemeinsame Anzeigekamera fuer WebGL und Softwareprojektion; Zoom am Mauszeiger, Pointer-Capture mit Abbruch und unterdruecktes Seitenscrollen beim Zoomen. Geometrie, Abtragswerte und Werkzeugbahnkoordinaten werden nicht veraendert. Das zwischengespeicherte Rohteilnetz bleibt bei reinen Kamerabewegungen erhalten.

Pruefungen: material-camera.test.cjs verifies orbit, exact pan, cursor anchoring, resize persistence, fit and top projection. material-camera.browser.cjs uses actual right/middle mouse drag and wheel events, checks camera retention during playback, fit/top controls, unchanged toolpath and DE/EN controls. Passed with WebGL and forced Canvas fallback; no uncaught browser errors. Simulation in der installierten Benutzeranwendung am 04.12.2026 bestaetigt.

HTML SHA256 e7688ac2eb2f94ebb53ae8447a30f71fac4a8f0238705d2685a65eac68f66023. Update: Update-Downloads/CNC-PathForge-Simulation-Navigation-Update.zip.

Releaseumfang: Nur die bestaetigte Simulation wird nach main/0.3.3 uebernommen. Fruehere gemeinsame lokale ZIPs enthielten auch experimentelle Taschenaenderungen; diese sind von der Bestaetigung nicht umfasst.
