# Zylindrisches Rohteil im Setup

Historischer Entwicklungsstand; inzwischen in [Windows/Linux 0.3.8 veröffentlicht](release-0.3.8-2026-12-07.md). Aktuelle native Prüfungen und offene Praxistests stehen im Releasebericht.

[English](cylinder-stock-2026-12-06.en.md)

Entwicklungsstand 06.12.2026, Benutzertest offen. Setup → Rohteil und Material → Rohteilform bietet Quader oder Zylinder. Zylinder: Durchmesser in XY, Länge entlang Z. Anzeige direkt am Hauptmodell, keine zusätzliche Vorschau.

Passend umrahmen bestimmt den Durchmesser aus den tatsächlichen Modellpunkten statt pauschal aus den Rechteckecken. Zentrieren, Bauteilversatz und Z-Ausrichtung bleiben verfügbar. Zu kleine Durchmesser und ungültige Werte blockieren Übernehmen. Bei der Z-Ausrichtung bleibt der Zylinder entlang Z und wird bei Bedarf passend vergrößert. Die Auswahl der Rohteilform allein ändert den gespeicherten Stand erst mit Übernehmen.

Rohteilrahmen und Bahnen-Draufsicht sind rund. Die gerasterte Materialabtragsvorschau startet mit Kreisquerschnitt und zählt die leeren Rechteckecken nicht als Material. Volumen und Rundung bleiben Rasterapproximationen. Auch ohne Modell lässt sich das Rohteil anzeigen und einstellen.

**Berechnungsgrenze:** Vorhandene Frässtrategien verwenden weiterhin die umschließende Rechteckhülle. Zusätzliche Luftwege sind möglich; die Rohteilform ersetzt keine gewählte Bauteilkontur. Keine neue Kollisions- oder Maschinenfreigabe.

Zylinderprojekte einschließlich gespeicherter Bahnen verwenden v11, damit ältere Programme sie ablehnen und nicht als Quader interpretieren. Alte Projekte bleiben lesbar; beim Rückwechsel zum Quader werden Zylinderparameter entfernt. Geänderte Rohteile machen alte Bahnen ungültig. Beide Plattformen brauchen denselben neuen Stand.

Testpaket: CNC-PathForge-Zylinder-Rohteil-Testupdate.zip im lokalen Update-Downloads-Ordner. Kumulativ mit den bisherigen 3D-Änderungen. Programm schließen, entpacken, Update-starten.cmd; Linux sh Update-Linux.sh, gegebenenfalls mit portablem Programmpfad. Prüfsumme/Sicherung vor Austausch, keine automatische Installation und keine Benutzerbibliotheken enthalten.

39 numerische Suiten bestanden, einschließlich tatsächlichem Windows-Materialmodell und unabhängigen Radial-/Volumenprüfungen. Vier Browserabläufe bestanden: Zylinder-Setup/CAM/Material/Speichern/v11/Rückwechsel, Materialanzeige, 3D-Einstiege und Werkzeugwahl bis Mach4. Anzeige anhand isolierter Bildschirmaufnahme geprüft. 62 kanonische Module und 89 Inline-Skripte geprüft. Update an künstlichen Windowsinstallationen und POSIX-Dateiablauf unter Git Bash geprüft. Manueller Benutzertest und nativer Linux-Test des neuen Payloads offen. Öffentliche Vollinstaller bleiben 0.3.7.
