# Windows-Werkzeugbibliotheken ? 29.11.2026

[Deutsch](windows-werkzeugbibliotheken-2026-11-29.md) · [English](windows-werkzeugbibliotheken-2026-11-29.en.md)

Die Werkzeugliste verwendet jetzt eine Explorer-Aufteilung: links Bibliotheken, rechts die Werkzeuge der gew?hlten Bibliothek. Beide Bereiche bieten Neu, Bearbeiten und L?schen. Die Gestaltung folgt dem bestehenden Hell-/Dunkel-Design.

Der bestehende Werkzeugeditor mit Geometrie, Haltern und Material-Schnittwerten bleibt erhalten und enth?lt zus?tzlich eine Bibliotheksauswahl. Vorhandene Werkzeuge werden zun?chst ?Meine Werkzeuge? zugeordnet. Bibliotheksnamen und Werkzeugzuordnungen werden lokal gespeichert; der Bibliotheksexport enth?lt auch die Namen.

Leere Bibliotheken k?nnen gel?scht werden. Bibliotheken mit Werkzeugen und Werkzeuge mit Verweisen in Bearbeitungen sind gegen L?schen gesch?tzt. Mindestens eine Bibliothek und ein Werkzeug bleiben erhalten.

## Quellcode und Update

- Aktueller Windows-Quellcode: [CNC-PathForge-Studio.html](../windows/CNC-PathForge-Studio.html).
- [Update-ZIP](../windows/updates/werkzeugbibliotheken-2026-11-29/CNC-PathForge-Werkzeugbibliotheken-Update.zip) mit CMD-Starter, PowerShell-Updater und Anleitung.
- Ausgangsstand: Commit 582ea23, SHA-256 959fdf2e87f37d5f91da685ded4e584b904aa5206769f13ab8a9defe931bd940.
- Neuer HTML-SHA-256: ee56d8a9681fdb97b8c01c9998b247bfe78a8a954c2e555dc7036b0b8cfbec53.

Das Programm vor dem Update schlie?en, das ZIP entpacken und Update-starten.cmd ausf?hren. Der Updater pr?ft beide Pr?fsummen und erstellt vor dem Austausch eine Sicherung neben der bisherigen HTML-Datei. Abweichende Ausgangsst?nde werden nicht ?berschrieben. Ein erneuter Aufruf erkennt ein bereits installiertes Update.

## Pr?fung und R?ckmeldung

Alle 31 ausf?hrbaren Inline-JavaScript-Bl?cke wurden auf Syntax gepr?ft. Ein isolierter Edge-Test pr?fte Programmstart, ?ffnen ?ber Werkzeugliste, Erhalt vorhandener Werkzeuge, Anlegen einer Bibliothek, Anlegen/Bearbeiten eines Werkzeugs, Schutz einer nicht leeren Bibliothek, Persistenz nach Neustart sowie L?schen von Werkzeug und leerer Bibliothek. Dabei traten keine unbehandelten JavaScript-Fehler auf. Der Nutzer best?tigte anschlie?end, dass ihm die neue Ansicht gef?llt.

Der Updater wurde an einer Kopie der Ausgangsdatei einschlie?lich Sicherung und erneutem Aufruf gepr?ft. Ein neuer vollst?ndiger Windows-Installer wurde nicht erstellt. Der Browser-/Rust-Prototyp unter prototype/ bleibt unver?ndert.
