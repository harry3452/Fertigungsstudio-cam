# CNC PathForge Studio 0.3.5 – Windows preview

## Deutsch

**CNC-PathForge-Studio-0.3.5-Windows-x64-Full.zip** vollständig entpacken, PathForge schließen und **Start-Setup.cmd** ausführen. Anschließend die installierte Anwendung aus dem Startmenü öffnen. CAM, STEP und DXF sind enthalten; keine Vorversion, separate Python-Installation oder Einzelupdates erforderlich. Die HTML aus dem GitHub-Quellcode-ZIP nicht direkt im Browser öffnen.

Enthalten sind alle bisherigen Funktionen und der Stand vom 06.12.2026: 294 kategorisierte Werkzeugvorlagen mit technischen Zeichnungen und Schnittwertrechner, 26 zusätzliche berechnete Bohr-/Fräs-/3D-/Drehvorschauen, 37 Strategiebilder, eigene Bohrkachel und einstellbares Wirbelfräsen mit konkreter Segmentbudgetmeldung. Reihenfolge der Kacheln: Datei, Einstellungen, Setup, Bohren, Fräsen, 3D Fräsen, Drehen, Laser, Sim, Zeichnung importieren, Postprozessor. Die Werkzeugliste ist unter Datei erreichbar. Oberfläche und Dokumentation sind Deutsch/Englisch.

**Vom Benutzer bestätigt:** korrigierte Kacheldarstellung, Symbol und Beschriftungen am 06.12.; frühere Bestätigungen zu Simulation, normalem Flächenschruppen und getrenntem Schlichten bleiben erhalten. **Noch offen:** fachliche Benutzertests der neuen 26 Strategien und der Wirbel-Erweiterungen. Automatisierte Tests sind keine Maschinenfreigabe.

Alle 26 neuen Strategien sind experimentelle Bahnvorschauen und von NC-Ausgabe ausgeschlossen. Der vorhandene Mach4-Testpost unterstützt die bisher freigegebenen 3-Achs-Verfahren/Setups mit einem Werkzeug; keine allgemeine Maschinenfreigabe. Wirbelfräsen benötigt offene rechteckige Rohteile mit vier freien Seiten. 3D nutzt ein oberes Rastermodell, Drehen eine eigene XZ-Vorschau. Halter-/Spannmittelkollisionsprüfung, 3+2/5 Achsen und fertige Laserbearbeitung fehlen. SpacePilot und modellabhängige STEP-Auswahl brauchen weitere Arbeit.

Eigene Projekte sichern. Neue Strategieprojekte benötigen diese oder eine neuere App. Keine privaten Bibliotheken, Projekte oder Profile enthalten. Der Desktopstarter wird aus Quellcode gebaut; historische CAM/STEP-Laufzeiten sind gepinnt und werden geprüft, ihr vollständiger Quell-Neuaufbau bleibt offen. OCCT-Quellen/Lizenzen liegen dem Release bei. Unsignierte Vorschau; Microsoft-Komponenten behalten ihre Signaturen. Keine Clean-VM- oder erzwungene WebView2-Neuinstallation behauptet.

## English

Extract **CNC-PathForge-Studio-0.3.5-Windows-x64-Full.zip**, close PathForge and run **Start-Setup.cmd**. Launch the installed application from the Start menu. CAM, STEP and DXF are included; no earlier version, separate Python installation or individual updates required. Do not open the HTML from the GitHub source-code ZIP directly in a browser.

Includes previous functionality and the 6 December 2026 snapshot: 294 categorized tool templates with technical drawings and cutting-data calculator, 26 additional calculated drilling/milling/3D/turning previews, 37 strategy pictures, dedicated drilling tile and configurable trochoidal milling with exact move-budget diagnostics. Tile order: File, Settings, Setup, Drilling, Milling, 3D milling, Turning, Laser, Sim, Import drawing, Postprocessor. Tool library is under File. German/English interface and documentation.

**User-confirmed:** corrected tile appearance, icon and labels on 6 December; earlier confirmations for simulation, conventional surface roughing and separate finishing remain valid. **Pending:** practical validation of the 26 new strategies and trochoidal additions. Automated checks are not machine approval.

All 26 new strategies are experimental toolpath previews and excluded from NC output. The existing Mach4 test post handles previously supported 3-axis methods/same-tool setups; no general machine approval. Trochoidal clearing needs open rectangular stock with four free sides. 3D uses an upper raster envelope; turning has a separate XZ preview. No general holder/fixture collision checking, 3+2/5-axis output or completed laser machining. SpacePilot and model-specific STEP selection need further work.

Back up personal projects. New-strategy projects require this or a newer app. No private libraries, projects or profiles included. The desktop host is source-built; pinned legacy CAM/STEP runtimes are validated, but their complete source rebuild remains open. OCCT sources/licenses accompany the release. Unsigned preview; Microsoft components retain their signatures. No clean-VM or forced missing-WebView2 installation claim.
