# Aktueller Stand

[English](STATUS.en.md)

**Windows-Vorschau 0.3.7 — als Windows-Vorschau veröffentlicht.** [Releasebericht](windows-release-0.3.7-2026-12-06.md). Linux 0.3.7 mit derselben Oberfläche ist als automatisiert geprüfte Vorschau veröffentlicht; menschliche Abnahme offen. [Linux-Bericht](linux-release-0.3.7-2026-12-06.md).

- Vollständiger Windows-Installer mit CAM, STEP/DXF, automatischer/manueller Updateprüfung und Fehler-/Ideenbuttons.
- Bebilderte Maschinenbibliothek und optionale Drehzahl-/Vorschubgrenzen. Projekte mit Grenzen verwenden v8.
- Werkzeugeditor mit Reitern, schattierter Vorschau und Profilen. Fräser/Bohrer positiv beurteilt. Drehdarstellung weiterhin unbefriedigend und zurückgestellt.
- Taschen-Rampe/Helix und Kurzschneidenprüfung wiederholter Tiefenlagen mit positivem erstem Benutzereindruck. Vollständige Fallabnahme offen. Alte gespeicherte Bahnen neu berechnen.
- 35 numerische Suiten und echte Browser-CAM-/NC-Abläufe bestanden. Native Paket-/Installations-/Updatetests separat im Releasebericht.

## Grenzen

Entwicklungsvorschau, keine Maschinenfreigabe. Kein allgemeiner Halter-/Spannmittel-/Rohteilkollisionsnachweis.26 experimentelle Strategien bleiben von NC ausgeschlossen; keine fertige 5-Achs- oder Laser-NC-Ausgabe. Allgemeine Kontur-Rampe/Helix noch nicht umgesetzt. Detailprofile derzeit im Werkzeugeditor, Simulation mit vereinfachten Hüllen. SpacePilot und modellabhängige STEP-Auswahl offen. Kein Clean-Windows-VM-Test.

Anwendung und Setup unsigniert. Avast-Analyse eines Testers zu 0.3.6 weiterhin offen; kein bestätigter Fund bekannt. [Aufgaben](../TASKS.md) · [Archiv](archive/README.md).

## Entwicklung: 3D-Fräs-Testupdate

Sieben 3D-Verfahren mit tatsächlichen Polygonbereichen/Aussparungen, XY-/Z-Aufmaß und je nach Verfahren Winkel/Einwegbahnen. Einfrieren der Werkzeugwahl beim Berechnen behoben. 36 numerische Suiten und vier Browserabläufe bestanden; Benutzer-/neuer nativer Linux-Test offen. Neue 3D-Projekte v9; öffentliche Vollpakete bleiben 0.3.7. [Umfang und Nachweise](milling-regions-2026-12-06.md).
