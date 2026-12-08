# Vorschausperre für Maschinenausgabe

[English](preview-lock-2026-12-08.en.md)

Maschinentests sind in diesem Entwicklungsstand untersagt. Dauerhafter DE/EN-Warnbalken und Hinweise im Postprozessor erklären die Einschränkung. Beide Exportfunktionen weisen jeden Aufruf ab; beide öffentlichen Post-APIs liefern ausschließlich nummerierten, nicht ausführbaren Prüftext mit exportBlocked=true, machineUseAllowed=false und Dateiname .preview.txt. Keine Bestätigung, Projekteinstellung oder Benutzervoreinstellung hebt die Sperre auf. Berechnung, Simulation und Projektspeicherung bleiben verfügbar. Die Anwendung sperrt ihre Ausgabe; absichtliche Quellcodeänderung oder manuelles Abschreiben verhindert sie nicht.

45 numerische Suiten bestanden, einschließlich Sperr- und Parserprüfung. Isolierte Browserprüfungen decken beide Exportwege, DE/EN-Hinweise, Kollision/Simulation, echte Rust-Plan-/Konturberechnung, unabhängigen Endpunktvergleich und Wiederöffnen gespeicherter Bahnen ab. Bildschirmaufnahme geprüft. Testweise Dekodierung nur unter tests/helpers, niemals in der Anwendung eingebettet. Native WebView- und neue Linux-Payload-Abnahme bleiben offen.

Testpaket: windows/updates/preview-lock-2026-12-08. SHA256 89f9ac2c58d03cdcaa232181923ffc111ec79eb02df9d93996ed68f9cfb2b12a. Updater prüfen Ausgangs-/Zieldatei und sichern das Original. Benutzerinstallation unverändert; Benutzertest offen. Nicht gepusht oder als Vollrelease veröffentlicht. Früher verteilte 0.3.8-Versionen und alte NC-Dateien bleiben unverändert und dürfen nicht für Maschinentests genutzt werden.

Endgültige Nachweise: milling-regions-browser-1796746580881; preview-lock-update-check-1796746553454. Windows- und POSIX/Git-Bash-Updatetests bestanden: geprüfte Sicherung, Wiederholung, Benutzerdatenerhalt, Ablehnung unbekannter Ausgangsdatei und manipulierter Payload.
