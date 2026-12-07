# Windows-/Linux-Vorschau 0.3.8

[English](release-0.3.8-2026-12-07.en.md)

Zylinderrohteil im Setup mit Durchmesser/Länge entlang Z, passendem Umrahmen, runder Anzeige und gerastertem Materialabtrag. Sieben 3D-Verfahren mit echten Bereichen/Aussparungen und getrenntem XY-/Z-Aufmaß. Neu sind geprüfte Rampen-/Helix-Einstiege beim 3D-Schruppen und theoretischer Rautiefenabstand beim Kugel-/Torusschlichten. Eine bestehende Blockade der Werkzeugwahl beim Berechnen wurde behoben.

Zylinderprojekte verwenden v11, 3D-Einstieg/Qualität v10, andere neue 3D-Projekte v9; ältere Projekte bleiben lesbar. Beide Betriebssysteme benötigen diesen aktuellen Stand. Alte Bahnen neu berechnen.

39 numerische Suiten und isolierte Browserprüfungen bestanden. Paket- und native Plattformprüfungen werden für diese Veröffentlichung separat dokumentiert. Benutzer meldet Änderungen als vorhanden; umfassender Praxistest steht aus. Zylinder-CAM verwendet vorerst die Rechteckhülle mit möglichen zusätzlichen Luftwegen. 26 experimentelle Strategien einschließlich 3D bleiben ohne NC. Keine allgemeine Halter-/Spannmittelprüfung oder Maschinenfreigabe. Linux-Ziel: Ubuntu24.04 x86_64/glibc2.39.

Unsignierte Entwicklungsvorschau. Eigene Projekte separat sichern. Bibliotheken und private Modelle sind nicht enthalten.

Paketprüfung abgeschlossen: native Windows-Oberfläche vor/nach Installation, echte CAM-/STEP-/DXF-Funktionen und Speicherschutz bestanden. Eine vollständige isolierte 0.3.7-Installation wurde über den echten Updater auf 0.3.8 aktualisiert; falsche Prüfsumme abgelehnt und zusätzliche Benutzerdatei/separater Profilmarker erhalten. Alle 10.741 installierten Dateien stimmen nach Imports mit dem Manifest überein. Zehn C#-Updateprüfungen bestanden. Linux-Build47858949635 und Veröffentlichung47860348407 einschließlich39 gemeinsamer JS-Suiten bestanden. Windows- und Linux-Veröffentlichung abgeschlossen. Menschliche Abnahme bleibt offen.

Veröffentlicht und öffentlich geprüft: [Windows 0.3.8](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.8-preview.20261207) · [Linux 0.3.8](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.8-linux-preview.20261207). Originale 0.3.7-Updatekanäle, exakte Dateihashes/-größen, Prüfsummenabrufe und Paket-HEAD200 geprüft. Windowsquelle 1cb093479a66e098d299abdae8af51d87928f88f; Linuxquelle e01cf475586ed7e2756d288696b0f66a878056fb; gemeinsame UI-SHA256 ea9095b5c2e607e0bfc7ec9ed9bee33a388acb4f6810029439776e91529189ae. Deinstallations-Datenerhalt und unveränderte Hashes der Benutzerinstallation nachgewiesen. Menschliche Abnahme bleibt getrennt.
