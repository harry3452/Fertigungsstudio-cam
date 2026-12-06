# Aktueller Stand

[Deutsch](STATUS.md) · [English](STATUS.en.md)

**Stand: 05.12.2026 · Windows-Entwicklungsvorschau 0.3.4**

## Enthalten

- Deutsch/Englisch, Programmeinstellungen und kompakte Feldhilfen.
- STEP-/STL-Import, Rohteil und Nullpunkt am großen Modell bei offener Einstellleiste.
- Werkzeug-/Halterverwaltung mit Bibliotheken und Materialwerten.
- Experimentelles Planen, Konturen, Taschen und Bohren sowie Bahnvorschau und Simulation.
- Automatische oder eigene Plan-Abtragstiefe, Kontur-Z unter der Rohteiloberseite, vollständige Bahnanzeige und seitliche Fehlerkarten.

## Bekannte Grenzen

- Entwicklungsvorschau ohne Maschinenfreigabe; keine geprüfte allgemeine NC-Ausgabe oder verlässliche Kollisionsprüfung.
- STEP-Flächen-/Geometrieauswahl benötigt weitere Praxistests. SpacePilot verbindet sich, steuert die Kamera beim Anwender aber noch nicht.
- 3+2/5-Achs-Bearbeitung, Drehen, Laserschneiden und SolidCraft-Integration sind Ziele, keine fertigen Funktionen.
- Der Installer enthält gepinnte ältere CAM-/STEP-Binärdateien. Ein vollständiger Quell-Neuaufbau bleibt [offen](https://github.com/harry3452/Fertigungsstudio-cam/issues/24).

## Am 04.12.2026 bestaetigt

Der Anwender hat die Simulation bestaetigt: geglaettetes Restmaterial, getrennt schaltbarer Fraeser/Halter sowie Drehen, Zoomen und Verschieben bei erhaltener Wiedergabeansicht. Der eigene Simulationsstand wurde nochmals mit WebGL/Canvas geprueft und nach main/0.3.3 uebernommen. Neue Taschen-/Insel- und DXF-Funktionen bleiben auf dem Entwicklungszweig im Benutzertest offen.

## Am 05.12.2026 bestaetigt

Der Benutzer bestaetigt normales Flaechenschruppen und den abschliessenden Konturgang um Aufbauten: „gefaellt mir und funktioniert“. Automatische Auswahl und parallele Raeumbahnen mit geschlossenem Konturgang je Tiefenlage sind damit im beschriebenen Test bestaetigt. Wirbelfraesen bleibt separat vorbereitet. [Umfang, Grenzen und Nachweise](windows-flaechenschruppen-2026-12-05.md). Keine allgemeine NC-/Maschinenfreigabe.

Separate Schlichtbearbeitung am 05.12.2026 ebenfalls vom Benutzer bestaetigt („funktioniert“). Verknuepfte Quelle, eigene Werkzeug-/Schnittwerte sowie Boden-/Wandschlichten sind im beschriebenen Praxistest bestaetigt. [Bedienung, Grenzen und Nachweise](windows-schlichten-2026-12-05.md). Keine pauschale Bestaetigung weiterer Modelle, Quelltypen oder NC-/Maschinensicherheit.

## Zum Test vorbereitet

Korrektur fuer Dialogverlust beim Markieren/Ersetzen von Eingabewerten vorbereitet. Mausmarkierungen erhalten Fenster und ungespeicherte Werte; bewusstes Schliessen bleibt. [Ursache/Pruefung](windows-eingabemarkierung-2026-12-05.md). Benutzertest offen.

Taschen-/Inselbedienung und inselgerechte Bahnberechnung als kleines Testupdate vorbereitet, noch nicht in Release 0.3.2. [Umfang und Nachweise](windows-taschen-inseln-2026-12-03.md). Benutzertest offen.

DXF-zu-Volumen-Integration als vollstaendiges lokales Testupdate mit portabler CAD-Komponente, linker Leiste und getrennter Entwurfsvorschau vorbereitet. [Umfang und Nachweise](windows-dxf-3d-2026-12-04.md); Benutzertest offen.

Erster 2,5D-adaptiver/trochoidaler Prototyp fuer offene Rohteilflaechen mit automatisch aus Zielhoehe und vollstaendigem Modell erkannten Aufbauten, seitlichem/Bodenaufmass und abbrechbarer Worker-Berechnung vorbereitet. [Umfang und Nachweise](windows-adaptiv-2026-12-05.md). Geschlossene adaptive Taschen/3D noch nicht verfuegbar, Benutzertest offen.

Adaptiv: Benutzer meldet Segmentabbruch; doppelte Trochoiden auf Rueckwegen korrigiert und automatisiert reproduziert/geprueft. Begrenzte Erweiterung fuer lange Adaptiv-Vorschaubahnen (490000 erzeugt/500000 Anzeige), Benutzer bestaetigt angezeigte Bahnen nach Erhoehen der Tiefenzustellung. Kleine Zustellungen koennen weiter am Budget scheitern; bessere Mengenabschaetzung/Fehlermeldung offen. Keine allgemeine Bahn- oder Simulationsfreigabe.

## Weiter offen

Aufmaß-/Schlicht-Erweiterung für Planen, Konturen und Taschen vorbereitet; Benutzertest offen. Genaues Restmaterial-/CAD-Modell bleibt offen. Die erste separate Schlichtbearbeitung fuer Flaechen-/Wirbelschruppen ist im beschriebenen Benutzertest bestaetigt; [Aufgaben](../TASKS.md).

## Prüfstand

Die sichtbaren Verbesserungen wurden positiv vom Anwender bewertet. Automatisierte Tests prüfen unter anderem Z-Bezüge, echte CAM-Konturberechnung, STEP-Auswahl, lange Bahnen und Fehlerkarten. ZIP/Installation/Start/STEP/Deinstallation wurden getrennt geprüft; kein Test auf einer sauberen Windows-VM.

[Release-Prüfsummen und Nachweis](../windows/installer/releases/0.3.4-preview.20261205.json) · [Detaillierte Entwicklungsberichte](archive/README.md)

Projektwechsel/Speicherschutz einschließlich Fensterkreuz vom Benutzer am 05.12.2026 als funktionierend bestätigt. [Umfang/Prüfung](windows-projektwechsel-2026-12-05.md).

Aufmaße und richtige markierte Schlichtquelle für Planen, Außen-/Innenkonturen und Taschen einschließlich Inseln ergänzt; [Umfang/Prüfungen](windows-aufmass-schlichtquellen-2026-12-05.md). Benutzertest dieses Folgeupdates offen.

Standardansichten im Modellfenster und beim Materialabtrag ergänzt: Oben/Unten/Links/Rechts sowie kleine Vorne-/Hinten-Pfeile. [Umfang/Prüfung](windows-ansichtsbuttons-2026-12-05.md); Benutzertest offen.

Gesamte Setup-Simulation am 05.12.2026 vom Benutzer als funktionierend bestätigt. Vorher gemeldete Startfehler korrigiert; neue Schlichtquellen, reine Taschen-Wände und gemischte Sicherheitshöhen zusätzlich automatisiert geprüft. [Fix und getrennte Nachweise](windows-setup-simulation-2026-12-05.md).

Berechnete Werkzeugbahnen werden jetzt in v6-Projekten mitgespeichert und nach Modell-/Parameterprüfung wiederhergestellt. Alte Projekte einmal berechnen und erneut speichern. [Fix und Tests](windows-projekt-bahnen-2026-12-05.md); automatisiert bestanden, Benutzertest offen.

Datei → Projekt schließen leert das aktuelle Projekt bei erhaltener Anwendung/Bibliotheken mit Speichern/Verwerfen/Abbrechen-Schutz. [Details/Tests](windows-projekt-schliessen-2026-12-05.md); Benutzertest offen.

Version 0.3.4 übernimmt auf ausdrücklichen Benutzerwunsch den gesamten aktuellen Entwicklungsstand in main und den vollständigen Windows-Download, einschließlich portabler DXF-Komponente. Die oben getrennt aufgeführten offenen Benutzertests bleiben offen. [Releaseumfang](../windows/installer/release-notes.md).

Weitere Mach4-Strategien vorbereitet: Taschen, Flächenschruppen, verknüpftes Schlichten, Wirbelfräsen und Bohren. Gemeldete Quellenablehnung angepasst; Benutzertest offen. [Nachweise](windows-mach4-strategies-2026-12-05.md).

Schlichtupdate vorbereitet: einstellbare radiale Wandgänge über volle Tiefe,optionaler zusätzlicher Federschnitt und angehobene Verbindungen. Vorhandenes Schlichten neu berechnen; Benutzertest offen. [Nachweise](windows-finishing-passes-2026-12-05.md).

Schlichtgangfunktion vom Benutzer bestätigt; Korrektur der XY0-/Außenanker-Umwege vorbereitet. Schlichten neu berechnen,Benutzertest offen. [Nachweise](windows-finishing-direct-2026-12-05.md).

Direkte Schlichtverbindungen vom Benutzer bestätigt. NC-Endfahrt XY0 vorbereitet: zuerst Z-Sicherheitshöhe,einmal nach letzter Bearbeitung. Benutzertest offen. [Nachweise](windows-mach4-final-xy0-2026-12-05.md).

294 editierbare Standardwerkzeuge (117 Bohrer, 135 Fräser, 42 Drehwerkzeuge), schematische Grafiken und bidirektionaler Schnittwertrechner vorbereitet. Bestehende Bibliotheken bleiben erhalten. Startwerte prüfen; Benutzertest offen. [Details](windows-standard-tools-2026-12-05.md).

Werkzeuglisten vom Benutzer als vorhanden gemeldet. Unterkategorien mit Stückzahlen, Typfilter und passenden neuen Werkzeugen vorbereitet; DE/EN, eigene Daten unverändert. Kategorien-Benutzertest offen. [Details](windows-tool-categories-2026-12-05.md).

Werkzeuggrafiken nach Benutzerkritik überarbeitet: technische Prinzipzeichnungen mit Ansichten, Maßen und typabhängigen Schneidplatten. Automatisiert und visuell geprüft; Benutzer bewertet die Zeichnungen als besser und lässt den aktuellen Stand abschließen. Weitere optische Verfeinerungen bleiben für später; keine neue Aufgabe und kein Issue angelegt. [Details](windows-tool-drawings-2026-12-05.md).

Nur lokal vorbereitet:26 zusätzliche Bohr-/Fräs-/3D-/Drehstrategien mit linker Leiste und berechneten Vorschauen. Keine GitHub-Veröffentlichung oder neue NC-Freigabe. Gemeinsamer Benutzertest offen. [Details](windows-local-strategies-2026-12-05.md).

Lokale Strategievorschau ergänzt um37 Bearbeitungspiktogramme in Menüs,Baum und Einstellkopf. Darstellungs-/Bedienprüfung bestanden; weiterhin kein GitHub-Upload.

06.12.2026 nur lokal: Wirbelfräsen mit einstellbaren Wirbeln und genauer Segmentbudgetmeldung, eigene Bohrkachel. 28 numerische Suiten und Browserprüfung bestanden; Benutzertest offen. Kein GitHub-Upload. [Details](windows-wirbelfraesen-bohren-2026-12-06.md).

06.12.2026 lokal: Kachelreihenfolge: Datei, Einstellungen, Setup, Bohren, Fräsen, 3D Fräsen, Drehen, Laser, Sim, Zeichnung importieren, Postprozessor. Werkzeugliste ist unter Datei erreichbar. Zeichnung importieren öffnet den vorhandenen DXF-Import. Browserprüfung bestanden, Benutzertest offen.

06.12.2026 lokal: Kacheldarstellung korrigiert: sichtbares Importsymbol, passende Kachelbreiten und Textumbruch. Deutsch/Englisch, normal/kompakt im Browser und Screenshot geprüft. Browserprüfung bestanden, Benutzertest offen.

06.12.2026: Benutzer bestätigt die korrigierte Kacheldarstellung als gut. Importsymbol, passende Beschriftungen und gewünschte Reihenfolge damit im Benutzertest bestätigt. Dies bestätigt die Darstellung, nicht sämtliche neuen Bearbeitungsstrategien. Programmdatei und Testpaket unverändert; weiterhin keine GitHub-Veröffentlichung.
