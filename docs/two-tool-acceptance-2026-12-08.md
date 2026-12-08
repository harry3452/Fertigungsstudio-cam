# Zwei-Werkzeug-Test: Planen und Außenkontur

[English](two-tool-acceptance-2026-12-08.en.md)

Lokaler Teststand vom 08.12.2026. **Automatisiert geprüft, Benutzertest offen; keine Maschinenabnahme.** Das Paket enthält den vorherigen Werkzeug-/Kollisions-/NC-Stand und eine Korrektur am Wiederherstellen der Post-Einstellungen.

## Prüffall

Rohteil **60 × 40 × 12 mm**, G54, Nullpunkt links vorne auf der Rohteiloberseite. Kein STEP-Import nötig: Der Prüfblock ist durch das Rohteil definiert. Diese Werte dienen dem Softwaretest, nicht als Schnittdatenempfehlung.

| Reihenfolge | Bearbeitung | Werkzeug | RPM | H | Eigene Sicherheit über Rohteil |
|---|---|---|---:|---:|---:|
| 1 | Planen, 1 mm Abtrag | T9901, Planfräser Ø32 | 3000 | 11 | 3 mm |
| 2 | Außenkontur, 6 mm Tiefe | T9902, Schaftfräser Ø8 | 6000 | 12 | 8 mm |

Die Gesamtaufspannung verwendet für den Wechsel die gemeinsame G54-Rückzugshöhe **Z +8 mm**. Es gibt genau einen manuellen Wechsel zu T9902 mit M0; keine automatische M6-Ausgabe. Spindel und Kühlung werden vorher gestoppt. Erst nach dem letzten Vorgang folgt XY0 auf sicherer Höhe.

## Bei dir testen

1. ZIP vollständig entpacken, Programm schließen, **Update-starten.cmd** ausführen und Programm neu starten. Die vorhandene Installation wurde hier nicht automatisch geändert.
2. Über **Datei → Projekt öffnen** die Datei **Testprojekt/Zwei-Werkzeug-Test.fscam** öffnen. Beide berechneten Bahnen sind bereits enthalten.
3. Gesamt-**Sim** starten: erst Planen, danach Außenkontur mit anderem Werkzeug.
4. **Postprozessor → Gesamtes Setup** öffnen. **Manuell mit M0**, Tabellenmodus und RPM/H je Bearbeitung mit obiger Tabelle vergleichen.
5. NC-Vorschau erzeugen, Post schließen und erneut öffnen. Werte müssen erhalten bleiben. Das Projekt kann ohne Neuberechnung wieder geöffnet werden.

**Testprojekt/Zwei-Werkzeug-Test-Referenz-nicht-ausfuehren.nc** ist der erzeugte Vergleichscode zum Lesen. Nicht auf einer Maschine ausführen. Echte Werkzeuge, Längen/H-Tabelle, Werkstücknullpunkt und Aufspannung sind darin nicht für deine Maschine eingerichtet.

## Ergebnis und Korrektur

Der Rust-Kern hat tatsächlich **40 Planbewegungen** und **21 Konturbewegungen** berechnet. Alle 35 Schnitt-Endpunkte stimmen nach unabhängiger Koordinatenprüfung mit dem ausgegebenen NC überein. Baumreihenfolge, beide RPM/H-Zuordnungen, Z vor Wechsel, M5/M9, genau ein M0-Wechsel sowie sichere Schlussfahrt bestanden. Doppelte H-Nummern für verschiedene Werkzeuge und RPM 0 wurden abgewiesen.

Gefunden und korrigiert: Der Postdialog lud vorher den Wechselmodus sowie RPM/H je Setup-Bearbeitung nicht vollständig zurück. Neu gespeicherte Zeilen enthalten die Werkzeugnummer; Einstellungen einer anderen Werkzeugzuordnung werden nicht still übernommen. Alte Setup-Zeilen ohne eindeutige Werkzeugzuordnung müssen gegebenenfalls einmal neu eingegeben werden.

Datei speichern → tatsächlich wieder öffnen → beide Bahn-Caches wiederherstellen → NC ohne Neuberechnung erzeugen liefert denselben Code. Der bestehende Werkzeug-/Kollisions-/Drehpost-Browserablauf und die numerischen Mehrwerkzeug-/Setup-Prüfungen bestanden ebenfalls.

Benutzerprüfung der installierten Anwendung und echter Maschinentest bleiben offen. Die öffentlichen 0.3.8-Vollinstaller enthalten diese lokale Korrektur noch nicht.
