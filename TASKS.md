# Aufgaben

[Deutsch](TASKS.md) · [English](TASKS.en.md)

Stand: 05.12.2026. Vor größeren Änderungen bitte im passenden Issue abstimmen.

## Als Nächstes

**Aufmaß und separate Schlichtbearbeitung** – vereinbart, noch nicht implementiert:

- Seitliches und Bodenaufmaß in passenden Schruppstrategien.
- Aus einer Schruppbearbeitung eine eigene Schlichtbearbeitung erstellen.
- Geometrie und Zielhöhen übernehmen; Werkzeug, Vorschub und Zustellung separat einstellen.
- Planfräsen: nur Flächenaufmaß. Bohren: nicht pauschal übernehmen.

**Auswahlbedienung vereinheitlichen** – für den nächsten Arbeitstag vorgemerkt: Den großen Auswahl-/Hinweisbalken über der Modellansicht entfernen. Auswahlstatus, kurze Anleitung und Abbrechen ausschließlich in der offenen linken Einstellleiste anzeigen, auch bei Z-Kante sowie Kontur-/Flächenauswahl. Modellansicht und Leiste bleiben sichtbar. Noch nicht umgesetzt.

## Fehlende Strategie: adaptives Schruppen

Normale Grundstrategie vom Benutzer bestaetigt. Gewuenschter abschliessender Konturgang um Aufbauten implementiert und automatisch geprueft; dessen Benutzertest offen. Seitliches/Bodenaufmass wird erhalten, separate Schlichtbearbeitung bleibt eigene offene Aufgabe.

Praezisierung 05.12.: Benutzer wuenscht normales Flaechenschruppen, Wirbelfraesen separat. Parallele Standardstrategie mit automatischer Aufbau-Erkennung ist vorbereitet, bisheriger Wirbelplaner als eigene Auswahl erhalten; Benutzertest offen. Normale Bahnen garantieren keinen konstanten Eingriff. [Aktueller Bericht](docs/windows-flaechenschruppen-2026-12-05.md).

Benutzertest 05.12.: Bahnen nach hoeherer Tiefenzustellung sichtbar, Auswahl spart Aufbau/Taschen aus. Offen: kleine Zustellungen erreichen Segmentbudget; Mengenabschaetzung und konkrete Fehlermeldung/Empfehlung verbessern. Keine pauschale Bahnfreigabe.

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
