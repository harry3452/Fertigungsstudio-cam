# Öffentliche Vorschau 0.3.9

[English](release-0.3.9-2026-12-08.en.md)

Windows-/Linux-Veröffentlichung in Vorbereitung. Dauerhafter DE/EN-Hinweis gegen Maschinentests und gesperrter Fräs-/Dreh-NC-Export. Berechnung, gemeinsame Simulation, Bibliotheken und Projekte bleiben nutzbar. Öffentliche Post-APIs liefern nur nummerierten, nicht ausführbaren Prüftext. Kein Laufzeitschalter entsperrt die Ausgabe. Persönliche Entwicklerpakete bleiben getrennt/lokal und sind aus öffentlichen Release-Dateien und dem aktuellen öffentlichen Quellbaum ausgeschlossen. Keine Maschinenfreigabe.

Build-Prüfung verlangt für beide Plattformen die exakt kanonische gesperrte Oberfläche. Windows-Installermetadaten und Linux-Buildinfo kennzeichnen public-preview, machineUseAllowed=false und ncExportBlocked=true. Native Smoke-Tests verlangen Sperrfunktion und Warnbalken. Früher verteilte Versionen bleiben unverändert und müssen aktualisiert werden.

Automatisiert bestanden: 47 numerische JS-Suiten, 10 C#-Updaterprüfungen, Public-/Private-Releaseprüfung und isolierte Browserabläufe. Native Windows-Oberfläche vor/nach frischer Installation, öffentliche Exportsperre, CAM/STEP/DXF und Speicherschutz bestanden. Eine vollständige isolierte 0.3.8 wurde über den echten Updater auf 0.3.9 aktualisiert; zusätzliche Projekt-/Profilmarker blieben erhalten und eine falsche Prüfsumme wurde abgelehnt. Alle installierten Payload-Dateien stimmen mit dem Manifest überein; Deinstallation erhält eine hinzugefügte Datei, echte Benutzerinstallation unverändert. Nativer Linux-Build 48121278569 und Veröffentlichung48122669125 einschließlich Exportsperre, eingefrorener Qt-/CAM-/STEP-/DXF-Laufzeit und unveränderlicher Payload bestanden. Windows-/Linux-Veröffentlichung abgeschlossen. Keine menschliche Hardware-/Maschinenabnahme behauptet.

Veröffentlicht und öffentlich geprüft: [Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.9-preview.20261208) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.9-linux-preview.20261208).

Quellcommit: 209c5f994d28c324f8fe2dad4275a0fefa1f457c; UI SHA256 74306f6540aef227cac06c04dca476721b49182bfad6063bfde2f00c32f40538.

Öffentliche Dateien: erwartete Hashes/Größen, heruntergeladene kleine Metadaten-/Prüfsummendateien und Paket-HEAD200 geprüft. Alte 0.3.8-Updater wählen das plattformrichtige0.3.9-Paket. Menschliche Tests bleiben getrennt.
