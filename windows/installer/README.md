# Windows-Installer bauen

Deutsch · [English](README.en.md)

Das Setup enthaelt die aktuelle Windows-HTML, einen aus Quellcode gebauten WinForms/WebView2-Starter, den vorhandenen CAM-Dienst und die vollstaendige Python/OCP-STEP-Komponente. Es ist kein Paket des aelteren Rust-/Browser-Prototyps.

## Bau und Herkunft

Werkzeuge und exakte Downloads stehen in build-inputs.json. Benoetigt werden Windows x64, .NET Framework ab 4.6.2 mit C#-Compiler, Windows PowerShell, Git, Inno Setup 7.1.1, WebView2-SDK 1.0.4370.26 sowie der signierte Microsoft-Offline-Runtime-Installer. Die Ordnerstruktur und der genaue Aufruf stehen in der englischen Bauanleitung.

Build-Installer.ps1 erhaelt RuntimeDir, ToolDir und einen neuen BuildRoot. Alle 877 Laufzeitdateien werden gegen runtime-lock.json geprueft. Ergebnis: gebuendelte Anwendung, BUILD-INFO.json, PAYLOAD-MANIFEST.json und Setup-EXE. RuntimeDir kann aus dem isoliert entpackten Release gewonnen werden. Keine grossen Binaerdateien oder Benutzerprofile ins Quellcode-Repository kopieren.

Der Desktop-Starter und die Paketierung sind nachvollziehbar gebaut. Der komplette Neuaufbau der historischen CAM-/STEP-Executables aus ihrer gesamten Quell-/Abhaengigkeitskette bleibt Aufgabe #24; keine Behauptung eines bitidentischen Neuaufbaus.

## Getrennter Test

Setup mit /ISOLATEDTEST=1, /DIR zu einem geprueften leeren Testordner und den Silent-/NoIcons-Schaltern aus README.en.md starten. Der Testmodus verwendet eine andere AppId, ueberspringt Startmenue/Desktop/Programmregistrierung und installiert keine fehlende systemweite WebView2-Komponente. Er erzeugt trotzdem einen lokalen Uninstaller.

Der Test windows/installer/test-desktop.cjs verwendet zufaelligen Port, unsichtbares Fenster und eigenes Browserprofil. Er prueft aktuelle Oberflaeche, Englisch, Projektwerte, CAM-Planberechnung, echten STEP-Import, Ablehnung fremder Origins und das Beenden eigener Dienste. Danach nur diese Testinstallation deinstallieren; hinzugefuegte Benutzerdateien und das getrennte Profil muessen erhalten bleiben. Die vorhandene Benutzerinstallation bleibt unangetastet.

Die normale Installation uebernimmt die bisherige Desktop-Installer-Kennung und den Standardpfad. Bibliotheks-/Sprachprofil unter LocalAppData/Fertigungsstudio CAM/DesktopProfile wird bei Deinstallation behalten. Die Anwendung und das Setup sind unsigniert; Microsoft-Komponenten behalten ihre Signaturen. Die fehlende-Runtime-Installation wird mitgeliefert, aber nicht durch Entfernen der gemeinsamen Laufzeit auf dem Benutzer-PC getestet.

Als Standardversion veröffentlichen. Der Zusatz „preview“ bleibt für bestehende Updater in den technischen Namen erhalten.

Für den vollständigen Funktionsstand 0.3.4 zusätzlich -DrawingRuntimeDir mit der gebauten portablen DXF-Komponente angeben. Der Builder gleicht beide Python-Helfer mit den aktuellen Projektquellen ab und legt Anforderungen sowie Drittanbieterhinweise im Paket ab. BUILD-INFO.json vermerkt die enthaltene DXF-Komponente.

Der isolierte Testmodus verwendet auch eine leere Setup-Instanzsperre. Dadurch kann die echte Benutzeranwendung geöffnet bleiben; normale Installationen behalten ihre bisherige Instanzsperre.

Optional beschleunigt vorhandenes Node.js die Manifestbildung mit vier parallelen Dateistreams. Ohne Node bleibt die PowerShell-Prüfung erhalten; Inhalt und SHA256-Prüfung bleiben gleich.

## Updates ab 0.3.12

Updates.cs prüft öffentliche Releases samt festem Setupnamen, Größe und SHA-256-Digest. Der native Starter lädt und prüft das Paket; Install-Update.ps1 wartet auf den gespeicherten/beendeten Host und aktualisiert im bestehenden Verzeichnis. Dokumentation und Prüfgrenzen: [Bisheriges Verteilverfahren](../../docs/windows-distribution-2026-12-06.md). Jede neue Releaseversion muss in Updates.Current, distribution.js, Build-Installer.ps1, PathForge.iss, Pack-Distribution.ps1 und publish-release.cjs konsistent erhöht werden; HTML-Modul und DE/EN erneut einbetten. Das Setup-EXE neben dem Voll-ZIP veröffentlichen. Keine Assets veröffentlichen, bevor die Uploads vollständig sind.
