# Standardwerkzeuge und Schnittwertrechner

[Deutsch](windows-standard-tools-2026-12-05.md) · [English](windows-standard-tools-2026-12-05.en.md)

Stand: 05.12.2026 · Entwicklungszweig dev/mach4-post-20261205 · Benutzertest offen.

## Enthalten

| Gruppe | Vorlagen |
| --- | ---: |
| Spiralbohrer HSS, HSSE-Co und VHM | 117: je 39 Größen von 1 bis 20 mm, Schritt 0,5 mm |
| Fräser | 135: Schaft, Schrupp, Kugel, Torus, Plan, Kegel, Fasen sowie Gewindewerkzeuge |
| Drehwerkzeuge | 42: Außen-/Innenhalter, Bohrstangen, Stech- und Gewindevarianten |

Die Bibliotheksliste und der Werkzeugeditor zeigen schematische SVG-Zeichnungen. Die Kontur passt sich den editierbaren Nennmaßen an. Es handelt sich um allgemeine Bauformen, keine verifizierten Artikel eines Herstellers. Die Darstellung erweitert weder die CAM-Geometrieunterstützung noch die Kollisionsprüfung; Drehen bleibt eine zukünftige CAM-Funktion.

## Benutzen

Beim ersten Start ergänzt das Update fehlende Vorlagen in den bestehenden Bibliotheken Fräser, Drehmeisel und Bohrer; eigene Werkzeuge und Materialwerte bleiben erhalten. Passende Bibliotheken werden am Namen erkannt, fehlende neu angelegt. Vor dem Ergänzen wird einmal eine interne Bibliothekssicherung gespeichert. Bei Speicherfehlern wird die Ergänzung abgebrochen. Halter und STEP-Halterdaten bleiben separat erhalten. Ein eigener Bibliotheksexport bleibt sinnvoll.

Alte Projekte können ihre eigene Werkzeugliste mitbringen: **Werkzeugliste → Standardwerkzeuge ergänzen**. Derselbe Button ergänzt später bewusst gelöschte Vorlagen wieder; ein normaler Neustart tut das nicht. Wiederholtes Ergänzen erzeugt keine Dubletten. Projekte können nun bis zu 3000 Werkzeuge enthalten; ältere Programmversionen mit 300er-Grenze können größere Projekte nicht öffnen. Nach Änderungen an Projektwerkzeugen vorhandene Bahnen vor dem Posten neu prüfen beziehungsweise berechnen.

**Werkzeug bearbeiten** enthält Vc, Drehzahl n, Vorschub F und eine optionale Drehzahlgrenze. Werte rechnen in beide Richtungen:

- Fräsen: F = n × z × fz, fz = F / (n × z).
- Bohren/Drehen: F = n × f; Vorschub pro Umdrehung statt Zahnvorschub.
- n = 1000 × Vc / (π × D); beim Drehen ist D der Werkstückdurchmesser, nicht der Halterschaft.

Beispiel: F600 mm/min, n12000 1/min, z2 ergeben fz0,025 mm/Zahn. Die Strategieübernahme bleibt manuell überschreibbar. Alte Bohrerprofile ohne explizite Einheit werden so umgerechnet, dass der bisherige Vorschub erhalten bleibt. Gewindewerkzeuge verwenden bei Umdrehungsvorschub ihre hinterlegte Steigung; das implementiert keinen Gewindezyklus.

## Startwerte und Dateien

Profile werden für erkannte Materialgruppen Aluminium, Stahl, Edelstahl, Guss und Kunststoff erzeugt. Unbekannte Materialien erhalten keine erfundenen Schnittwerte. Werte und Nenngeometrien müssen zum eigenen Werkzeug, Material und zur Maschine passen; insbesondere Wendeplatten-/Halterkombinationen sind Bauformvorlagen.

Die öffentlichen [JSON](../windows/catalogs/standard-tools-20261205.json)- und [CSV](../windows/catalogs/standard-tools-20261205.csv)-Listen enthalten ausschließlich allgemeine Vorlagen mit drei Beispielmaterialien, keine privaten Benutzerdaten. Die eingebaute Ergänzung verwendet die eigenen Materialien. CSV ist eine Nachschlageliste; JSON ist ein Austausch-/Referenzbestand, kein zusätzlich versprochener Importdialog.

## Prüfung und Update

Automatisiert bestanden: 22 JavaScript-Suiten; 67 Inline-Skripte syntaktisch geprüft, sechs kanonische Module sowie DE/EN-Kataloge identisch eingebettet. Echte Browserprüfungen decken bestehende Bibliotheken, Originaldatensicherung, Grafiken, fn-Migration, bidirektionale Rechnung, Drehzahlgrenze, englische Bedienelemente, unveränderte Benutzernamen und Speichern/Wiederlesen über 300 Werkzeuge ab. Bisherige Werkzeugübernahme in vier Strategiearten ebenfalls bestanden.

Kumulatives ZIP: CNC-PathForge-Standardwerkzeuge-Testupdate.zip im lokalen Update-Downloads-Ordner. Quellen: [Updater](../windows/updates/standard-tools-2026-12-05/Update-Standardwerkzeuge.ps1). Zwölf bekannte Ausgangsstände werden geprüft, Originaldatei vor Austausch gesichert; unbekannte Stände abgelehnt. Keine automatische Installation. main und vollständiger Installer 0.3.4 bleiben unverändert. Praxistest dieses Updates offen.

## Fachliche Grundlagen

[Sandvik: Fräsformeln](https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/milling-formulas-definitions) für n/F/fz; [Sandvik: Drehformeln](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-turning-metric-enu.pdf) für Umdrehungsvorschub. [Gühring-Bohrerkatalog](https://guhring.com.au/downloads/catalogues/Guhring-drills.pdf) als Referenz für übliche Bohrerfamilien und Standardlängen. [Dormer Pramet](https://www.dormerpramet.com/us/en/what-cutting-data-should-I-use-and-where-can-I-find-it/) erläutert werkzeug-/materialabhängige Schnittdaten. Unsere numerischen Startprofile sind allgemeine Vorlagen, keine übernommenen Herstellerempfehlungen.
