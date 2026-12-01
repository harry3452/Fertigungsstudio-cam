# CNC PathForge Studio 0.3.1 Windows preview

## English

User-confirmed direct setup: all miniature setup previews removed, stock drafts, Z edge selection and freely picked work origin use the main model viewport while the left settings remain open.

A complete Windows 10/11 x64 installer for the current CNC PathForge Studio desktop preview is now available. Download the Setup EXE below, run it and launch CNC PathForge Studio from the Start menu. An optional desktop shortcut is available. The included offline WebView2 installer runs only if the Runtime is missing. No separate Rust/Python development environment is required.

Includes the latest German/English settings UI, source-built desktop host, CAM service and STEP/OCP component. Language: Settings > Language; existing projects, custom tool/material names and numeric values are retained. Local user data and customer models are not bundled.

Verified in an isolated installation on the development Windows machine: install, native desktop launch, current UI/language, facing calculation, real STEP conversion, shutdown and uninstall. User-added files and the test browser profile remained intact; the existing installation was unchanged. This is not a clean-VM certification and does not close existing geometry/picking or machine-verification tasks. The missing-WebView2 path is packaged but not exercised by removing the machine's shared Runtime.

The application/Setup is unsigned. This is a development prerelease, not approved machine-control software. Some legacy diagnostics remain German. A complete source rebuild of the pinned legacy CAM/STEP executables remains tracked separately (#24); source-built host and packaging inputs are documented. SHA256SUMS and the corresponding OCCT source archive are attached.

## Deutsch

Vom Anwender bestaetigtes direktes Setup: keine kleinen Setup-Vorschauen; Rohteilentwurf, Z-Kante und frei gewaehlter Nullpunkt direkt am grossen Modell bei offener linker Einstellleiste.

Vollstaendiges Windows-Setup fuer den aktuellen Desktop-Stand, inklusive Deutsch/Englisch, CAM-Dienst und STEP-Komponente. Setup-EXE herunterladen und starten; danach Programm im Startmenue oeffnen. Ein Desktopsymbol ist optional. Fehlende WebView2-Laufzeit wird aus dem vollstaendigen Microsoft-Installer mitgeliefert. Rust/Python muessen nicht separat eingerichtet werden.

Getrennte Installation, Start, Sprache, Planberechnung, echter STEP-Import, Beenden und Deinstallation auf dem Entwicklungsrechner geprueft. Test-Benutzerdateien/Profil blieben erhalten, bestehende Installation unveraendert. Kein Test auf einer sauberen Windows-VM; fehlende WebView2-Installation nicht durch Entfernen der gemeinsamen Laufzeit erzwungen.

Unsignierte Entwicklungsvorschau, keine Maschinenfreigabe. Vorige Z-/Auswahl-Praxistests bleiben offen. Historische CAM-/STEP-Binaerdateien sind gepinnte Eingaben; vollstaendiger Quell-Neuaufbau bleibt #24. Pruefsummen und OCCT-Quellen liegen bei.
