# Bahnvorschau und Bearbeitungsbaum - 29.11.2026

[Deutsch](windows-bahnvorschau-baum-2026-11-29.md) · [English](windows-bahnvorschau-baum-2026-11-29.en.md)

Status: Grundfunktionen vom Anwender bestätigt. Der zusätzlich gemeldete Sichtbarkeitsfehler ist im nachfolgenden Update behoben und ebenfalls vom Anwender bestätigt.

Auslöser: Der Anwender meldete sichtbare Dreiecksartefakte beziehungsweise fehlende Flächen des Werkstücks in der 3D-Bahnvorschau. Im Baum sollte Auswahl nur die Bahn anzeigen; Bearbeiten sollte einen eigenen Schalter bekommen und die Verschiebepfeile zugunsten von Drag-and-drop entfallen.

Die Baumzeile hat jetzt einen eigenen Stift-Button. Der Name wählt die Bearbeitung aus und lädt die bereits berechnete Bahn als angehaltene Vorschau. Die Auf-/Ab-Pfeile sind entfernt; Drag-and-drop, Simulieren, Kopieren, Löschen und Sichtbarkeit bleiben erhalten. Fehlende oder veraltete Bahnen öffnen keinen Editor und lassen keine vorige Bahn stehen. Neue Bearbeitungen öffnen weiterhin ihren Editor.

Die gespeicherte Bahnprüfung ignoriert ID, Name und Sichtbarkeit als reine Darstellungsmerkmale. Strategieparameter, Rohteil, Ursprung, Werkzeugdaten und Modellplatzierung bleiben Teil der Gültigkeitsprüfung. Umbenennen und Sichtbarkeit setzen eine berechnete Bahn daher nicht mehr fälschlich außer Kraft; Parameteränderungen erfordern weiterhin eine Neuberechnung.

Ursache der Darstellung: Die Bahnvorschau rief den reduzierten 2D-Dreieckszeichner auf und schaltete die vorhandene Solid-Fläche ab. Jetzt wird bei übereinstimmenden Rohteilabmessungen und Nullminimum dieselbe vollständige Solid-Darstellung mit Tiefenpuffer verwendet. Ein zusätzlicher Skalierungsfaktor gleicht die Einbeziehung großer Sicherheitshöhen in die Bahn-Kamera aus. Auch der Software-Z-Puffer wird über die gemeinsame Schnittstelle nutzbar. Bei nicht passenden importierten Bahnkoordinaten bleibt die bisherige kartierte Ersatzdarstellung erhalten. Die Linienbreite der Bahn wurde reduziert; CAM-Geometrie unverändert.

Prüfung: 33 Inline-JavaScript-Blöcke syntaktisch gültig. Browserprüfung unter windows/tests/pathpreview-tree.browser.cjs prüft Auswahl ohne Editor, Bearbeiten per Button, zwei zwischengespeicherte Bahnen, angehaltene Wiedergabe, Name/Sichtbarkeit, Drag-and-drop und das Verwerfen veralteter Bahnen. Ein geschlossenes Testmodell mit 26.240 Dreiecken wird vollständig in der Bahnvorschau gezeichnet. Kamera-Neuzeichnung und übergroße Sicherheitshöhe wurden geprüft. Die Werkzeugdaten-Dialogprüfung wurde auf den Bearbeiten-Button angepasst und lief für alle vier Strategien erfolgreich. Keine unbehandelten JS-Fehler. Ein Screenshot nach Ende des Startbilds wurde visuell kontrolliert. Das komplexe STEP-Modell des Anwenders wurde dabei nicht erneut importiert; dessen Darstellung muss im Benutzertest bestätigt werden.

Paket: windows/updates/bahnvorschau-baum-2026-11-29, identisch in Update-Downloads. Ausgangs-HTML SHA-256 5092889c1600f79f3c63e03c5cf270bf4bbab1cd99013d8bd18e8ad04738c3c1. Neue HTML SHA-256 dae19752efa35925c0658050a43b2db6694797a47e779154b5ed2e1ea83382d9. Updater an Kopie inklusive Sicherung und erneutem Aufruf geprüft. Installierte Software unverändert.

Die Grundfunktionen wurden vom Anwender als funktionierend gemeldet. Der dabei entdeckte Sichtbarkeitsfehler wurde mit der nachfolgenden Korrektur behoben; der Anwender bestätigte diese ebenfalls am 29.11.2026.

Benutzerrückmeldung: grundsätzlich funktionierend, aber der Sichtbarkeitsschalter reagiert nicht. Nachfolgende Korrektur und Teststatus: windows-bahnsichtbarkeit-2026-11-29.md. Die Sichtbarkeitskorrektur wurde inzwischen vom Anwender bestätigt.
