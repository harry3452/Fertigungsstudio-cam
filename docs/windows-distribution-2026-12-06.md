# Testerversion und Updates

[English](windows-distribution-2026-12-06.en.md)

Version 0.3.6-preview.20261206 enthält den aktuellen Entwicklungsstand einschließlich Laser-DXF und grafischer Werkzeugauswahl. Vollständiges Windows-x64-Paket; einmal entpacken und Start-Setup.cmd ausführen. Neue Tester brauchen keine Vorversion.

## Updates

Die neue installierte Version prüft beim Start und über die Kachel Updates die öffentlichen GitHub-Vorschauversionen dieses Projekts. Eine neuere Version wird an der Kachel und in der Statuszeile angezeigt. Herunterladen und installieren lädt das vollständige Setup, prüft Größe und GitHubs SHA-256-Digest, fragt bei ungespeicherter Arbeit über den vorhandenen Speicherschutz nach, schließt die Anwendung und startet sie nach erfolgreicher Installation neu. Kein GitHub-Konto für Downloads nötig. Bei Netzwerkfehlern kann erneut geprüft werden. Keine Hintergrundinstallation ohne Klick.

Vorversionen ohne neuen Starter benötigen dieses vollständige Paket einmal manuell. Nach Schließen des Updatefensters erfolgt kein automatischer Installationsstart; ein fertig geladenes Paket kann erneut über Jetzt installieren gestartet werden. Abgebrochene/fehlerhafte Downloads werden nicht ausgeführt. Nur feste GitHub-Releaseadressen und bekannte HTTPS-Weiterleitungsziele sind erlaubt, kein Downgrade. Der Vorschaukanal verwendet versionierte Tags mit Datum; neue Veröffentlichungen müssen das passend benannte Setup-EXE direkt als Releaseasset enthalten. Das ältere ZIP allein reicht für automatische Installation nicht.

DesktopProfile mit Bibliotheken und Einstellungen bleibt außerhalb der Programmdateien. Projektdateien werden nicht gelöscht. Das Update ist kein zusätzliches Backup eigener Dateien. Die Paketprüfung vertraut dem Projekt-GitHub-Konto und ersetzt keine Signatur; Anwendung und Setup sind weiterhin unsigniert. Installationsfehler zeigen einen Hinweis samt Logpfad.

## Fehler und Ideen

Zwei Kacheln öffnen vorbereitete öffentliche GitHub-Formulare. Programmversion ist vorausgefüllt; Schritte, Ergebnis, Bilder und Vorschläge trägt der Tester selbst ein. GitHub-Anmeldung zum Abschicken erforderlich. Kein automatischer Versand von Projekten, Bibliotheken oder persönlichen Daten.

## Grenzen

Entwicklungsvorschau zum Testen, keine Maschinenfreigabe. 26 experimentelle Strategien weiterhin ohne NC-Ausgabe. Bestehende Grenzen bei Kollision, 5 Achsen, Drehen/Laser und SpacePilot gelten unverändert. Automatische Prüfungen und tatsächlicher Benutzertest bleiben getrennt.

Update-Assetformat: [GitHub REST-Dokumentation](https://docs.github.com/en/rest/releases/assets).

## Prüfstand 06.12.2026

29 numerische JS-Suiten, 77 Inline-Skripte/49 eingebettete Module, DE/EN-Browserabläufe, C#-Updatepolicy und nativer GitHub-Kanal geprüft. Der echte Downloadpfad wurde mit dem bekannten OCCT-Quellarchiv einschließlich Weiterleitungen, Länge und SHA-256 getestet; das Archiv wurde nicht ausgeführt. Der native Starter lädt die aktuelle Oberfläche; STEP und DXF funktionieren. Speicherschutz/Verwerfen und Beenden der eigenen Dienste sind separat nativ bestanden.

Ein tatsächliches isoliertes Upgrade von 0.3.5 auf einen 0.3.6-Kandidaten ist bestanden: falsche Prüfsumme vorab blockiert, zusätzlich abgelegte Projektdatei und getrennte Profil-Testdatei erhalten; alle 14919 installierten Paketdateien unabhängig nach Hash geprüft. Nachfolgend wurde die letzte große Hashprüfung in den Hintergrundthread verschoben und der endgültige Starter erneut nativ geprüft. Der endgültige Installer ist ebenfalls isoliert installiert; alle 14920 Paketdateien sind unabhängig nach Hash geprüft. Der Testmodus unterdrückt den automatischen Neustart, damit kein normales Benutzerprofil geöffnet wird. Keine Installation oder Änderung der echten Benutzeranwendung.

## Veröffentlichung

[Version 0.3.6](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.6-preview.20261206) ist öffentlich. Alle fünf Assets nach Größe/GitHub-Digest geprüft; Setup und Full-ZIP anonym per HTTP200 erreichbar. Main enthält den aktuellen Quellstand und Meldeformulare. Normaler Benutzer-Updatetest und Clean-VM-Test bleiben ausstehend.
