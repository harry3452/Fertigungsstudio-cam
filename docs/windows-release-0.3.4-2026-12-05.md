# Windows-Vorschau 0.3.4

[Deutsch](windows-release-0.3.4-2026-12-05.md) · [English](windows-release-0.3.4-2026-12-05.en.md)

Auf ausdrücklichen Benutzerwunsch ist der gesamte aktuelle Entwicklungsstand in main und im vollständigen Windows-Download enthalten. [Umfang und offene Benutzertests](../windows/installer/release-notes.md) · [Prüfsummen und Nachweise](../windows/installer/releases/0.3.4-preview.20261205.json).

Das vollständige ZIP enthält Setup, zweisprachige Anleitung und Start-Setup.cmd; CAM/STEP und portable DXF-Abhängigkeiten sind enthalten. Entpacktes Setup entspricht exakt dem Build. Isolierte Installation prüfte alle 14914 Paketdateien. Der native Starter lud Englisch sowie Projekt-v6-/Bahncache-/Setup-/DXF-Module, berechnete CAM-Planbahnen, konvertierte echtes STEP und DXF zu STEP, wies fremde Origins ab und beendete eigene Dienste. Deinstallation erhielt ein hinzugefügtes Testprojekt und das getrennte Profil. Original-Programmdateien blieben bei geöffneter Benutzeranwendung hashgleich. Die Setup-Sperre im Testmodus ist von der echten Anwendung getrennt.

16 JavaScript-Suiten, 53 Rust-Tests, Formatierung/Clippy, 9 Prototyp-Suiten, HTTP-Integration und 11 DXF-Tests bestanden. DXF-Abhängigkeiten passen zur festgelegten Paketliste. HTML unverändert zum Projekt-Schließen-Update: 980f82802eda5f75903377ecd67180c00b2090ad6fba252f9196b4fb0618a586. Quellrevision: 0180e78f504d1c5e144014a4ffab1a85b7013ef9. Kein behaupteter neuer vollständiger Quell-Neuaufbau historischer Laufzeitdateien, Clean-VM-Test, erzwungene Prerequisite-Installation, Maschinen- oder Kollisionsfreigabe. Bisher offene Benutzertests bleiben offen.
