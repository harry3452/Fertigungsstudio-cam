# Kategorien in Werkzeugbibliotheken

[Deutsch](windows-tool-categories-2026-12-05.md) · [English](windows-tool-categories-2026-12-05.en.md)

05.12.2026 · dev/mach4-post-20261205 · Kategorien-Benutzertest offen.

Die Bibliotheken enthalten links automatisch Unterkategorien mit Stückzahlen. Rechts erscheinen die zugehörigen Werkzeuge einschließlich Grafiken. Ein Klick auf den Bibliotheksnamen zeigt wieder alle Werkzeuge.

- Fräser: Schaft, Schrupp, Kugel, Torus, Plan, Kegel, Fasen und Gewindewerkzeuge.
- Bohrer: HSS, HSSE-Co, VHM sowie weitere Bohrer ohne bekannte Werkstofffamilie.
- Drehen: Außen-/Innendrehmeißel, Stechen, Gewindedrehen und Bohrstangen.
- Unbekannte Werkzeugarten bleiben unter Sonstige Werkzeuge erreichbar.

Kategorien sind aus Werkzeugart und Katalogfamilie abgeleitete Ansichten. Bibliotheken, Werkzeugnummern, Schnittwerte und Halterzuordnungen werden nicht umgeschrieben. Eine Typänderung im Editor aktualisiert die Zuordnung. Bearbeiten/Löschen beziehen sich auf das markierte Werkzeug; Neues Werkzeug übernimmt die gewählte Kategorie. Der Filter bleibt beim Rückweg aus dem Editor erhalten. Kategorien enthalten nur vorhandene Werkzeuge; leere Gruppen werden nicht angezeigt.

Der Benutzer meldet die Standardlisten als vorhanden. Das bestätigt nicht pauschal den Schnittwertrechner oder reale Bearbeitung. Die neue Unterteilung ist automatisiert geprüft: 23 JavaScript-Suiten; Browser prüft Filter, Stückzahlen, Innendrehmeißel bearbeiten, Rückkehr zum Filter, neuen passenden Typ, 39 HSS-Durchmesser, Alle-Ansicht und DE/EN. Der bestehende Katalog-Browsertest inklusive eigener Daten, Vorschubrechner und Speichern über 300 Werkzeuge bleibt erfolgreich. 68 Inline-Skripte und aktuelle Modul-/Locale-Einbettungen geprüft.

Kumulatives Testupdate CNC-PathForge-Werkzeugkategorien-Testupdate.zip in Update-Downloads. [Quellen](../windows/updates/tool-categories-2026-12-05/Update-Werkzeugkategorien.ps1). Originalbackup, dreizehn bekannte Ausgangsstände und Abweisung unbekannter Dateien isoliert geprüft. Keine automatische Installation; main/vollständiger Installer 0.3.4 unverändert. [Standardkatalog und Startwerte](windows-standard-tools-2026-12-05.md).
