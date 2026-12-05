# Eingabewerte markieren ohne Dialogverlust

[English](windows-eingabemarkierung-2026-12-05.en.md)

Benutzer meldet: Beim Markieren alter Werte mit der Maus schliesst das Einstellfenster, Eingaben muessen erneut geoeffnet werden. Fehler vor Korrektur mit echten Mausereignissen reproduziert: Ziehen vom Zahlenfeld in den Dialogrand erzeugt einen Klick auf studioDialog; dessen pauschaler Klickhandler schloss das Fenster.

Korrektur: Mausursprung und Bewegung werden beruecksichtigt. Eine Textmarkierung darf keinen fremden Schliess-/Navigationsklick ausloesen. Nichtmodale Seitenleisten schliessen nicht beim Klick auf eigene freie Flaechen. Modale Hintergrundschliessung nur bei bewusstem Klick mit Druecken und Loslassen ausserhalb; Klicks im inneren Dialogabstand gelten nicht als Hintergrund. X/Schliessen und Escape bleiben erhalten. Alle Einstellungen im gemeinsam genutzten Studio-Dialog profitieren; keine Aenderung an CAM-Berechnungen oder gespeicherten Bibliotheken.

Pruefung input-selection.browser.cjs: echte Mausmarkierung/Ersetzen in Flaechenschrupp-Zahlenfeld und Setup-Rohteilmass, andere ungespeicherte Werte/aktuelle Bearbeitung erhalten; modales Projekt-Namensfeld ueber den Dialogrand markieren und ersetzen; bewusstes Hintergrundschliessen, Escape und X. Vorher nachvollziehbarer Dialogabbruch, nachher bestanden; keine unbehandelten Browserfehler. Feldhilfen bleiben aktiviert. Benutzertest der Korrektur offen.

Update: Update-Downloads/CNC-PathForge-Eingabefelder-Update.zip. Projekt speichern, Programm schliessen, ZIP entpacken und Update-starten.cmd ausfuehren. Kleines Oberflaechenupdate, kein Vollinstaller; keine automatische Installation und keine main-/Release-Aenderung.
