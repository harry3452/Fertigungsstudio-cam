# Große Modellauswahl und erkennbare Kanten - 30.11.2026

[English](windows-modellauswahl-2026-11-30.en.md)

Benutzer meldete nach dem Z-Update schlecht erkennbare Kanten und eine kleine, lückenhafte Setup-Vorschau. Der erste Z-Stand ist deshalb nicht uneingeschränkt bestätigt. Folgeupdate im Entwicklertest erfolgreich, Benutzertest offen.

Gemeinsame Auswahlansicht für Z-Kante, Konturen und Flächen: großer Modellbereich, ausgeblendeter Setup-/Strategiedialog und Baum. Ende/Abbrechen stellt Ansicht und Dialog wieder her; bestehende Strategie-Callbacks öffnen ihre zugehörigen Reiter. Ein noch offener modaler Dialog wird für die Auswahl freigegeben und danach mit denselben Eingabeknoten wieder geöffnet. Kein zweiter Parameterspeicher. Wählbare Z-Kanten sind hellblau mit dunklem Rand, unter dem Zeiger gelb. Konturen haben stärkere kontrastreiche Linien. Z-Auswahl zeigt keine fremden horizontalen Konturen mehr als scheinbare Z-Kandidaten.

Die statische Setup-Vorschau ließ zuvor durch Dreiecksauslassung Flächen weg; sie zeichnet nun alle Dreiecke. Bei sehr großen Modellen kann ihr Aufbau länger dauern. Interaktive Hauptansicht verwendet weiterhin ihren bisherigen Solid-Renderer. Keine Änderung der CAM-Berechnung. Quelle windows/modules/picking-view.js vollständig eingebettet; Änderungen auch im zentralen Picker und im Setup-Vorschaurenderer.

Test windows/tests/picking-view.browser.cjs: echte Bildschirmwahl einer schrägen Z-Kante, geschlossener Setup-Dialog während Auswahl, Escape-Rückkehr, Ausrichtung, Umkehrung, Originalbytes und Projektdatei-Import; allgemeine Kontur-/Flächen-Auswahl aus offenem modalen Setup sowie Wiederherstellung derselben Eingaben nach Abbrechen. Keine unbehandelten JS-Fehler. 37 ausführbare Skripte syntaktisch geprüft. Echter Anwenderteil und alle Strategiekombinationen noch nicht bestätigt.

Update windows/updates/modellauswahl-2026-11-30 akzeptiert das erste Z-Update oder die bestätigte Temposkala. Z-Funktion enthalten. Neue HTML SHA256 c8524eaaf4a8b0610d3de826d7728461b1d2598096aadb865828c9feeaf2bbab. Installation unverändert; Updater an Kopie prüfen.


Benutzertest negativ: Setup bleibt offen. [Korrektur](windows-modellauswahl-fix-2026-11-30.md).
