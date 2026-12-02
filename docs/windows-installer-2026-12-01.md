# Vollstaendiger Windows-Installer - 01.12.2026

**Tagesabschluss 02.12.2026: vollstaendige ZIP 0.3.2.** Alle aktuellen UI-Aenderungen enthalten. Aus ZIP entpackte Setup-EXE erneut separat installiert und geprueft: 936 Payload-Dateien, Start/Englisch/CAM/STEP/Origin-Schutz/Shutdown/Deinstallation erfolgreich, eigene Benutzerdatei erhalten. [Download](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.2-preview.20261202), [Pruefprotokoll und Hashes](../windows/installer/releases/0.3.2-preview.20261202.json). ZIP komplett entpacken, Setup starten; HTML nicht direkt im Browser oeffnen. Aeltere Versionsangaben unten historisch.

**Neuer bestaetigter Stand: 0.3.1.** Setup direkt am Modell und freie Nullpunktauswahl vom Anwender bestaetigt. Vollstaendiger Installer erneut separat installiert, alle 936 Payload-Dateien geprueft, nativer Start/Englisch/CAM/STEP/Origin-Schutz/Beenden/Deinstallation erfolgreich. [Release](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.1-preview.20261201), [Pruefsummen](../windows/installer/releases/0.3.1-preview.20261201.json). Nachfolgende 0.3.0-Angaben sind historisch.

[English](windows-installer-2026-12-01.en.md)

Der aktuelle Desktop-Stand wird als vollstaendige Windows-10/11-x64-Entwicklungsvorschau paketiert. Das Setup enthaelt die bestaetigte DE/EN-Oberflaeche (HTML SHA256 c42a299bef9c888aa455d1e488c40f2b6f691a735375827431eb351e2a9bc2cd), einen aus den veroeffentlichten Quellen gebauten WebView2-Desktop-Starter, den vorhandenen CAM-Dienst und die komplette eingefrorene STEP/Python/OCP-Laufzeit. Ein signierter Microsoft-WebView2-Offlineinstaller ist enthalten und wird nur bei fehlender Runtime gestartet. Kein separates Rust-/Python-Setup fuer Anwender.

Installation pro Benutzer mit deutscher/englischer Setup-Oberflaeche, Startmenueeintrag, optionalem Desktopsymbol und Deinstaller. Standardpfad bleibt LocalAppData/Programs/Fertigungsstudio CAM, das Profil LocalAppData/Fertigungsstudio CAM/DesktopProfile. Die bisherige Desktop-Inno-Kennung wird fuer normale Upgrades uebernommen. Eigene Projekte/Bibliotheken/Profile werden nicht verteilt und bei Deinstallation nicht gezielt entfernt.

Quellen und Bauanleitung: [windows/installer](../windows/installer/README.md). Eingaben sind durch build-inputs.json und runtime-lock.json (877 Dateien) dokumentiert. Das ist nachvollziehbare Paketierung mit einem aus Quellcode gebauten Host; der gesamte historische CAM-/STEP-Neuaufbau bleibt #24. Das Setup/App ist unsigniert. OCCT-Quellen und Pruefsummen liegen neben der EXE im Release.

Entwicklerpruefung: Desktop direkt aus gestagtem Paket gestartet, aktuelle Oberflaeche und Englisch sowie unveraenderte Projektdaten, CAM-Planberechnung und echte STEP-Konvertierung per HTTP erfolgreich. Fremde Origin abgewiesen, eigene Dienste/Port beim Schliessen beendet. Danach echte Setup-EXE in einen geprueften leeren Testordner installiert (isolierte AppId, keine Verknuepfungen/Registrierung, keine neue systemweite Runtime), denselben Desktop/HTTP-Test aus der Installation ausgefuehrt und Testinstallation deinstalliert. Hinzugefuegte Benutzer-Projektdatei und getrenntes Profil blieben erhalten. Hash der bestehenden Benutzer-HTML blieb identisch. Keine Benutzerinstallation ersetzt.

Dies ist kein Test auf einem frisch aufgesetzten Windows-System. Die fehlende-WebView2-Installationsverzweigung ist enthalten und das Microsoft-Paket signaturgeprueft, wurde aber nicht durch Entfernen der gemeinsamen Laufzeit erzwungen. Vorige Z-/Auswahl-Praxistests bleiben vorlaeufig; keine neue CAM-/Maschinenfreigabe.

Download: [Windows-Vorschau v0.3.0-preview.20261201](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.0-preview.20261201).

Endgueltige EXE erneut geprueft: 936 installierte Dateien stimmen mit SHA256-Manifest ueberein; Installation/Start/CAM/STEP/Deinstallation bestanden. [Pruefsummen und Testnachweis](../windows/installer/releases/0.3.0-preview.20261201.json).
