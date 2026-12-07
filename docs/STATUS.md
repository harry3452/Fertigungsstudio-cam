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

Sieben 3D-Verfahren mit Polygonbereichen/Aussparungen, XY-/Z-Aufmaß und passenden Winkel-/Einwegbahnen. Neu: geprüfte Rampe/Helix für Ebenen-/Restschruppen und theoretischer Rautiefenabstand für Kugel-/Torusschlichten. Einfrieren der Werkzeugwahl behoben. 38 numerische Suiten und sechs Browserabläufe bestanden; Benutzer-/neuer nativer Linux-Test offen. Einstieg/Qualität verwenden v10, andere 3D-Projekte v9. Öffentliche Vollpakete bleiben 0.3.7; 3D-NC bleibt gesperrt. [Umfang und Nachweise](milling-entry-quality-2026-12-06.md).

## Entwicklung: Zylinderrohteil

Setup mit Z-Zylinder, Durchmesser/Länge, passendem Umrahmen und Prüfung tatsächlicher Modellpunkte. Runder Rahmen/Draufsicht und maskierter Materialabtrag; CAM nutzt weiterhin die Rechteckhülle. Zylinderprojekte v11 mit gespeicherten Bahnen. 39 numerische Suiten und vier Browserabläufe bestanden; Benutzer-/neuer nativer Linux-Test offen. Öffentliche Vollpakete bleiben 0.3.7. [Umfang und Nachweise](cylinder-stock-2026-12-06.md).

Stand 07.12.: Benutzer meldet die Änderungen als vorhanden und bittet um Abschluss. Entwicklungszweig wird mit GitHub abgeglichen; umfassende Funktionsabnahme und neuer nativer Linux-Test bleiben offen.
