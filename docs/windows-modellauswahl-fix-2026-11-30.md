# Modellauswahl: Fenster bleibt zu - Korrektur 30.11.2026

[English](windows-modellauswahl-fix-2026-11-30.en.md)

Anwender meldet auch nach dem ersten Auswahlupdate: Fenster bleibt offen. Installierte HTML nur lesend geprueft: c8524eaa..., also richtige Updatefassung vorhanden. Der vorherige Stand ist nicht als funktionierend bestaetigt.

Gefundener Fehlerpfad: beginAxis pruefte die Kanten vor dem Eintritt in die grosse Auswahl. Eine leere Kantenliste warf einen Fehler; der Setup-Handler oeffnete sofort das Fenster wieder. Dieser Pfad ist nun entfernt. Die Auswahlansicht bleibt auch ohne Kandidaten offen und zeigt einen Hinweis. Nur Auswahl oder ausdrueckliches Abbrechen fuehren zurueck. Das ist ein nachgewiesener Fehlerpfad; ohne Anwenderteil ist nicht bewiesen, dass er allein dessen Verhalten verursacht hat.

Kandidaten werden aus dem vollstaendigen Modell gewonnen; zusaetzlich kommen gerade, ausschliesslich aus Linien bestehende STEP-Kantenringe hinzu. Gemischte oder gekruemmte Ringe sind dadurch nicht pauschal als gerade freigegeben. Die kleine Setup-Vorschau ist kein Auswahlbereich.

Test windows/tests/picking-start.browser.cjs: kompletter bisheriger Z-/Kontur-/Flaechenablauf sowie absichtlich leere Kandidatenliste. Nach echter Z-Button-Betaetigung bleibt das Setup geschlossen, grosse Ansicht breiter als 90 Prozent des Fensters, kein sofortiges Wiederaufklappen; ausdruecklicher Abbruch stellt Setup wieder her. Keine unbehandelten JS-Fehler. 37 Skripte syntaktisch gueltig. Benutzerpruefung offen.

Paket windows/updates/modellauswahl-fix-2026-11-30 akzeptiert vorherige Auswahl-, Z- oder Temposkala-Version. HTML SHA256 385f6f82317811b2acfbbf7427885f9df1faf3359b2780c4c8dd7d29d4054707. Keine automatische Installation.


Weitere Benutzerrueckmeldung 30.11.2026: Kanten werden weiterhin nicht erkannt; nach Schliessen liess sich das Teil nicht mehr bewegen. Auch die FIX-Fassung ist damit nicht bestaetigt. Separater Browser-Regressionslauf mit echtem Rechtsziehen funktioniert am synthetischen Quader waehrend der Auswahl und nach Abbrechen/Schliessen. Dies reproduziert den Nutzerfehler nicht. Dateipfad des konkreten STEP/STL und verwendete Maustaste wurden abgefragt; Antworten stehen aus. Bis dahin kein weiteres vermeintlich fertiges ZIP. Test: windows/tests/picking-navigation.browser.cjs.
