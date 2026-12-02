# Historische Aufgabenliste

Nicht der aktuelle Arbeitsplan. [Aktuelle Aufgaben](../../TASKS.md).

# Aufgaben und offene Fehler / Tasks and known issues

[Deutsch](../../TASKS.md) · [English](../../TASKS.en.md)

Stand: 29.11.2026. Beiträge sind willkommen. Bitte vor Arbeitsbeginn im passenden Issue kurz melden, damit wir uns abstimmen und keine Doppelarbeit entsteht. Die Issues beschreiben den bekannten Fehler, vorhandene Ansätze und Abnahmekriterien.

Contributors welcome: coordinate in the issue before starting. Each current issue includes an English summary, source pointers and reviewable acceptance criteria. Browser tests do not replace testing on the user's actual part or device.

## Aktuelle Aufgaben / Current work

| Aufgabe / Task | Status | Passende Mithilfe / Help needed |
| --- | --- | --- |
| [#21 SpacePilot verbindet, steuert aber nicht / connects without navigation](https://github.com/harry3452/Fertigungsstudio-cam/issues/21) | Bestätigter Fehler; vom Inhaber zurückgestellt, Beiträge willkommen | Windows COM/TDxInput, Fokus, Kamera-Neuzeichnung, echtes Gerät |
| [#22 STEP-Zielflächen und gespeicherte Ebenen / unreliable target-face selection](https://github.com/harry3452/Fertigungsstudio-cam/issues/22) | Am Anwenderteil noch unzuverlässig; einfache Entwickler-Fixture besteht | Open CASCADE, Face-Picking, reproduzierbare STEP-Testfälle |
| [#24 Aktuellen Windows-Stand reproduzierbar bauen / reproducible desktop build](https://github.com/harry3452/Fertigungsstudio-cam/issues/24) | Vollstaendiges Setup und Host-Bau vorhanden; gesamter CAM-/STEP-Quell-Neuaufbau weiter offen | Windows-Paketierung, Rust, Python/Open-CASCADE, CI |

## Erledigt / Completed

- [#23 Gleichmäßige Simulationswiedergabe mit Tempoauswahl](https://github.com/harry3452/Fertigungsstudio-cam/issues/23) – durch Entwickler- und Benutzertest bestätigt. Folgeskala ebenfalls bestätigt: bisher 10 x = neue 1 x (465c6b3).

## Bereits bestehende Aufgaben / Existing issues

- [#3 Deutsch/Englisch und Übersetzungsgrundlage / multilingual UI](https://github.com/harry3452/Fertigungsstudio-cam/issues/3)
- [#4 Oberfläche und Bearbeitungsdialoge / interface and operation editors](https://github.com/harry3452/Fertigungsstudio-cam/issues/4) — ursprüngliche Aufgabe; die Windows-Oberfläche wurde inzwischen weiterentwickelt. Vor Beginn den aktuellen Quellstand lesen.
- [#2 Optionale SolidCraft-Anbindung untersuchen / optional integration research](https://github.com/harry3452/Fertigungsstudio-cam/issues/2)
- [#1 Ersten CAM-Meilenstein abgrenzen / milestone scope](https://github.com/harry3452/Fertigungsstudio-cam/issues/1) — historischer Planungsauftrag; nicht als vollständige Beschreibung der heutigen Windows-Version verstehen.

## Einstieg für Mitentwickler / Contributor entry point

Die führende Windows-Oberfläche ist [windows/CNC-PathForge-Studio.html](../../windows/CNC-PathForge-Studio.html). **prototype/** und der bisherige Rust-Vorschau-Build sind ein separater älterer Stand. Vor Änderungen den [Entwicklungswegweiser](../aktueller-entwicklungsstand-2026-11-29.md) lesen. Neue Funktionen und Korrekturen bleiben offen, bis der tatsächliche Prüfstand dokumentiert ist; ein bestandener Test an einfacher Geometrie ist keine Bestätigung für alle Anwenderteile.

Gefragt sind nicht nur fertige Patches: nachvollziehbare Fehlerbeschreibungen, geeignete frei weitergebbare Testmodelle, Geräteprüfungen, Reviews und Übersetzungen helfen ebenfalls. Keine privaten Dateien oder Gerätedaten veröffentlichen, die zur Reproduktion nicht benötigt werden.

## Historische erste Planung / Historical initial plan

Die folgende ursprüngliche Liste bleibt zur Nachvollziehbarkeit erhalten. Sie ist kein aktueller Fehlerstatus; dafür sind die oben verlinkten Issues maßgeblich.


These are proposed tasks, not claims or implementation promises. The project
license is Apache 2.0. Create one issue per task before starting development.

| Task | Work | Reviewable result | Dependency |
| --- | --- | --- | --- |
| 01 | Agree on the first release scope | Written supported workflows and explicit exclusions | None |
| 02 | Research SolidCraft integration | Versioned plugin/API evidence, limits, and a recommendation; distinguish plugin from custom build | 01 |
| 03 | Design shared Rust architecture | Small core/desktop/host-adapter boundaries and data contracts, no host dependency in core | 01 |
| 04 | Refine the interface prototype | User-reviewed ribbon, tree, contextual editor and central settings; original assets | 01 |
| 05 | Choose translation architecture | Catalog format, fallback, pluralization and numeric-entry rules; DE/EN example and parity check | 03 |
| 06 | Build a minimal Rust desktop shell | Startable shell with mock part and mock operations, documented build steps | 03, 04 |
| 07 | Add user preferences and language switching | DE/EN switch saved per user, independent of project data | 05, 06 |
| 08 | Define tools, setup and operation records | Validated units, coordinates, tools and versioned project contract | 03 |
| 09 | Implement one facing operation | Analytic fixture, validated path and independent expected-result tests; no machine claims | 08 |
| 10 | Plan verification and NC output | Explicit verification boundaries and one small output dialect with reviewed expectations | 08, 09 |

Contours, pockets and drilling follow the first end-to-end operation. Reuse of
the earlier CAM patches needs a separate technical and licensing review.
The user's existing Mach4 post is deferred; it is not bundled or assumed compatible.

Contributors can work on independent tasks in parallel after agreeing on contracts.
There are no schedule estimates yet; avoid recruiting against promised dates.

- 30.11.2026: Teilsetup-Z-Ausrichtung und grosse Auswahl mit STEP-Kantenauswertung vom Anwender bestaetigt. [Nachweis](../windows-step-auswahl-2026-11-30.md). Das schliesst #22 (Ziel-Flaechen) nicht.

01.12.2026: DE/EN-Sprachwahl in Einstellungen vom Anwender bestaetigt; [Bericht](../windows-sprache-2026-12-01.md). #3 bleibt fuer weitere Meldungskataloge, Pluralformen und Abschluss der Lokalisierung offen.

## Agreed next step / Vereinbarter naechster Schritt – 02.12.2026

DE: Aufmass in jeder passenden Schruppstrategie (seitlich/Boden getrennt), Schlichten als eigene Bearbeitung. Aus markierter Schruppbearbeitung Schlichtbearbeitung erstellen, Kontur/Flaechen/Zielhoehen uebernehmen; Werkzeug, Vorschub und Schlichtzustellung separat. Planfraesen nur Flaechenaufmass, nicht pauschal beim Bohren. Benutzer hat Umsetzung auf morgen verschoben; noch nicht implementiert.

EN: Stock to leave in applicable roughing strategies (radial/axial separately), finishing as a separate operation created from selected roughing. Reuse geometry/faces/target heights; independent tool, feed and finishing stepover. Facing needs surface allowance only; do not apply indiscriminately to drilling. User deferred implementation until tomorrow; not implemented.
