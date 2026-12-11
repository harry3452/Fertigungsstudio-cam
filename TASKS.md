# Aufgaben

[Deutsch](TASKS.md) · [English](TASKS.en.md)

Stand: 11.12.2026. Vor größeren Änderungen bitte im passenden Issue abstimmen.

## Als Nächstes

**Vollständiges Projekt speichern/wieder öffnen** – Gesamtprojekt nach Speicherupdate erneut prüfen, Bearbeitungs-/Bahnanzahl vergleichen. Automatisierte Prüfungen bestanden; Benutzerabnahme offen. [Details](docs/project-save-2026-12-11.md).

**Kachelmenüs beim Überfahren** – am 11.12.2026 vom Benutzer bestätigt. [Details](docs/menu-hover-2026-12-11.md).

**Eingabewerte markieren** – gemeldeten Dialogverlust reproduziert und korrigiert, echte Mauspruefung bestanden; Benutzertest offen. [Nachweis](docs/windows-eingabemarkierung-2026-12-05.md).

**Separate Schlichtbearbeitung** – erste Version fuer Flaechen-/Wirbelschruppen am 05.12.2026 vom Benutzer als funktionierend bestaetigt. Eigener verknuepfter Baumeintrag, kopierte Geometrie/Zielhoehe/Quellaufmasse und unabhaengige Werkzeug-/Schnittwerte. Boden und Waende getrennt; Quellenaenderung, Loeschung und falsche Reihenfolge werden abgefangen. [Umfang und Nachweise](docs/windows-schlichten-2026-12-05.md).

Schlichtadapter für Planen/Konturen/Taschen sind umgesetzt und automatisiert geprüft; überwiegendes Schlichten im Gesamtprojekt vom Benutzer bestätigt. Exaktes Restmaterialmodell und allgemeine 3D-Freigaben bleiben offen.

**Auswahlbedienung vereinheitlichen** – für den nächsten Arbeitstag vorgemerkt: Den großen Auswahl-/Hinweisbalken über der Modellansicht entfernen. Auswahlstatus, kurze Anleitung und Abbrechen ausschließlich in der offenen linken Einstellleiste anzeigen, auch bei Z-Kante sowie Kontur-/Flächenauswahl. Modellansicht und Leiste bleiben sichtbar. Noch nicht umgesetzt.

## Fehlende Strategie: adaptives Schruppen

Normale Grundstrategie UND abschliessender Konturgang um Aufbauten vom Benutzer am 05.12.2026 erfolgreich bestaetigt. Seitliches/Bodenaufmass wird erhalten, separate Schlichtbearbeitung fuer diese Quellen am 05.12.2026 im beschriebenen Benutzertest bestaetigt.

Praezisierung 05.12.: Normales Flaechenschruppen mit automatischer Aufbau-Erkennung und Konturgang bestaetigt; Wirbelfraesen separat vorbereitet. Normale Bahnen garantieren keinen konstanten Eingriff. [Aktueller Bericht](docs/windows-flaechenschruppen-2026-12-05.md).

Benutzertest 05.12.: Bahnen nach hoeherer Tiefenzustellung sichtbar, Auswahl spart Aufbau/Taschen aus. 06.12.: Exakte Mengenberechnung und Fehlermeldung mit Mindestzustellung umgesetzt; 50-Lagen- und Wiederholungsprüfung bestanden. Praktischer Benutzertest kleiner Zustellungen noch offen. Keine pauschale Bahnfreigabe.

Automatische Aufbau-Erkennung (05.12.): Zielhoehe/Zielflaeche genuegt; konservative Vollmodell-Projektion ersetzt manuelle Inselwahl. Automatisierte Geometrie- und Browsertests bestanden, Benutzertest offen. Grenzen siehe [Bericht](docs/windows-adaptiv-2026-12-05.md).

Erster experimenteller Prototyp fuer offene Rohteilflaechen am 05.12.2026 vorbereitet; Benutzertest offen. Geschlossene adaptive Taschen und 3D bleiben offen. [Umfang und Nachweise](docs/windows-adaptiv-2026-12-05.md).

- Zuerst 2,5D-adaptives Ausraeumen um Aufbauten/Inseln auf einer Grundplatte, mit gleich hohen senkrechten Waenden. Sperrbereiche und Werkzeugradius beachten; fuer den Fraeser zu enge Durchgaenge erkennen.
- Bahnen fuer einen vorgegebenen maximalen seitlichen Eingriff mit gerundeten Verbindungen planen; bestehende Raster-/Konturbahnen allein sind noch kein Adaptivfraesen. Seitliches und Bodenaufmass fuer separate Schlichtgaenge vorsehen.
- Einstellprinzip Werkzeug/Geometrie/Hoehen/Bahnen/Eintauchen und seitliche Hilfen wie bei den vorhandenen Strategien; Geometrie am Hauptmodell auswaehlen. Ungepruefte Eintaucharten bleiben gesperrt.
- Spaeter 3D-adaptives Schruppen fuer unterschiedliche Aufbauhoehen, Schraegen und gekruemmte Flaechen mit eigenem Rohteil-/Geometrieansatz. Daraus folgt keine allgemeine 3D-Kollisionsfreigabe.

Abnahme: generierte Testteile mit mehreren Inseln, Innenecken und Engstellen; Werkzeugabstand, Tiefengrenzen und maximalen Eingriff unabhaengig pruefen. Benutzertests an realen Modellen bleiben erforderlich.

## Offene Aufgaben

| Thema | Stand |
| --- | --- |
| [STEP-Zielflächen #22](https://github.com/harry3452/Fertigungsstudio-cam/issues/22) | Weitere Tests an unterschiedlichen Modellen und Auswahlkorrekturen |
| [SpacePilot #21](https://github.com/harry3452/Fertigungsstudio-cam/issues/21) | Verbindung ohne Kamerabewegung; zurückgestellt |
| [Quell-Neuaufbau #24](https://github.com/harry3452/Fertigungsstudio-cam/issues/24) | Installer und Desktop-Host vorhanden; vollständiger CAM-/STEP-Quell-Neuaufbau offen |
| [Übersetzungen #3](https://github.com/harry3452/Fertigungsstudio-cam/issues/3) | DE/EN vorhanden; restliche Meldungen und Sprachdetails offen |

[Mitmachen](CONTRIBUTING.md) · [Aktueller Stand](docs/STATUS.md) · [Historische Planung](docs/archive/TASKS-before-cleanup-2026-12-02.de.md)

- [x] Projektwechsel/Speicherschutz am 05.12.2026 allgemein vom Benutzer als funktionierend bestätigt; automatisierte und manuelle Nachweise bleiben im [Detailbericht](docs/windows-projektwechsel-2026-12-05.md) getrennt.

- [ ] Aufmaße und neue Schlichtquellen an eigenen Plan-/Kontur-/Taschenprojekten testen. Implementierung und automatische Kern-/Browserprüfungen fertig; [Umfang](docs/windows-aufmass-schlichtquellen-2026-12-05.md).

- [x] Gesamte Setup-Simulation am 05.12.2026 vom Benutzer als funktionierend bestätigt. Neue Schlichtquellen, reine Taschen-Wände und unterschiedliche Sicherheitshöhen getrennt automatisiert geprüft. [Nachweise](docs/windows-setup-simulation-2026-12-05.md).

**Werkzeugbahnen im Projekt** — gemeldetes Fehlen korrigiert; v6-Speicherung/Wiederöffnen und Schutz vor veralteten/beschädigten Bahnen automatisiert geprüft, Benutzertest offen. [Nachweis](docs/windows-projekt-bahnen-2026-12-05.md).

**Aktuelles Projekt schließen** — Datei-Befehl mit Speicherschutz, vollständiger Arbeitsflächenbereinigung und erhaltenen Bibliotheken automatisiert geprüft; Benutzertest offen. [Details](docs/windows-projekt-schliessen-2026-12-05.md).

**Mach4-NC-Ausgabe** — erster Plan-/Kontur-Einzelwerkzeugpost umgesetzt und automatisiert geprüft,Benutzertest offen. Als Nächstes: Maschinen-Referenzprogramm,gesamtes Setup/Werkzeugwechsel,Längenbezug,weitere Strategien und Bögen/Zyklen. [Umfang](docs/windows-mach4-post-2026-12-05.md).

Mach4-Setup-Ausgabe mit demselben Werkzeug vorbereitet; alle Bearbeitungen in Baumreihenfolge und gemeinsame Übergangshöhe. Benutzertest offen. Vorherigen Einzelcode vom Benutzer positiv beurteilt; Maschinenausführung ungeprüft. [Umfang und Nachweise](docs/windows-mach4-setup-2026-12-05.md).

Weitere Mach4-Strategien vorbereitet: Taschen, Flächenschruppen, verknüpftes Schlichten, Wirbelfräsen und Bohren. Gemeldete Quellenablehnung angepasst; Benutzertest offen. [Nachweise](docs/windows-mach4-strategies-2026-12-05.md).

Schlichtupdate vorbereitet: einstellbare radiale Wandgänge über volle Tiefe,optionaler zusätzlicher Federschnitt und angehobene Verbindungen. Vorhandenes Schlichten neu berechnen; Benutzertest offen. [Nachweise](docs/windows-finishing-passes-2026-12-05.md).

Schlichtgangfunktion vom Benutzer bestätigt; Korrektur der XY0-/Außenanker-Umwege vorbereitet. Schlichten neu berechnen,Benutzertest offen. [Nachweise](docs/windows-finishing-direct-2026-12-05.md).

Direkte Schlichtverbindungen vom Benutzer bestätigt. NC-Endfahrt XY0 vorbereitet: zuerst Z-Sicherheitshöhe,einmal nach letzter Bearbeitung. Benutzertest offen. [Nachweise](docs/windows-mach4-final-xy0-2026-12-05.md).

294 editierbare Standardwerkzeuge (117 Bohrer, 135 Fräser, 42 Drehwerkzeuge), schematische Grafiken und bidirektionaler Schnittwertrechner vorbereitet. Bestehende Bibliotheken bleiben erhalten. Startwerte prüfen; Benutzertest offen. [Details](docs/windows-standard-tools-2026-12-05.md).

Werkzeuglisten vom Benutzer als vorhanden gemeldet. Unterkategorien mit Stückzahlen, Typfilter und passenden neuen Werkzeugen vorbereitet; DE/EN, eigene Daten unverändert. Kategorien-Benutzertest offen. [Details](docs/windows-tool-categories-2026-12-05.md).

**3D-Fräsentwicklung** — geprüfte Rampe/Helix für Ebenen-/Restschruppen und theoretischer Rautiefenabstand für vier Schlichtverfahren vorbereitet. 38 numerische Suiten und sechs Browserabläufe bestanden; Native Linux-0.3.8-Paketprüfung bestanden; praktische Abnahme offen. 3D-NC und allgemeine Kollisionsprüfung bleiben offen. [Details](docs/milling-entry-quality-2026-12-06.md).

**Zylinderrohteil** — Z-Zylinder im Setup, Anzeige/Volumenmaske/v11-Speicherung implementiert und automatisch geprüft; Native Linux-0.3.8-Paketprüfung bestanden; praktische Abnahme offen. CAM verwendet die Rechteckhülle; freie Zylinderachsen und formoptimierte Bahnen bleiben offen. [Details](docs/cylinder-stock-2026-12-06.md).
