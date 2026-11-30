# STEP-Kantenauswahl und eingefrorene Ansicht - 30.11.2026

**Teststatus nachgetragen:** Nur vorlaeufig positiv; Anwender meldet weitere Probleme. Gruendlicher Praxistest und konkrete Fehlerbeschreibung stehen aus. Keine abschliessende Freigabe.

[English](windows-step-auswahl-2026-11-30.en.md)

Status: Fehler an konkretem Anwenderteil reproduziert und Korrektur an beiden lokalen Testteilen geprueft. Anwender bestaetigt am 30.11.2026: funktioniert; Abschluss autorisiert. Die vorherige Modellauswahl-FIX-Fassung wurde vom Benutzer als weiterhin fehlerhaft gemeldet.

Test inv.stp liegt im vom Benutzer genannten lokalen Modellordner; dort befindet sich auch testteil.step. Beide wurden nur fuer lokale Entwicklertests verwendet, nicht als Modelle, eingebettete Bytes oder Vorschaudaten nach Git kopiert.

Ursache: Die geometrisch platzierte CAD-Konturliste aus CADGeometry.locate enthaelt keine originalen segments-Datensaetze. Die neue Z-Kantenauswertung erwartete dennoch wire.segments.filter. Dies loeste TypeError aus und unterbrach den Zeichenschleifenablauf. Damit schlugen sowohl Auswahl als auch nachfolgende sichtbare Kamerabewegungen fehl. Die vorigen synthetischen STL-Tests erfassten diesen STEP-Vertrag nicht.

Korrektur: Kantenlogik erhaelt die echte, gegebenenfalls gedrehte STEP-Topologie mit Kurvensegmenten. Kreiszentren werden in dieselben platzierten Koordinaten wie die Meshkanten gebracht. Die reine Kantenfunktion behandelt fehlende optionale Segmente zudem ohne Ausnahme. Keine pauschale Freigabe gekruemmter Kanten.

Nachweis: Test inv.stp lieferte nach Korrektur 30 Kandidaten. Bei diesem und testteil.step jeweils echte Bildschirmkante angeklickt und zu Z ausgerichtet. Rechtsziehen veraendert nicht nur Kamera-Zahlen: neue Canvas-Zeichenaufrufe wurden vor Auswahl sowie nach Auswahl/Setup-Schliessen nachgewiesen. Keine unbehandelten JS-Ausnahmen. 37 eingebettete Skripte syntaktisch geprueft.

Regressionen: windows/tests/part-orientation.test.cjs prueft nun auch platzierte CAD-Konturen ohne raw segments; windows/tests/step-axis.browser.cjs bekommt lokale Testdaten ausschliesslich ueber CPF_STEP_SOURCE, CPF_STEP_PREVIEW, CPF_STEP_TOPOLOGY. Isolierter Edge/Chromium auf Debug-Port 9350; niemals Benutzerprofil verwenden. Die STEP-Quelldateien selbst sind nicht Teil des Repositories.

Paket windows/updates/step-auswahl-2026-11-30; vorherige Auswahl-/Z-/Temposkala-Staende werden per SHA256 validiert. Neuer HTML SHA256 b1bc4a88256da79a51e43974fb20a03334888ccf769fa3ae1f6a70e09c7890b4. Keine automatische Aenderung der Installation; bitte neuen Anwenderlauf abwarten. Die separat offene STEP-Zielflaechenfunktion ist damit nicht pauschal behoben.


## Nachtrag zum Teststatus, 30.11.2026

Der Anwender relativiert die erste positive Rueckmeldung: noch nicht wie gewuenscht, weitere Probleme vorhanden; genauer Praxistest und Fehlerbeschreibung folgen spaeter. Stand 33a50e1 ist nur vorlaeufig positiv getestet, keine abschliessende Funktionsbestaetigung. Heute keine weitere Funktionsaenderung.
