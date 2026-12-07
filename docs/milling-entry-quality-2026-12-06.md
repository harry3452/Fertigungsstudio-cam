# 3D-Fräsen: Einstieg und Bahnabstand

Historischer Entwicklungsstand; inzwischen in [Windows/Linux 0.3.8 veröffentlicht](release-0.3.8-2026-12-07.md). Aktuelle native Prüfungen und offene Praxistests stehen im Releasebericht.

[English](milling-entry-quality-2026-12-06.en.md)

Entwicklungsstand vom 06.12.2026, noch nicht vom Benutzer abgenommen. Ergänzt die [Bereiche und Aufmaße](milling-regions-2026-12-06.md). Öffentliche Windows-/Linux-Vollpakete bleiben 0.3.7.

## Neu und testen

- **3D Ebenenschruppen und Restmaterial:** Im linken Reiter Eintauchen zwischen senkrecht, Rampe und Helix wählen. Winkel 0,1–15 Grad; bei Helix zusätzlich Bahnradius. Eintauchvorschub bleibt im Werkzeugreiter.
- Rampe nutzt einen zusammenhängenden geraden Bahnabschnitt; Helix sucht einen nahen freien Kreis einschließlich Fräser und Verbindung. Beide werden gegen obere Modellhülle, Aufmaße und Bereichsaussparungen geprüft. Passt kein Einstieg, erscheint der gemeinsame Fehlerhinweis; kein stiller senkrechter Ersatz.
- Einstieg beginnt konservativ ab Rohteiloberseite, auch bei tieferen Startwerten. Getrennte Bahnen starten erneut; das kann Luftwege erzeugen. Die Schneidenlänge muss dafür ausreichen. Helixsuche ist lokal und begrenzt; kein globaler Beweis, dass nirgendwo Platz vorhanden ist.
- **Parallel-/Kreuz-/Radial-/Spiralschlichten:** Im Reiter Bahnen optional Abstand aus theoretischer Rautiefe berechnen. Kugelradius beziehungsweise Torus-Eckenradius bestimmen den Wert; Vorschau aktualisiert sofort. Manueller Abstand bleibt beim Umschalten erhalten. Ungeeignete Werkzeuge werden abgelehnt.
- Rautiefe ist ein geometrischer Richtwert für einen waagerechten Querschnitt. Neigung, Raster und Modellapproximation können die tatsächliche Oberfläche verändern; keine Rauheitszusage für beliebige Freiformflächen.

Zum Testen zuerst eine berechenbare 3D-Schruppoperation öffnen, im Reiter Eintauchen Rampe wählen und neu berechnen. Danach Helix mit kleinem Radius prüfen. Für den Qualitätsabstand einen Kugelfräser beim 3D-Schlichten wählen. Neue Einstellungen, Bahnanzeige und Wiederöffnen eines gespeicherten Projekts prüfen.

## Paket und Dateiformat

Das kumulative Testupdate CNC-PathForge-Fraesstrategien-3D-Testupdate.zip enthält auch sämtliche vorherigen Bereiche-/Aufmaßänderungen. Windows schließen, entpacken, Update-starten.cmd ausführen. Linux schließen und sh Update-Linux.sh ausführen; portable Installation gegebenenfalls als Pfadargument. Ausgangs-/Zielhash, Sicherung und Wiederholung werden geprüft; Bibliotheks-/Projektdateien bleiben erhalten. Keine automatische Anwendung auf die Benutzerinstallation.

Projekte mit Rampe/Helix oder Rautiefenautomatik verwenden **v10**, damit ältere Programme diese Parameter nicht still ignorieren. Andere 3D-Projekte bleiben v9; normale Projekte behalten v6/v7/v8. Beide Betriebssysteme brauchen den passenden neuen Stand. Bestehende Bahnen neu berechnen.

## Nachweise und Grenzen

38 numerische JS-Suiten bestanden. Neue unabhängige Tests prüfen tatsächliche Segmentwinkel, Eintauchvorschub, Rohteilbezug, Werkzeughülle, Aussparungen, Restquelle, falsche Parameter und verweigerten Einstieg; Rautiefenabstand mit unabhängiger Kreissagitta sowie alle vier Schlichtverfahren geprüft. 60 kanonische Module und 87 eingebettete Skripte geprüft.

Sechs isolierte Browserabläufe bestanden: neue Eintaucharten und Qualitätsberechnung mit echten Workern, v10-Dateirundlauf, bestehende Bereichsauswahl, alle 26 experimentellen Dialoge, Werkzeugbibliothek und Werkzeugwahl bis Mach4. Testpatch an künstlichen Windowsinstallationen und POSIX-Dateiablauf unter Git Bash geprüft; **kein nativer Linux-Test des neuen Payloads**. Benutzertest offen.

3D bleibt Bahnvorschau mit gesperrter NC-Ausgabe. Keine allgemeine Halter-/Spannmittelprüfung, Hinterschnittbearbeitung, vollständige adaptive Eingriffsregelung oder Maschinenfreigabe. Die übrigen Strategien wurden regressionsgeprüft, nicht pauschal fertiggestellt.
