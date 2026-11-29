# Korrektur der Bahnsichtbarkeit - 29.11.2026

[Deutsch](windows-bahnsichtbarkeit-2026-11-29.md) · [English](windows-bahnsichtbarkeit-2026-11-29.en.md)

Status: Entwicklertest erfolgreich und am 29.11.2026 vom Anwender in seiner installierten Version als funktionierend bestätigt.

Der Anwender bestätigte das vorige Bahnvorschau-/Baum-Update grundsätzlich als funktionierend, meldete aber: Der Punkt zum Ein-/Ausblenden der Bahn funktioniere nicht. Diese Teilrückmeldung ist keine uneingeschränkte Bestätigung des vorigen Updates.

Ursache: activeVisible überging bei Einzel-/Setup-Simulation die sichtbaren Flags der Bearbeitungen. Die 2D-Draufsicht filterte die Bahnsegmente zusätzlich überhaupt nicht anhand dieser Flags.

Die Vorschau merkt jetzt die IDs der tatsächlich dargestellten Bearbeitungen. Die Sichtbarkeit wird anhand dieser IDs geprüft, nicht pauschal durch den Simulationsmodus erzwungen. Setup-Bewegungen mit sim_operation werden einzeln gefiltert. In der Draufsicht werden nur sichtbare Bewegungsarten und Bearbeitungen gezeichnet; sichtbare Segmentzahlen werden neu gezählt und der Startmarker entfällt bei ausgeblendeten Bahnen. Sichtbarkeitsschalter sowie Alle/Keine Bahnen und Bewegungsarten lösen eine Neuzeichnung der Draufsicht aus. Modell und Bahn-Geometrie bleiben unverändert.

Automatisierter Browsertest unter windows/tests/pathvisibility.browser.cjs: Auge in 3D-Einzelvorschau, tatsächliches Ausbleiben grüner Bahn-Zeichenbefehle, Wiedereinblenden ohne Neuberechnung, Draufsicht, zwei Setup-Bearbeitungen mit unabhängigen Sichtbarkeiten und Alle/Keine Bahnen. Keine unbehandelten JavaScript-Fehler. 33 ausführbare Inline-Skripte syntaktisch geprüft. Updater an einer Dateikopie inklusive Sicherung und erneuter Installation geprüft.

Ausgangs-HTML SHA-256 dae19752efa35925c0658050a43b2db6694797a47e779154b5ed2e1ea83382d9, neue HTML SHA-256 6fdf88c6dc55ca660ad57f6b0682d6f3a81f9a9121f610f7ab5f6088e6874545. Paket unter windows/updates/bahnsichtbarkeit-2026-11-29 und identisch in Update-Downloads. Installierte Software unverändert. Benutzerbestätigung vom 29.11.2026: „ok das funtioniert auch“. Der Anwender bestätigte den Schalter ganz rechts an der Baumzeile als funktionierend. Vorschau-/Baum-Update und diese Korrektur werden gemeinsam versioniert. Eine gesonderte vollständige Prüfung jedes Setup-/Draufsicht-Falls durch den Anwender wurde nicht gemeldet; deren automatisierter Test bleibt separat dokumentiert.