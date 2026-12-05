# Aufmaße und richtige Schlichtquelle · 05.12.2026

[English](windows-aufmass-schlichtquellen-2026-12-05.en.md)

**Vorbereitet zum Benutzertest.** Die bisherige Schlichtauswahl unterstützte nur Flächen-/Wirbelschruppen und fiel bei anderen markierten Strategien auf eine andere Quelle zurück. Jetzt wird die markierte unterstützte Bearbeitung übernommen; fehlende/veraltete Quellen werden gemeldet statt ersetzt. Quelltyp und Quellname sind sichtbar.

| Quelle | Aufmaß beim Schruppen | Separates Schlichten |
|---|---|---|
| Planfräsen | Bodenaufmaß unter Höhen | Fläche, eigenes Werkzeug und eigene Zustellungen |
| Außen-/Innenkontur | Boden unter Höhen, seitlich unter Bahnen | jeweilige Grenze bis Zielhöhe plus Restaufmaß |
| Taschen | Boden unter Höhen, seitlich unter Bahnen | Boden und/oder Wände, einschließlich ausgewählter Inseln |
| Flächen-/Wirbelschruppen | vorhandene seitliche/Bodenaufmaße | bisherige separate Boden-/Wandgänge bleiben |

Bodenaufmaß hebt die tatsächliche Bahn-Endhöhe an. Seitliches Aufmaß vergrößert den Werkzeugmittelpunkt-Abstand zur Kontur, schützt Taschenwände und Inseln; der angezeigte und simulierte Werkzeugdurchmesser bleibt echt. Nominale Konturen und Zielhöhen bleiben gespeichert.

Bedienung: Quelle berechnen, im Baum markieren, **Fräsen → Schlichten aus Schruppen**. Schlichtwerkzeug, Vorschübe, Zustellungen und Restaufmaße bleiben unabhängig. Bei Quelländerungen zuerst die Quelle neu berechnen, danach **Quelle neu übernehmen**. Bestehende alte Schlichtgänge ggf. bewusst neu zuordnen/übernehmen; eine früher falsche Zuordnung kann nicht aus der Datei erraten werden. Quelländerung/-löschung oder falsche Reihenfolge sperren veraltete Bahnen.

Prüfungen: standard-finishing-live.cjs verwendet den echten lokalen CAM-Kern für Innen-/Außenkontur und Planen, prüft zusätzlich Taschen mit/ohne Inseln, Ziel-/Restaufmaße, reale Werkzeugdaten, Konturabstand und Abbruch. standard-finishing.browser.cjs prüft gespeicherte Aufmaßfelder, tatsächliche XY-/Z-Aufmaße, Markierung/Quelltyp, eigenen Fräser, unveränderte Schruppquelle, Abbruch, veraltete Quellen und Englisch. Bisherige finishing.browser.cjs mit beiden Flächen-/Wirbelschruppquellen bestanden; Kernprüfungen für Schlichten, paralleles Schruppen und Insel-Taschen ebenfalls bestanden. Keine automatische Änderung der Benutzerinstallation.

Grenzen: bisherige 2,5D-Geometrie- und Konvexitätsgrenzen gelten weiter. Einfahrten in Taschen/Innenkonturen setzen freigeräumten Bereich oder Vorbohrung voraus. Kein exaktes Restmaterial-, 3D-/Halterkollisions- oder NC-/Maschinensicherheitsnachweis. Bestehende konzentrische Taschenräumung hält zusätzlich 0,012 mm Sicherheitsabstand; neue Taschen-Schlichtwandgänge 0,001 mm geometrische Prüftoleranz. Andere Prozessarten und noch nicht implementierte 3D-Strategien sind nicht ergänzt.

Updatequellen: windows/updates/aufmass-schlichtquellen-2026-12-05. Lokale ZIP: Update-Downloads/CNC-PathForge-Aufmass-Schlichtquellen-Update.zip. Setzt den bestätigten Projektwechselstand voraus; nur HTML wird geprüft, gesichert und ersetzt. Starter und Bibliotheken bleiben erhalten. Benutzertest dieses Folgeupdates offen.

Die entpackte endgültige ZIP wurde isoliert auf den bestätigten Projektwechselstand angewandt: Payload-Hash und Originalbackup stimmen. Höhenreiterzuordnung für alle drei neuen Standardquellen im Browser bestätigt; Sprachschlüssel und eingebettete Kataloge stimmen überein.
