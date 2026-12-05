# Mach4-Endfahrt zu Werkstück-XY0

[Deutsch](windows-mach4-final-xy0-2026-12-05.md) · [English](windows-mach4-final-xy0-2026-12-05.en.md)

Benutzer bestätigt direkte Schlichtverbindungen und wünscht am Ende die XY0-Rückfahrt. Einzel-NC stoppt Kühlung/Spindel,zieht Z ausdrücklich auf Quell-Sicherheitshöhe,fährt G0 X0 Y0 im gewählten Werkstücknullpunkt und beendet mit M30. Setup verwendet die höchste Sicherheitshöhe und fährt erst nach der letzten Bearbeitung einmal zu XY0. Zwischenverbindungen beim Schlichten und im Setup bleiben unverändert. Ausgabegrenzen berücksichtigen XY0.

Nach dem Update NC-Vorschau neu erzeugen. Die Endfahrt gehört zum NC-Abschluss; die reine Bahnsimulation enthält diese Post-Endfahrt nicht. Keine angenommene Maschinenreferenz,G53/G28 oder M6 ergänzt.

21 JS-Suiten und Setup-Browserprüfung mit echtem CAM bestanden. Unabhängiges Rücklesen prüft gedrehte/versetzte Werkstücksysteme sowie endgültige Z-/XY-Reihenfolge; Setup prüft genau eine abschließende XY0-Fahrt. Vollständiger NC-Download,Projekt-Wiederöffnen und Veraltungsschutz bestanden. Elf Update-Baselines mit Originalbackup isoliert geprüft. Anwender-/Steuerungstest offen; keine Kollisions-/Maschinenfreigabe.

[Update-Quellen](../windows/updates/mach4-final-xy0-2026-12-05/). Entwicklungszweig dev/mach4-post-20261205,nicht im vollständigen Installer0.3.4.
