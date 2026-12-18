# Aktueller Stand

## 18.12.2026 · [0.3.13](release-0.3.13-2026-12-18.md)

NC-Export ist für unterstützte Fräs- und Drehbearbeitungen für alle verfügbar. Jedes Programm vor dem Einsatz prüfen. Tests auf eigene Gefahr.

[Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.13-preview.20261218) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.13-linux-preview.20261218)

## 14.12.2026 · 0.3.12

**0.3.12 korrigiert die gespiegelte 3D-Ansicht.** Gespeicherte Projekte an einem bekannten Werkstücknullpunkt prüfen und Bahnen neu berechnen.

[Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.12-preview.20261214) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.12-linux-preview.20261214) · [Details](release-0.3.12-2026-12-14.md)

Beide Pakete verwenden dieselbe öffentliche Oberfläche mit gesperrtem NC-Export. Alle 78 gemeinsamen Testsuiten bestanden. Unter Windows wurden Neuinstallation, Update von 0.3.11 und Deinstallation geprüft. Linux bestand die nativen Pakettests. Beide Updater aus 0.3.11 erkannten das passende Paket samt Prüfsumme. Nur Softwaretests. Keine Maschinentests.

## 13.12.2026 · Öffentliche Vorschau 0.3.11

[Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.11-preview.20261213) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.11-linux-preview.20261213) · [Details](release-0.3.11-2026-12-13.md) · [English](STATUS.en.md)

Beide Pakete verwenden dieselbe Oberfläche. Alle 76 gemeinsamen Testreihen bestanden. Die automatisierten Windows-Tests umfassten Neuinstallation, Update von 0.3.10 und Deinstallation mit Erhalt eines Testprojekts. Linux bestand die nativen Desktoptests. Beide Updater aus 0.3.10 erkannten das passende Paket samt Prüfsumme. Der Anwender bestätigte den Windows-Entwicklungsstand im eigenen Arbeitsablauf. Öffentliche Pakete sperren den NC-Export. Keine Maschinentests.

Ältere Einträge beschreiben den Stand zum Zeitpunkt der jeweiligen Änderung.

## 13.12.2026 · Rückmeldung zur Windows-Version

Der Anwender hat den aktuellen Windows-Entwicklungsstand im eigenen Arbeitsablauf bestätigt. Die Rückmeldung gilt für die gemeinsam verwendeten Funktionen. Der native Linux-Test und die Maschinenfreigabe bleiben separat.

## 13.12.2026 · Zylinderbahnen · [English](STATUS.en.md)

Z-Rundmaterial beim Flächenschruppen, Wirbelfräsen, Planen, Schlichten, bei der Rohteil-Außenkontur und bei 3D-Flächenbahnen berücksichtigen. Werkzeugüberlauf und Anfahrwege bleiben möglich. Modellkonturen und Bohrpositionen bleiben maßgeblich. Gespeicherte Bahnen im Projekt neu berechnen. Nur Vorschau. Der Anwender hat das Fräsbeispiel mit Rundmaterial in der installierten Version bestätigt.

## 13.12.2026 · DXF-Übernahme · [English](STATUS.en.md)

DXF-Vorschau und Prüfbestätigung lösen beim Übernehmen keine Speicherabfrage für ein unverändertes Projekt aus. Bei ungespeicherten Projektänderungen bleibt die Warnung aktiv. Abbrechen erhält die Vorschau. Im Windows-Gesamttest bestätigt.

## 13.12.2026 · Setup-Ansicht · [English](STATUS.en.md)

Ansicht nach Übernahme im Setup pro Projekt wählen. Fräsen zeigt Z+ nach oben, Drehen die positive Spindelachse nach rechts. Automatisch behält das bisherige Verhalten. Die Auswahl betrifft nur die Kamera. Im Windows-Gesamttest bestätigt.

## 13.12.2026 · Werkzeugformen · [English](STATUS.en.md)

3D und Materialabtrag zeigen auch Werkzeuge ohne hinterlegte Auskraglänge mit Schneidenprofil und Schaft. In diesem Fall wird die Gesamtlänge angezeigt. Gewinderillen schematisch. Maßprüfung und Bahnen unverändert. Darstellung in der installierten Version vom Anwender bestätigt.

## 13.12.2026 · Werkzeugvorschau · [English](STATUS.en.md)

Werkzeugvorschau beim Überfahren und im Strategiereiter. Metalloptik und schematische Schneiden in der Simulation. Bahnberechnung unverändert. Darstellung in der installierten Version vom Anwender bestätigt.

## 13.12.2026 · Kugelfräser · [English](STATUS.en.md)

Kugelfräser · Halbkugel mit gleichmäßigen Winkelschritten und radialen Normalen in 3D-Ansicht und Materialvorschau. Gespeicherte Werkzeugform auch bei fehlenden Schaftdaten berücksichtigen. Keine Änderung der Bahnberechnung. Darstellung in der installierten Version vom Anwender bestätigt.

## 13.12.2026 · Sollkontakt · [English](STATUS.en.md)

Außenrundung abzeilen · Neben Schnitt zwischen Sollkontakt und Werkzeugspitze wechseln. Die grüne Kontaktlinie zeigt die nominelle Rundung ohne Normalabstand. Werkzeug, Koordinaten, Anfahrt und Materialabtrag folgen der berechneten Spitzenbahn. Geprüft mit R 0,5 und Kugelfräser Ø 4 mm. Im Windows-Gesamttest bestätigt.

## 13.12.2026 · Rundungsvorschau · [English](STATUS.en.md)

3D Wasserlinie · Die Rundungsvorschau folgt Größe und Position der Modellansicht. Auswahl per Oberkante, Unterkante und Fläche sowie Fenstergrößen bei 100, 125 und 150 Prozent im Browser geprüft. Bahnberechnung unverändert. Im Windows-Gesamttest bestätigt.

## 13.12.2026 · Rundungsauswahl · [English](STATUS.en.md)

3D Wasserlinie · Außenrundung abzeilen. Unter Geometrie Oberkante, Unterkante oder Rundungsfläche anklicken. Alte Auswahl neu setzen. STEP-Erkennung für vorgeräumte 90°-Außenrundungen aus Kreisbögen mit einheitlichem Radius. Dünne Linien zeigen den Sollkontakt. Berechnung mit Kugelfräser und 0,006 mm Normalabstand zur angenäherten Kontur. Halteplatte mit 40 Flächen von Z 6 bis Z 5,5 und R 0,5 mm getestet. Nur Vorschau ohne Halter- und Spannmittelprüfung. Im Windows-Gesamttest bestätigt.

## 13.12.2026 · Abzeilen · [English](STATUS.en.md)

3D Wasserlinie · Unter Geometrie Außenrundung abzeilen aktivieren und die obere, geschlossene Außenkante an der ebenen Fläche wählen. Für vorgeräumte 90°-Außenrundungen mit konstantem Radius und Kugelfräser. Kantenradius unter Höhen prüfen, beide Aufmaße auf 0 setzen. Halteplatte R 0,5 mm, Bogenabstand 0,08 mm, elf Umläufe. 0,009 mm zusätzlicher Normalabstand zur angenäherten Kontur. Nur Vorschau ohne Halter- und Spannmittelprüfung. Im Windows-Gesamttest bestätigt.

## 13.12.2026 · Rohteilrand · [English](STATUS.en.md)

Flächenschruppen am offenen Rohteilrand · Automatisch erkannte Aufbauten dürfen den Rand berühren. Geschlossene Taschen behalten ihre Wandprüfung. Halteplatte von Z 3 bis Z 0 mit 1 mm Zustellung und Ø 6 mm rechnerisch geprüft. Bestehende Bahnen neu berechnen. Nur Simulation, keine Spannmittelprüfung. Im Windows-Gesamttest bestätigt.

## 13.12.2026 · Radiuskanten · [English](STATUS.en.md)

Einzelkanten · Ebene am Modell wählen oder Z in der Liste einstellen. Einen Kreisbogen wählen, Lücken gerade verbinden ausgeschaltet lassen und Im Radius schließen anklicken. Orange Vorschau vor Übernahme prüfen. Gleichgerichtete Teilbögen auf gemeinsamem Kreis lassen sich verbinden. Kreise werden durch kurze Segmente angenähert. Rohteilmaß und Lage prüfen. Im Windows-Gesamttest bestätigt, nur Simulation.

## 13.12.2026 · Flanschkontur · [English](STATUS.en.md)

Flächenschruppen · Dichte, sternförmige Flanschkonturen werden bei der Zielerkennung aus der Modellprojektion mit 240 Stützpunkten umschlossen. Alte Bahnen neu berechnen. Halteplatte mit Start Z 6, Ziel Z 3, 1 mm Zustellung und Ø 3, 4, 6 und 8 mm rechnerisch geprüft. Engstellen können Restmaterial enthalten. Keine Spannmittelprüfung. Nur Simulation, Im Windows-Gesamttest bestätigt.

## 13.12.2026 · Setupansicht · [English](STATUS.en.md)

Setup übernehmen richtet die Kamera einmalig aus. Beim Fräsen zeigt die eingerichtete Seite nach oben, beim Drehen die positive Spindelrichtung nach rechts. Ohne Maschinenprofil entscheidet die Bearbeitung, ohne beides gilt Zylinderrohteil als Drehen. DXF und Laser starten in Draufsicht. Abbrechen löst keine Ausrichtung aus. Browserprüfung mit vier Drehwinkeln, Z-Umkehr und drei Drehachsen bestanden. Im Windows-Gesamttest bestätigt.

## 13.12.2026 · Schrupphöhen · [English](STATUS.en.md)

Flächenschruppen · Höhen. Start und Ende als Z ab Rohteilunterseite eingeben oder über Modellflächen und Kanten wählen. „Rohteil oben“ setzt den Start zurück. Erste Zustellung ab Start, letzte Bahn bei Endhöhe plus Bodenaufmaß. Ein tieferer Start setzt entsprechenden Vorabtrag voraus. Die Sicherheitshöhe bleibt auf die Rohteiloberseite bezogen. Automatisch, parallel zur langen Kante und Wirbelfräsen. Beispiel mit Z 10 bis Z 5, Zustellung 3 und Bodenaufmaß 0,2 mm im Browser geprüft. Im Windows-Gesamttest bestätigt.

## 13.12.2026 · Fasenkanten · [English](STATUS.en.md)

STEP-Kantenauswahl. Waagerechte Ränder von Fasen und Seitenflächen stehen auch als Einzelkanten auf ihrer Z-Ebene bereit. Für geschlossene Konturen rekonstruiert die Auswahl eindeutige Ringe bis 512 Punkte bei erkannter Materialseite. Mit der Maus auf eine Kontur zeigen, bei mehreren Treffern mit Tab oder Umschalt+Tab wechseln, Z prüfen und klicken. Einzelkanten über die passende Z-Ebene wählen. Browserprüfung mit 0,1-mm-Fase bestanden. Im Windows-Gesamttest bestätigt.

## 13.12.2026 · Gesamte Rohteilfläche · [English](STATUS.en.md)

Flächenschruppen · Automatisch nach Zielhöhe. Die gesamte Rohteilfläche einschließlich der Ecken wird bis zur Zielhöhe unter Berücksichtigung der Aufmaße bearbeitet. Bei einem runden Bund laufen die Bahnen von außen nach innen. Bestehende Bahnen neu berechnen. Halteplatte mit Ø 6 mm, Rohteil 40 × 40 × 9 mm und Ziel Z 6 mm rechnerisch geprüft. Alle 122.636 Rasterpunkte ab Radius 11,02 mm erreicht, beide Zustellungen außerhalb. Keine Halter- oder Spannmittelprüfung. Im Windows-Gesamttest bestätigt, nur Simulation.

## 13.12.2026 · Flächenschruppen nach Zielhöhe · [English](STATUS.en.md)

Flächenschruppen · Automatisch nach Zielhöhe. Zielfläche wählen und Bahn neu berechnen. Die Projektion schützt Aufbauten oberhalb der Ebene. Bei einem einzelnen erkannten Rundbund mit umlaufender Fläche folgt die Spirale von außen der äußeren Hüllkurve bis zum Bund. Sie kann über die gewählte Fläche hinausreichen, auch über Bohrungen. Rohteilecken außerhalb der Fläche können stehen bleiben. Sonst parallele Bahnen mit geprüften Verbindungen. Keine konstante Eingriffsregelung. Bei fehlendem Außenweg bricht die Berechnung ab. STEP-Test mit Ø 6 mm auf 40 × 40 × 9 mm, Ziel Z 6 mm, zwei Lagen, zwei Außenanfahrten. Im Windows-Gesamttest bestätigt. Keine Maschinenfreigabe.

## 13.12.2026 · DXF-Flansch · [English](STATUS.en.md)

Zeichnung importieren erkennt versuchsweise runde Flanschplatten aus drei DXF-Ansichten in mm. Erforderlich sind zwei nebeneinander liegende Stirnansichten mit Lochkreis und regelmäßigen Ausnehmungen sowie die Seitenansicht unter der Oberseite. Die Erkennung verwendet Kreise, Bögen und gerade Segmente auf einer gemeinsamen Geometrieebene. Maßtexte werden nicht gelesen. Maßstab, Durchgangsbohrungen, durch Symmetrie ergänzte Übergänge, 45°-Fase und Stufen vor Übernahme oder STEP-Speicherung prüfen. Bei unklarem Maßstab selbst wählen. Die Vorschau beginnt auf der Unterseite. Die klassische Extrusion bleibt verfügbar. 21 Python-Tests und STEP-Vergleich am Beispiel Ø 38 × 9 mm bestanden. Browser mit eingespielten CAD-Antworten geprüft. Im Windows-Gesamttest bestätigt.

## 13.12.2026 · Drehkamera · [English](STATUS.en.md)

Die Drehsimulation startet mit Platz für Schneidplatte und Halter. Isometrisch stellt diesen Ausschnitt in 3D und Materialabtrag wieder her. Bei gleicher Drehachse bleibt der gewählte Blickwinkel zwischen Bearbeitungen erhalten.

## 13.12.2026 · Drehfutter und Ansichten · [English](STATUS.en.md)

Beim Drehen zeigen Vorne und Hinten die freie Stirnseite und die Futterseite. Beide Ansichten folgen der Drehachse in Bearbeitung und Simulation.

## 13.12.2026 · Aufklappmenüs · [English](STATUS.en.md)

Aufklappbare Bereiche erhalten einen Rahmen und einen Pfeil rechts. Die ganze Zeile lässt sich anklicken. Die bisherigen Voreinstellungen bleiben erhalten.

## 13.12.2026 · Drehansicht · [English](STATUS.en.md)

Drehsimulation: In der isometrischen Standardansicht der Stufenwelle sind die Schneidplatte und die Bahnen vorne unten sichtbar. 3D und Materialabtrag verwenden dieselbe Ausrichtung. Kamerasteuerung und Bahnkoordinaten bleiben erhalten.

## 13.12.2026 · Berechnung und Simulation · [English](STATUS.en.md)

Taschen und 3D-Fräsen überspringen unnötige Geometrieprüfungen. Gleiche Bahndaten in neun Vergleichsfällen. Bei fehlendem Nachweis des seitlichen Eingriffs bleibt die Bahn gesperrt und die Meldung nennt die XY-Position. Die WebGL-Vorschau zeigt Lichtreflexe an Wänden und unterscheidet beim Drehen Rohteil und bearbeitete Flächen anhand des Radius und der Stirnposition. [Messwerte](strategy-benchmark.md)

## 12.12.2026 · Gemeinsame Ansicht · [English](STATUS.en.md)

Der Benutzer hat die Ansichtswechsel unter Windows mit Stand `731c4fe` bestätigt. Separate Browsertests prüften die Bildschirmpositionen der Referenzpunkte. Der native Linux-Test steht aus.

Bearbeitung, 3D-Werkstück und Materialabtrag teilen Drehung, Zoom und Verschiebung. Die 2D-Bahnansicht hat eine eigene Projektion. Beim Zurückwechseln bleibt die 3D-Ausrichtung erhalten. Isometrisch und Einpassen bleiben manuell verfügbar.

## 12.12.2026 · Stechkanten · [English](STATUS.en.md)

Der Benutzer hat die Korrektur unter Windows mit Stand `0f265a1` bestätigt. In `881985a` war der Auswahlring versetzt. Separate Browsertests bestätigten die 3-mm- und 5-mm-Nuten an Testteil 15. Der native Linux-Test steht aus.

Einstechen und Abstechen · Markierungen passen zum Modellfenster. Verdeckte Kanten werden beim Anklicken übersprungen. Bei verfügbaren STEP-Ringen übernimmt ein Klick neben der Kante keine zufällige Z-Position.

## 12.12.2026 · Stechpositionen · [English](STATUS.en.md)

Einstechen und Abstechen · Unter Geometrie Startposition und Endposition am Modell wählen. Der Abstand in Z bestimmt die Breite. Bei nur einer Auswahl gilt die eingestellte Breite. Beim Einstechen lässt sich der Nutgrund über den Durchmesser wählen. Esc beendet die Auswahl.

## 12.12.2026 · Simulationskanten · [English](STATUS.en.md)

Kanten zeigt beim Drehen die Ränder des Restmaterials und freigelegte Modellkanten. Beim Laser bleiben sichtbare DXF-Layer auch in der Materialvorschau als Referenz verfügbar. Der Schalter wirkt nur auf die Darstellung. Am Ende wird das Materialbild mit geglätteten Konturen und ohne künstliche Bürststruktur dargestellt. Das berechnete Restmaterial bleibt unverändert.

Der Benutzer bestätigt, dass die bisher erprobten Drehfunktionen im installierten Windows-Stand (52577e6) funktionieren. Die Oberfläche entspricht dem Sammelupdate Drehprofil-Aufmass. Einzelne Testfälle und der native Linux-Test bleiben offen. Die lokale Vorschau hat keine Maschinenfreigabe.

## 12.12.2026 · Axiales Aufmaß · [English](STATUS.en.md)

Ein kürzeres Hüllprofil behält seine Lage im längeren Rohteil. Vorne und hinten verbleibendes Aufmaß wird in der Profilvorschau angezeigt. Modellprofil erneut übernehmen und Bahnen berechnen. Mit 60 mm in 61 mm geprüft.

## 12.12.2026 · Mausrichtung · [English](STATUS.en.md)

Freies Drehen folgt horizontal der Maus. Links und rechts vor dem Setup und in der Drehstrategie im Browser geprüft.

## 12.12.2026 · Drehrohteil · [English](STATUS.en.md)

Die Dreh-Gesamtsimulation toleriert Rundungsabweichungen bis 0,00001 mm. Das Modellprofil behält die Rohteilmaße. Bei abweichenden Maßen unter Geometrie die Werte der ersten Drehbearbeitung übernehmen, prüfen und neu berechnen. Browserprüfung mit drei und sieben Bearbeitungen bestanden.

## 12.12.2026 · Freies Drehen nach Import · [English](STATUS.en.md)

Rechte Maustaste dreht geladene 3D-Modelle bereits vor dem Setup frei um die Bildschirmachsen. Mit beiden Maustasten verschieben. Im Browser vor dem Setup und in der Drehstrategie geprüft.

## 12.12.2026 · Zustellung beim Drehen · [English](STATUS.en.md)

Alle sieben Drehstrategien zeigen die Zustellung unter Bahnen. Plandrehen stellt axial in Z zu. Beim Profilschlichten kann man das radiale Schlichtaufmaß nach maximaler Zustellung oder Gangzahl verteilen. Eingabe der Zustellung aktiviert die automatische Gangzahl. Bestehende Projekte behalten den manuellen Modus. Bahnvergleich und gemeinsame Materialsimulation bestanden.

## 12.12.2026 · Drehen beim Einrichten · [English](STATUS.en.md)

Freies Drehen um die Bildschirmachsen mit rechter Maustaste in Setup, Drehstrategie und bei Rundmaterial. Horizontale und vertikale Drehung sowie Verschieben im Browser geprüft.

## 12.12.2026 · Drehansicht · [English](STATUS.en.md)

Bahnen · XZ beim Drehen mit der Maus verschieben, am Mauszeiger zoomen und per Doppelklick einpassen. Browserprüfung für XZ, 3D und Materialabtrag bestanden.

## 12.12.2026 · Drehwerkzeuge · [English](STATUS.en.md)

55 Drehwerkzeugvorlagen mit gemeinsamer Schneidenkontur in Bibliothek, Editor und Drehvorschau. Neu ist DCMT070204 Rechts. Fehlende Kopfmaße sind schematisch und werden nicht für die Kollisionsprüfung ergänzt. Die Drehbahnen bleiben unverändert. Browser-Stichproben und Modultests bestanden.

## 12.12.2026 · Lokale Vorschau für 3D-Fräsen

- Parallel- und Kreuzschlichten erlauben kurze, gegen Modell und Bereich geprüfte Verbindungen. Der Kreuzwinkel steht zunächst auf 90°. Radial- und Spiralschlichten bieten Mittelpunkt im Rohteil, Startwinkel, Drehrichtung und Lauf nach innen.
- Beim Ebenenschruppen und der Restbearbeitung kann die Reihenfolge je Tiefenlage wechseln. Für Restmaterial zuerst eine Quelle mit größerem Werkzeug berechnen. Bei Wasserlinien lässt sich die Richtung umkehren. Gerade Abschnitte werden zusammengefasst.
- Die Bibliothek enthält sechs weitere Kugel- und sechs Torusfräser. Die Materialansicht berücksichtigt Kugel, Eckenradius und Kegel je Bearbeitung auch im gemischten Setup. Zum Test eine Erhebung mit Insel wählen und Einzel- und Setup-Ansicht vergleichen.
- Raster und obere Modellhülle sind Näherungen. Keine Hinterschnitte, Halterkollisionsprüfung oder 3D-NC. Vorhandene Bahnen für neue Einstellungen neu berechnen.


## 12.12.2026 · Laservorschau

Über Laser eine DXF öffnen. Sichtbarkeit und Rollen der Ebenen festlegen. Konturschnitt, Gravieren oder Markieren wählen. Linien direkt anklicken oder eine Ebene hinzufügen. Erst Übernehmen legt die Bearbeitung an. Reihenfolge und Einstellungen im Baum ändern. Sim spielt den gesamten Ablauf ab.

- Konturschnitt fährt geschlossene Linien nach Flächeninhalt von klein nach groß ab. Keine Schnittspaltkorrektur.
- Gravieren folgt Linien oder schraffiert Flächen im Wechsel mit wählbarem Winkel und Abstand. Verschachtelte Konturen sparen Inseln nach der Gerade-Ungerade-Regel aus. Markieren unterstützt auch offene Linien.
- Fein, Standard und Breit sind optische Strahlprofile. Die 2D-Oberfläche, Leistungsdarstellung und Zeitangaben sind schematisch. Keine thermische Berechnung, Durchtrennungsprüfung oder Maschinenausgabe. Gespeicherte Projekte erzeugen die Vorschau aus DXF-Konturen und Einstellungen erneut.


## 12.12.2026 · Drehvorschau

- Mit einem Z-Zylinder starten. Für das gesamte Setup müssen Rohteil-Ø, Länge und Vorbohrung in allen Bearbeitungen übereinstimmen. X ist ein Durchmesser, Z läuft ab null ins Negative. Testbeispiel Ø40 × 60 mm mit durchgehend Ø12 mm Vorbohrung.
- Plandrehen bietet einen letzten axialen Schnitt. Längsschruppen und Innendrehen können das Profil mit Aufmaß nachfahren. Neue Schlichtbearbeitungen übernehmen das letzte passende Schruppprofil und verteilen das radiale Aufmaß auf mehrere Gänge. Federschnitt optional.
- Einstechen und Abstechen unterstützen Spanbruch und sechs neue Plattenbreiten. Bei einem bereits gedrehten Absatz dessen Durchmesser unter Geometrie eintragen. Null nutzt das Rohteil. Vorherigen Abtrag am Absatz prüfen.
- Sechs Gewindevorlagen, Start-Z, Richtung, Steigung und Federschnitt. Die Materialansicht zeigt ein angenähertes eingängiges V-Außengewinde. Raster, Werkzeugform und Gewindevolumen sind Näherungen. Keine Kollisionsfreigabe oder synchronisierte Gewinde-NC. Nur in der Simulation testen.


## 12.12.2026 · Lokale Vorschau für acht Bearbeitungen

- Reiben und Ausspindeln verwenden das gewählte Fertigmaß und einen eigenen Rückzugsvorschub. Gleiche Bohrungen auf einer Höhe wählen, danach die untere Kreiskante für die gemeinsame Zielhöhe anklicken. Beim Gewindebohren folgt der Vorschub aus Drehzahl und Steigung.
- Helix-Bohrfräsen räumt Mitte und Boden in radialen Bahnen. Normale Nuten benötigen eine geschlossene konvexe Kontur. Die längste gerade Kante bestimmt die Richtung. Für Einbuchtungen Taschenfräsen nutzen. Gewindefräsen unterstützt Innen- und Außenbahnen.
- Die Fasenbreite bestimmt die Tiefe. Fasen und Gravuren können einer geschlossenen Kante oder einer offenen XY-Strecke folgen. Die Materialansicht berücksichtigt bei feinen V-Schnitten eine halbe Rasterzelle. Sie ist besonders bei engen Rillen und Gewinden angenähert. Gewindeflanken und Kollisionen werden nicht geprüft.
- Neu sind 13 Reibahlen, 13 Ausdrehwerkzeuge und 8 Gravierstichel. Beispiel für die Simulation mit Ø8 am Modell, Ø8 Reibahle oder Ausdrehwerkzeug, Ø3 Schaftfräser für die Helix und M8 × 1,25 zum Gewindetest. Neue Bearbeitung anlegen oder gespeicherte Bahnen neu berechnen. Nur für die Simulation, keine NC-Freigabe.


Lokale Vorschau · [Postprofile und Offline-Test](../windows/post-tools/README.de.md) mit editierbaren Ausgaberegeln und unabhängiger XYZ-Prüfung.

Lokale Vorschau · Einstellungen → Postprozessoren verwaltet 15 Fräs- und Bohrprofile. [Formate und Grenzen](post-profiles.md)

Lokale Vorschau · Fräsen und Bohren nutzen Werkzeugbewegungen für Schnittkanten, zusammenhängende Rampen und Spitzen sowie zusätzliche Randpunkte an Quadern. Beim Drehen werden lineare Kegel verbunden. Normal und Hoch verfeinern die Ansicht bei Pause. Die Vorschau bleibt rasterbasiert und eignet sich weder zur Maß- noch zur Kollisionsprüfung.

Lokale Vorschau · Werkzeugradien verfeinern die Darstellung von Schnittkanten und die Beleuchtung der Bohrungen. Kleine Details bleiben durch das Abtragsraster begrenzt. Werkzeugbahnen und berechnete Materialhöhen bleiben unverändert.

Lokale Vorschau · Der Materialabtrag zeigt Rohteil, Fräsflächen, Bohrungen und weiteren Abtrag in eigenen Farbtönen. Zurückspulen stellt frühere Oberflächen wieder her. Im Eilgang bleibt das Netz bei unverändertem Material erhalten. Farben zeigen den Bearbeitungsverlauf und erlauben keine Maßprüfung.

Gewindefräsen steht unter Fräsen direkt nach Nutfräsen. Gewindebohren bleibt unter Bohren.

Bohren → Bohrzyklus enthält Zentrierbohren, Tieflochbohren mit vollem Rückzug und Spanbruch mit kurzem Rückzug. Beim Zentrierbohren den gewählten NC-Zentrierbohrer prüfen und unter Höhen die Spitzentiefe eingeben. Nur Vorschau. Ältere Einzelstrategien bleiben erhalten.

Bohren bietet eine Sacklochvorschau mit flachem Schaftfräser in Bohrungsgröße. Prüfen, ob der Fräser über Mitte schneidet, und Eintauchvorschub angeben. Kein Durchbruch oder NC-Export. Für kleinere Werkzeuge Helix-Bohrfräsen verwenden.

Projekte akzeptieren alte und aktuelle Bohrdaten. Beim Speichern und Wiederöffnen eines STEP-Bohrprojekts bleiben ausgewählte Kanten, Spanbruch und berechnete Bohrbahn erhalten.

Ein unveränderter Programmstart lässt sich ohne Speicherabfrage schließen. Automatisch ergänzte Standardwerkzeuge gehören zum Ausgangsstand.

Bohren und Senken unterstützen die Materialvorschau. Ausgewählte Senkungen bleiben beim Auswählen weiterer Ringe markiert. [Details](countersink-2026-12-12.md)

Lokales Senken: Modellwahl mit Ø/Winkel/Vorbohrung, gleiche Senkungen und automatische Spitzentiefe. An echter STEP-Testplatte geprüft, Benutzertest offen. [Details](countersink-2026-12-12.md).

Lokales Bohren überarbeitet: Modellhöhenbezug, kompakte Reiter und Schnittwerte. Benutzertest offen; nicht veröffentlicht. [Details](drilling-2026-12-12.md).

Lokale Entwicklung: Taschen konturparallel oder mit geraden Bahnen entlang der langen Kante; Flächenschruppen kann der langen Rohteilseite folgen. Numerisch und mit echten Workern geprüft, Benutzertest offen. Nicht veröffentlicht. [Details](parallel-long-2026-12-12.md).

Lokale Entwicklung: kleine Restabnahmen und abschließender Konturumlauf nach Wirbelfräsen bei erhaltenem Aufmaß. 66 numerische Suiten und echte Workerprüfungen bestanden; Benutzertest offen. Nicht veröffentlicht. [Details](trochoidal-contour-2026-12-12.md).

Lokale Entwicklung: Wirbelfräsen als Bahnmethode bei Flächenschruppen, Taschen und Nuten; eigener Menüpunkt entfernt. Automatisch geprüft, Benutzertest offen. Nicht veröffentlicht. [Details](trochoidal-methods-2026-12-12.md).

Lokale Entwicklung: farbige Strategie- und Setup-Reiter im Stil der Strategiebilder. Browserprüfung bestanden, Benutzertest offen, nicht veröffentlicht. [Details](color-tabs-2026-12-12.md).

Lokale Korrektur: Neue Strategien bleiben bis zur Übernahme Entwürfe; Abbrechen/Schließen entfernt sie. Automatisch geprüft, Benutzertest offen, nicht veröffentlicht. [Details](strategy-draft-2026-12-12.md).

Lokale Entwicklung 12.12.: Übernehmen von jedem Reiter, Schnittwerte/Zusatzangaben eingeklappt. Automatisch geprüft, Benutzertest offen. Noch nicht in öffentlicher 0.3.10 enthalten. [Details](editor-folds-2026-12-12.md).

[English](STATUS.en.md) · Quellstand: **11.12.2026**

Öffentliche **Windows-/Linux-Vorschau 0.3.10 vom 11.12.2026** enthält den aktuellen Entwicklungsstand. Öffentlicher NC-Export bleibt gesperrt. [Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.10-preview.20261211) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.10-linux-preview.20261211). Native Builds, frische Windows-Installation, echtes Upgrade 0.3.9→0.3.10 und Erkennung durch die ursprünglichen Update-Clients beider Plattformen geprüft. [Release-Nachweise](release-0.3.10-2026-12-11.md).

## Bestätigter Entwicklungsstand

- Kachelmenüs öffnen beim Überfahren; Benutzer bestätigt Funktion am 11.12.2026. Direkte Aktionen bleiben per Klick. [Details](menu-hover-2026-12-11.md).
- Planen, Außenkontur, Taschen mit/ohne Inseln und überwiegendes Schlichten im beschriebenen Gesamtprojekt vom Benutzer als laufend bestätigt. Die Codeanzeige war dabei noch offen.
- Taschenbahnen räumen große Bereiche vor Zwischenräumen; geprüfte Verbindungen, Helix/Rampe/senkrechter Einstieg und Werkzeug-unten-Einstellung vorhanden. [Taschenbahnen](pocket-fronts-2026-12-11.md).
- Modellkantenketten, Brücken über offene Taschen, Modellhöhen statt Rohteilhöhen, STEP-Bodenzuordnung und Fasenschutz korrigiert. Bodenauswahl sowie Tasche→Teilkontur→volle Außenkontur und Verschieben mit beiden Maustasten vom Benutzer bestätigt. [Geometrie](pocket-floor-match-2026-12-11.md) · [Fasen/Navigation](pocket-chamfer-pan-2026-12-11.md).
- Gemeinsamer Abschluss für Setup/Strategien, kleine Symbolreiter, seitliche Hilfen, Fehlernavigation und lokale Diagnose.

## Speichern und Prüfungen

Speichern meldet Bearbeitungs-/Bahnanzahl und fehlende aktuelle Bahnen, prüft den vollständigen Inhalt und zeigt Fehler sichtbar. Bohr-/2D-/3D-Strategiebahnen und Drehvorschauen werden wiederhergestellt. Automatisierte Rückläufe mit 26 zusätzlichen Strategiearten, Fräsquellen+Schlichten, STEP-Daten, Schreibfehlern/Abbruch bestanden. **Benutzerabnahme des vollständigen Speichern/Wiederöffnens bleibt offen**; die gelieferte Datei enthielt nur zwei Bearbeitungen. [Details](project-save-2026-12-11.md).

64 numerische JavaScript-Suiten sowie Syntax und exakte Moduleinbettungen geprüft. 10 C#-Updaterprüfungen, native Linux-Tests und isolierte Windows-Installations-/Upgradeprüfungen bestanden. Menschliche Linux-Hardwareabnahme bleibt offen. [Release-Nachweise](release-0.3.10-2026-12-11.md).

## Offen

Keine Maschinenfreigabe. Kollisionsprüfung bleibt begrenzt; kein vollständiges 5-Achs-/Laser-/Gewinde-NC oder exaktes allgemeines Restmaterialmodell. Feinere Simulationskonturen und kürzere Bahnberechnung sind zurückgestellt. SpacePilot-Navigation, Drehwerkzeuggrafik, weitere Modell-/Geometrieprüfungen sowie vollständiger CAM-/STEP-Quell-Neuaufbau bleiben offen.

[Aktuelles Bild](images/cnc-pathforge-studio-2026-12-11.jpg) · [Aufgaben](../TASKS.md) · [Detailberichte](archive/README.md)
