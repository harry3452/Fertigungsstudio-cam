# Lokaler Strategiestand für die gemeinsame Durchsicht

**Aktualisierung 06.12.2026:** Auf Benutzerauftrag zur Synchronisierung auf dem Entwicklungszweig vorgesehen. Die frühere Angabe „nur lokal“ beschreibt den ursprünglichen Stand. Aktuelle Test-/Veröffentlichungszuordnung: [Status](STATUS.md).

[Deutsch](windows-local-strategies-2026-12-05.md) · [English](windows-local-strategies-2026-12-05.en.md)

**05.12.2026 · ausschließlich lokal · nicht auf GitHub veröffentlicht.** Git-Basis:c0ad85a. Keine Commits, Issues, Pull Requests oder Releases für diesen Ausbau. Installierte Anwendung unverändert.

## Berechnete Vorschauen

| Bereich | Neue Verfahren |
| --- | --- |
| Bohren (7) | Zentrieren, Tieflochbohren, Spanbrechen, Reiben, Senken, Ausspindeln, Gewindebohren |
| Weitere Fräsverfahren (5) | Helix-Bohrfräsen, Gewindefräsen, Nutfräsen, Fasenfräsen, Gravieren |
| 3D (7) | Parallel, Kreuz, Radial, Spiral, Ebenenschruppen, Wasserlinien, Restmaterial |
| Drehen (7) | Planen, Längsschruppen, Profilschlichten, Innendrehen, Einstechen, Abstechen, Gewindedrehen |

Die vorhandenen Plan-/Kontur-/Taschen-/Bohr-/Schrupp-/Schlichtverfahren bleiben bestehen. Die26 neuen Verfahren haben eigene Berechnungsroutinen und Projektparameter. [Maschinenlesbarer Umfang](../windows/strategy-lab/capabilities.json).

## Bedienung

Wie bisher:Kachelleiste → Strategie → linke Leiste mit Werkzeug,Geometrie,Höhen,Bahnen,Eintauchen. Schnitt- und Eintauchvorschub stehen beim Werkzeug; Z-Bezüge und Tiefenzustellung unter Höhen. Konturen,Bohrungen und horizontale Z-Flächen werden direkt am großen Modell gewählt; die Leiste bleibt offen. Modellreferenzen werden vor der Berechnung auf Aktualität geprüft.

Fehlende Reibahlen,Senker,Zentrier-/Ausdreh-/Gravierwerkzeuge können mit **Weitere Werkzeugvorlagen ergänzen** ergänzt werden (11 allgemeine editierbare Startvorlagen). Eigene Werkzeuge bleiben erhalten; die Ergänzung ist wiederholbar ohne Dubletten und sichert vorher die Bibliotheksdaten intern. Auch diese Startwerte benötigen Werkzeug-/Materialprüfung.

3D berücksichtigt Schaft-,Kugel-,Torus- und passende Plan-/Kegelfräser. Beim Kegelfräser ist D der größte Schneidendurchmesser; Spitzendurchmesser und Halbwinkel sind separat in der Strategie editierbar. Der Bearbeitungsbereich ist das Hüllrechteck einer gewählten Kontur oder das gesamte Modell.

**Restmaterial** benötigt eine davor stehende,aktuell berechnete Fräsquelle und einen kleineren Fräser. Der verbleibende Bestand wird aus der echten Quellbahn als konservative obere Rastergrenze abgeschätzt. Änderungen an Quelle,Modell,Rohteil oder Werkzeug machen die abhängige Bahn ungültig. Wasserlinien folgen den Grenzen konservativ freier Rasterzellen auf konstanten Z-Höhen.

**Drehen** besitzt eine getrennte XZ-Vorschau:X als Durchmesser,Z vom vorderen Ende0 ins negative Längenende. Außen-/Innenprofile sind editierbar; ein äußeres Hüllprofil kann aus dem Modell entlang X/Y/Z übernommen werden. Rohteil-Durchmesser/Länge gehören zum Drehvorgang. Wiedergabe,Schieberegler,Tempo,Zoom,Rechtsziehen und Einpassen sind vorhanden. Diese Ansicht ist kein Materialabtrag einer Drehmaschine.

Parameter,neue Bearbeitungsarten,3D-Bahnen und berechnete XZ-Vorschauen werden im Projekt gespeichert. Neue Strategieprojekte benötigen diese lokale Programmfassung; ältere Fassungen verstehen die zusätzlichen Bearbeitungsarten nicht.

## Grenzen für die Durchsicht

- Alle26 neuen Verfahren sind **experimentelle Bahnvorschauen**. Ihre NC-Ausgabe ist ausdrücklich gesperrt; vorhandene Mach4-Ausgaben für bisherige Verfahren bleiben getrennt erhalten.
- Gewindebohren/-drehen markieren Synchronisierung und Drehrichtungswechsel,implementieren aber keine Maschinenzyklen. Gewindefräsen zeigt die nominelle Helix; die reale Gewindeflanke und Vollprofil-Werkzeugauslegung sind noch nicht verifiziert.
- Nut-/Fasen-/Gravierbahnen sind Mittelpunktsbahnen mit Rampe und Endumlauf. Keine allgemeine Fräserradius-/Schneidplattenradiuskompensation.
- 3D nutzt ein oberes Rastermodell aus Dreiecken,keine vollständige B-Rep-/Hinterschnittbearbeitung. Rasterauflösung,Bahnabstand und Aufmaß beeinflussen das Ergebnis; bei komplexen Modellen gelten feste Rechenbudgets.
- Neue Werkzeugformen und Drehbahnen sind noch nicht an die bestehende Materialabtragssimulation gekoppelt. Dafür bleibt die Bahnvorschau aktiv. Kein 3+2/5-Achs-Post,keine Halter-/Spannmittelkollisionsprüfung und keine Maschinenfreigabe.

## Automatisierte Nachweise

27 JavaScript-Suiten bestanden. Neue Bahnen wurden unabhängig gegen geneigte Flächen/Aufbauten und Werkzeughüllen nachgerechnet,ebenso Dreh-Zustellungen und Eilgangregeln. Der Browser prüft alle26 Dialoge,eigene Baum-/Parameterdaten,echte Worker für Bohren/Drehen/3D/Restmaterial,Quellveraltung,Abbruch,DE/EN,Zoom/Einpassen sowie Projekt-Rundlauf. Ein echter Modellflächenklick bei offener Leiste ist geprüft. Bisheriger Mach4-Setup-Workflow und Werkzeugkatalog einschließlich Speichern über300 Werkzeuge bleiben erfolgreich.72 Inline-Skripte und Module/DE-EN-Einbettungen geprüft.

Fachlicher Kontext:[Sandvik Profilfräsen](https://www.sandvik.coromant.com/en-us/knowledge/milling/pages/profile-milling.aspx) und [Gewindedrehen](https://www.sandvik.coromant.com/en-us/knowledge/threading/thread-turning/thread-turning-application-tips). Diese Vorschau ersetzt keine werkzeug- und maschinenspezifische Auslegung.

Lokales Testpaket:CNC-PathForge-Lokale-Strategien-Vorschau.zip in Update-Downloads. Nicht automatisch installiert. Gemeinsame Anwenderprüfung folgt.

## Strategiebilder

Alle37 Einträge der Fräs-,3D-,Dreh- und Lasermenüs zeigen eigene kleine Bearbeitungsbilder. Werkstück,Werkzeug und Bahnverlauf unterscheiden die Verfahren. Dieselben Bilder stehen im Bearbeitungsbaum und im Kopf der Einstellleiste; Bezeichnungen und Menüklicks bleiben erhalten. Reine Darstellungsänderung,keine neue Bahn-/NC-Funktion. Auch die weiterhin vorbereiteten Lasereinträge erhalten ein Bild. Symbolabdeckung,Menüaktionen,Innen-/Außenkontur,Editorzuordnung und englische Beschriftung wurden geprüft.
