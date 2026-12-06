# Windows-Vorschau 0.3.7

[English](windows-release-0.3.7-2026-12-06.en.md)

## Deutsch

Vollständige Windows-Vorschau 0.3.7 mit CAM-, STEP-/DXF-Laufzeit. ZIP komplett entpacken und Start-Setup.cmd ausführen, anschließend über das Startmenü starten. Keine Vorversion erforderlich. Bestehende 0.3.6-Installationen können die neue Version über Updates erkennen und installieren.

Neu gegenüber 0.3.6: Maschinenbibliothek mit Bildern und optionalen Drehzahl-/Vorschubgrenzen; Werkzeugeditor mit Live-Vorschau, Reitern und Schaft-/Halterprofilen; Maßprüfung vor NC; Taschen-Rampen-/Helix-Eintauchen und konservative Kurzschneidenprüfung wiederholter Tiefenlagen.

Fräser-/Bohrervorschau vom Benutzer positiv getestet. Eintauchen/Schaftprüfung mit positivem Ersttest, vollständige Abnahme aller Fälle offen. Drehwerkzeugdarstellung weiterhin unbefriedigend und vorerst zurückgestellt. Keine allgemeine Kollisionsprüfung, keine fertige 5-Achs-/Laser-NC-Ausgabe. 26 experimentelle Strategien bleiben von NC ausgeschlossen. Alte gespeicherte Bahnen neu berechnen; Projekte mit Maschinengrenzen brauchen Format v8-Unterstützung. Linux ist ein weiteres Ziel, noch keine Linux-Version.

Unsignierte Entwicklungsvorschau, keine Maschinenfreigabe. Avast-CyberCapture-Analyse eines 0.3.6-Installers bei einem Tester noch ohne Ergebnis; kein bestätigter Schadsoftwarefund bekannt. Schutz nicht abschalten. Eigene Projekte separat sichern; Installations-/Updatetests prüfen keine echte Maschinenfahrt.

## Prüfung

Automatisiert geprüft: 35 numerische JS-Suiten, Browser-CAM/NC-Abläufe und 10 C#-Updateprüfungen. Der endgültige Installer bestand die isolierte Neuinstallation mit nativer WebView-Oberfläche, CAM-Berechnung, STEP- und DXF-Import, Herkunftsschutz und Speicherrückfrage beim Beenden; seine Dienste wurden sauber beendet. Ein echtes Update einer vollständigen 0.3.6-Testinstallation auf 0.3.7 bestand einschließlich Ablehnung eines falschen Prüfcodes sowie Erhalt zusätzlicher Projektdatei und separatem Profilmarker. Alle 10.741 installierten Dateien stimmen mit dem Manifest überein; auch nach den Importtests entstanden keine Python-Bytecode-Caches und die Prüfsummen blieben unverändert. Die laufende Benutzerinstallation blieb unberührt. Kein Test auf einer sauberen Windows-VM und keine reale Maschinenfreigabe.

Am 06.12.2026 veröffentlicht: [Windows-Vorschau 0.3.7](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.7-preview.20261206). Alle fünf öffentlichen Dateien stimmen in Größe und SHA256 mit den geprüften Paketen überein. Das öffentliche Voll-ZIP lieferte HTTP 200; die heruntergeladenen Prüfsummen stimmen. Der originale Updater aus 0.3.6 erkennt den neuen öffentlichen Installer mit passender Größe und Prüfsumme. Quellstand des Tags: `b4081635b91f922235ebeda978c081c4d1b04402`.
