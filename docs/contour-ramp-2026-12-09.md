# Konturrampe und Stegsimulation – privates Testupdate

[English](contour-ramp-2026-12-09.en.md)

Programm schließen, ZIP vollständig entpacken und Update-starten.cmd ausführen. Bekannte Vorgängerversionen werden geprüft und gesichert. Die Benutzerinstallation wird hier nicht automatisch verändert.

Kontur → Eintauchen → Konturrampe wählen und maximalen Winkel einstellen. Tiefenzustellung unter Bahnen begrenzt zusätzlich die Absenkung je vollständigem Umlauf. Die Rampe folgt der von Rust berechneten, werkzeugkorrigierten Kontur. Kein Zwischenrückzug zur Sicherheitshöhe; ein letzter vollständiger Umlauf bleibt auf Endtiefe. Haltestege behalten lokale Hubbewegungen. Senkrechtes Eintauchen bleibt auswählbar.

Bei aktiven Stegen startet Sim nun direkt im Materialabtrag von oben, nicht am unveränderten Originalmodell. Abspielen bis zum Ende zeigt offene Schnitte und tatsächliche gelbe Restmaterialstege. Reales Bodenaufmaß wird nicht ausgeblendet. Drehen und Zoomen bleiben verfügbar.

Projekte mit Konturrampe verwenden Format v13; ältere Programmversionen können sie nicht öffnen. Bestehende Projekte bleiben lesbar. Das Testprojekt enthält Modell und gespeicherte Bahnen. Verknüpftes Schlichten behält seine bisherige Volltiefenlogik; die Konturrampe ist zunächst für die Kontur-Schruppbearbeitung.

Nur persönliche Entwicklerversion mit NC-Export, nicht zur öffentlichen Weitergabe. Kein Kollisions- oder Maschinennachweis. Startbereich und Eintauchfähigkeit des Werkzeugs sind zu prüfen. Benutzerabnahme offen; native Linux-Abnahme dieses Updates offen.

Nachweise: 49 numerische Suiten; Winkel und Zustellung, Endumlauf, Stege, Manipulationserkennung und v13-Rundlauf. Echter Browserlauf mit Modell, unterem Kantenklick, automatisch geöffnetem Materialabtrag, Konturrampe, unabhängiger Mach4-Prüfung, separatem Schlichten/Federschnitt, DE/EN-Hilfe und beiden wieder geöffneten Bahnen. Benutzer bestätigt Bodenaufmaß und eigene Stegpositionierung; fehlende Sichtbarkeit in der bisherigen Sim bleibt bis zum neuen Test offen.

Benutzerbestätigung 09.12.2026: „das sieht gut so will ich das“. Heutiger Stand bestätigt. Ausdrücklicher Auftrag: noch nicht hochladen; weitere Änderungen für das nächste gemeinsame Update sammeln. Keine neue GitHub-Veröffentlichung.
