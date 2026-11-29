# Werkzeugdaten in Strategien - 29.11.2026

[Deutsch](windows-werkzeugdaten-strategien-2026-11-29.md) · [English](windows-werkzeugdaten-strategien-2026-11-29.en.md)

Status: Entwicklertests erfolgreich; vom Anwender am 29.11.2026 nach erstem Test vorläufig als funktionierend bestätigt.

Die gemeinsame Logik unter windows/modules/tool-strategy-data.js ist in die aktuelle Windows-HTML eingebettet. Sie ergänzt Planen, Kontur, Tasche und Bohren um die Übernahme materialabhängiger Werkzeugdaten. Geometrie kommt weiterhin aus dem ausgewählten Werkzeug. Vc, fz und Schneidenzahl liefern n = 1000 Vc / (pi D) und F = n fz z. Die fz-Einheit ist dieselbe wie im Werkzeugeditor (auch bei Bohrern). ap und ae werden in die vorhandenen Strategiefelder übernommen, soweit diese existieren. Fehlende Profile werden sichtbar benannt; der Eintauchvorschub wird nicht erfunden.

Neu im Werkzeugreiter: editierbare Vc, fz, Drehzahl und Kühlung sowie Werkzeugwerte übernehmen. Änderungen an Vc/fz berechnen Drehzahl und Schnittvorschub neu. Manuell geänderte Vorschübe und Zustellungen bleiben native Strategiewerte. Zusätzliche Spindel-/Kühlwerte werden als operation.toolSettings erst beim erfolgreichen Speichern der Bearbeitung übernommen. Sie ändern die Bibliothek nicht und sind noch keine Maschinensteuerung oder NC-Ausgabe.

Bestehende gespeicherte Parameter bleiben beim Öffnen erhalten. Werkzeugwechsel und bewusstes erneutes Übernehmen laden die Profilwerte neu. Änderungen des Materialbezugs werden anhand der gespeicherten Material-ID erkannt. Ungespeicherte manuelle Feldänderungen bleiben beim internen Neuaufbau eines Strategieformulars im selben Projektobjekt erhalten. Dauerhafte Projektsicherung erfolgt über Datei > Speichern.

Prüfung: 33 ausführbare Inline-Skripte auf Syntax geprüft. Numerischer Node-Test für Profile, Formeln, fehlende und ungültige Daten. Edge-Bedienungstest aller vier Strategien prüft Übernahme, geänderte Drehzahl, manuellen Vorschub, Speichern, Wiederöffnen und erneutes Übernehmen. Zusätzlich Bibliotheksdaten unverändert, Werkzeugwechsel, Materialwechsel und fehlendes Profil geprüft. Keine unbehandelten JavaScript-Fehler. Tests unter windows/tests/tool-strategy-data.test.cjs und tool-strategy-data.browser.cjs (isolierter Testbrowser, Debug-Port 9341).

Update-Paket unter windows/updates/werkzeugdaten-strategien-2026-11-29; identisches ZIP in Update-Downloads. Ausgangs-HTML SHA-256 bf860b8626fe8393db9b2784a83d23673d14964792867325bd2a6f123913a357, neue HTML SHA-256 5092889c1600f79f3c63e03c5cf270bf4bbab1cd99013d8bd18e8ad04738c3c1. Updater an einer Kopie einschließlich Sicherung und erneutem Aufruf geprüft. Installierte Software unverändert.

Benutzerrückmeldung am 29.11.2026: „funktioniert erst mal“. Damit liegt eine vorläufig positive Rückmeldung aus der installierten Version vor. Ein ausführlicher Test aller Kombinationen und Grenzfälle wurde nicht bestätigt. Weitere Praxistests bleiben offen. Quellcode und Update-HTML bleiben gegenüber dem getesteten Paket unverändert.