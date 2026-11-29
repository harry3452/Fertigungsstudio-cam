# Außenkontur: Höhenbedienelemente zusammenfassen - 29.11.2026

[Deutsch](windows-aussenkontur-hoehen-2026-11-29.md) · [English](windows-aussenkontur-hoehen-2026-11-29.en.md)

Status: Implementiert und im Browser geprüft; Benutzertest in der installierten Version offen.

Auf Wunsch des Anwenders stehen alle höhenbezogenen Bedienelemente der Kontur im Reiter Höhen. Zusätzlich zu Bearbeitungstiefe, Tiefenzustellung und Sicherheitshöhe werden die Start-/Ziel-Z-Referenz, Zielhöhe am Modell anklicken, Gespeicherte Ebene sowie Ebene übernehmen dorthin verschoben. Die eigentliche Konturauswahl bleibt unter Geometrie. Es werden dieselben DOM-Elemente samt IDs und Ereignisfunktionen verwendet; keine zweite Datenhaltung.

Beim Prüfen fiel auf, dass der vorhandene Höhen-Tab-Aufbau mitunter vor dem asynchronen Aufbau der Grundreiter lief und dann ohne Wirkung zurückkehrte. Der bestehende Beobachter prüft die Konturreiter nun nach DOM-Aufbau nach; der vorhandene Schutz gegen doppelte Höhenreiter verhindert wiederholtes Einfügen. Diese zeitliche Korrektur gilt gezielt für Kontur, nicht für die anderen Strategien.

Browserprüfung: Die sieben Elemente contour-z-reference, contour-depth, contour-stepdown, contour-clearance, contour-pick-z, contour-shared-face und contour-use-face befinden sich im Höhen-Reiter. Kontur wählen bleibt außerhalb davon. Vorhandene Klickfunktionen für Zielhöhe und gespeicherte Ebene bleiben erhalten. Tiefe 2, Tiefenzustellung 0,5 und Sicherheitshöhe 8 wurden gespeichert und nach erneutem Öffnen unverändert wiedergefunden; Reiterzuordnung bleibt bestehen. 34 ausführbare Skripte syntaktisch geprüft. Updater an Dateikopie einschließlich Sicherung und Wiederholung geprüft. CAM-Geometrie und installierte Anwendung wurden nicht verändert.

Ausgangs-HTML SHA-256 f2981f2ba3caeda95597d4d0a9ed6c54a5a882caaf1398f5d44c3a4a19ddaed5. Neue HTML SHA-256 d8043db7e0e037a8d651f8b365742a3c1a87a9c9c90b52a677e0fbe809e4936e. Paket unter windows/updates/aussenkontur-hoehen-2026-11-29 und identisch in Update-Downloads. Die bekannte, zurückgestellte SpacePilot-Einschränkung bleibt bestehen. GitHub bis Benutzertest unverändert 2c4d5f5.
Benutzer hat die anschliessende gemeinsame Fassung mit kompakten Reitern/Feldhilfen als gewuenscht bestaetigt. Offene Folgearbeit: direkte STEP-Flaechenauswahl statt ausschliesslicher Konturkanten-Auswahl fuer die Zielhoehe.
