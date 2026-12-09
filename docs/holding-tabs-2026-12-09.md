# Anbindungen – privates Testupdate, 09.12.2026

[English](holding-tabs-2026-12-09.en.md)

Programm schließen, ZIP vollständig entpacken und Update-starten.cmd starten. Der Updater prüft den Programmstand und die Prüfsumme und sichert die bisherige Oberfläche. Keine Neuinstallation. Projekte und Bibliotheken bleiben erhalten.

2D-Kontur → Anbindungen: aktivieren, Breite, Höhe und Anzahl einstellen. Automatische Breite entspricht dem Fräserdurchmesser; eine eigene Breite ist möglich. Automatische Verteilung oder manuelle Umfangspositionen in Prozent. Neu berechnen. Verknüpftes Schlichten und Federschnitt behalten die Stege und die ursprüngliche Breite auch mit kleinerem Fräser.

Testprojekt/holding-tabs.fscam enthält ein synthetisches Modell samt berechneter Kontur und Schlichten. Projekte mit aktiven Stegen verwenden Format v12; öffentliche Version 0.3.9 kann diese noch nicht öffnen.

Nur persönliche Entwicklerversion mit NC-Export, nicht öffentlich verteilen. Keine Maschinenfreigabe. Andere Taschen-/Schruppoperationen übernehmen diese Stege nicht automatisch. Benutzerabnahme offen. Linux-Skript unter Git Bash geprüft; native Linux-Abnahme dieses Updates offen.

Nachweise: 48 numerische Testsuiten; echte Modellkontur, vollständige Stegbreite über den Frässchnitt, kleinerer Schlichtfräser, Federschnitt, unabhängige NC-Prüfung, manipulierte Bahn abgewiesen, v12 mit beiden Bahnen wieder geöffnet, DE/EN-Seitenhilfe. Öffentliche Exportsperre unverändert. Kein Abschluss des gesamten 2D-Umfangs: allgemeine Kontur-Rampen/Helix, echtes adaptives Fräsen und vollständige Kollisions-/Maschinenprüfung bleiben offen.

Eigene Positionen: Position am Bauteil anklicken aktivieren, Kante überfahren (farbig hervorgehoben), klicken. Gelbe Stege erscheinen direkt am Modell. Mehrere Positionen nacheinander; Auswahl beenden oder Esc. Positionen löschen entfernt alle eigenen Positionen. Prozentwerte können weiterhin bearbeitet werden.

Unterkanten-Auswahl und Materialabtrag: Stegpositionen an der projizierten Modellunterkante (bei manuellen Rechtecken: Zielhöhe) anklicken. Vollständig entfernte Bereiche haben keine künstliche Bodenfläche mehr, verbleibende Stegoberseiten werden gelb markiert. Tatsächliches Bodenaufmaß bleibt als Restmaterial sichtbar. Keine automatische Änderung der Frästiefe. Die Markierung hebt nur vorhandenes Material hervor und erzeugt keine simulierten Stege. Auch Setup-Simulation berücksichtigt die Stegregionen. Neue Benutzerabnahme offen.
