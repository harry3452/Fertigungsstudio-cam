# Historische Startseite – vor der Bereinigung am 02.12.2026

Archiv eines alten, teils widerspruechlichen Zwischenstands. Nicht als aktuelle Anleitung verwenden. [Aktueller Einstieg](../../README.md).

# Fertigungsstudio CAM

**02.12.2026:** Aussenkontur-Update positiv vom Benutzer bewertet: vollstaendige Bahnanzeige, seitliche Fehlerkarten und Werkzeug-Zuordnung der Vorschuebe. [Nachweise](../windows-aussenkontur-anzeige-2026-12-02.md). Komplett-ZIP zur Weitergabe zum Tagesabschluss bereitgestellt.

Aussenkontur: vollstaendige Bahnanzeige ohne 5000er-Abbruch, seitliche Fehlerkarten und Vorschubfelder unter Werkzeug vorbereitet; Benutzertest offen. [Details](../windows-aussenkontur-anzeige-2026-12-02.md).

Planfraesen mit automatischem, manuell ueberschreibbarem Tiefenvorschlag, Eintauchvorschub beim Werkzeug und seitlichen Hilfen vorbereitet; Benutzertest offen. [Details](../windows-planfraesen-2026-12-02.md).

**02.12.2026:** Kompakte seitliche Feldhinweise vom Benutzer bestaetigt; Setup-Reiter und Materialverwaltung links mit enthalten. [Details](../windows-seitliche-hinweise-2026-12-02.md). Vollstaendiges Tagesabschluss-Paket zur Weitergabe: ZIP entpacken und enthaltenes Setup starten.

Setup jetzt ohne kleine Vorschauen direkt am grossen Modell; vom Benutzer bestätigt. [Details](../windows-teilsetup-direkt-2026-12-01.md).

**Windows installieren:** [Vollstaendige Windows-ZIP 0.3.2](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.2-preview.20261202) fuer Windows 10/11 x64, mit aktueller DE/EN-Oberflaeche, CAM und STEP. [Installations- und Testnachweis](../windows-installer-2026-12-01.md). Entwicklungsvorschau; bestehende Programmgrenzen bleiben.

Sprachwahl Deutsch/English/Wie Windows in Einstellungen am 01.12.2026 vom Anwender bestaetigt. [Details](../windows-sprache-2026-12-01.md).

**Teststatus nachgetragen:** Nur vorlaeufig positiv; Anwender meldet weitere Probleme. Gruendlicher Praxistest und konkrete Fehlerbeschreibung stehen aus. Keine abschliessende Freigabe.

**Aktuell bestaetigt (30.11.2026):** Z-Kante im Teilsetup, grosse Modellauswahl und korrigierte STEP-Kantenauswahl funktionieren laut Anwender. Rechtsziehen und Darstellung bleiben nach Auswahl erhalten. [Details und Tests](../windows-step-auswahl-2026-11-30.md). Fruehere Meldungen zu diesen Update-Zwischenstaenden weiter unten sind historisch.

[Dokumentation: Deutsch/Englisch](../README.en.md) · [Aufgaben auf Englisch](../../TASKS.en.md)

**Simulation bestätigt:** Gleichmäßige Bewegung nach Weg und Vorschub sowie Tempoauswahl funktionieren beim Anwender. [Testnachweis](../windows-simulation-tempo-2026-11-29.md). Die Folgeskala ist ebenfalls bestätigt (465c6b3): bisherige 10 × = neue 1 ×, mit Zwischenstufen bis 10 ×. Ebenenauswahl und SpacePilot bleiben offen.

**Mitentwickler gesucht:** [Aktuelle Aufgaben und bekannte Fehler](../../TASKS.md) – SpacePilot, STEP-Ebenenauswahl und Windows-Build. Meldet euch gern im jeweiligen Issue; auch Testmodelle und Geräteprüfungen helfen.

**Offene Ebenenauswahl:** Die neue direkte Ziel-Flächenauswahl funktioniert beim Anwender noch nicht zuverlässig. Die Kantenauswahl bleibt als Alternative. [Fehlerstatus](../windows-kontur-zielflaechen-2026-11-29.md).

**Aktueller Menüstest (29.11.2026):** Kompakte Außenkontur-Reiter und abschaltbare Feldhilfen mit Skizzen vom Anwender bestätigt. [Details](../windows-kontur-feldhilfen-2026-11-29.md). Direkte STEP-Flächenauswahl für Zielhöhen ist noch eine offene Folgearbeit; bisher wird dort eine Konturkante gewählt. SpacePilot bleibt experimentell und zurückgestellt.

**Experimenteller SpacePilot-Zwischenstand (29.11.2026):** Verbindung zum 3Dconnexion-Treiber möglich, aber laut Benutzertest keine Kamerabewegung. Die Unterstützung ist noch nicht funktionsfähig bestätigt und auf Benutzerwunsch zurückgestellt. Standardmäßig deaktiviert. [Bekannter Fehler und Testgrenzen](../windows-spacepilot-2026-11-29.md). Der vorherige bestätigte Programmstand ist `e8efcbe`.

**Aktueller Windows-Stand (29.11.2026): Bahnvorschau und Bearbeitungsbaum.** Strategie auswählen zeigt berechnete Bahnen, ein eigener Stift öffnet die Bearbeitung. Verschiebepfeile entfallen zugunsten von Drag-and-drop. Die Vorschau nutzt die vollständige Modelldarstellung; der Sichtbarkeitspunkt funktioniert wieder. Grundfunktionen und Sichtbarkeitskorrektur vom Anwender bestätigt. [Vorschau/Baum](../windows-bahnvorschau-baum-2026-11-29.md), [Sichtbarkeitskorrektur und aktuelle Prüfsumme](../windows-bahnsichtbarkeit-2026-11-29.md). Dieser Stand ersetzt ältere Windows-Prüfsummen weiter unten.

**Neuester Windows-Stand (29.11.2026): Werkzeugdaten in Strategien.** Planen, Kontur, Tasche und Bohren übernehmen materialbezogene Werkzeugwerte; manuelle Änderungen bleiben möglich und gespeichert. Vom Anwender nach erstem Test vorläufig als funktionierend bestätigt; weitere Praxistests stehen aus. [Update und Teststatus](../windows-werkzeugdaten-strategien-2026-11-29.md). Die dortige Prüfsumme ersetzt ältere Windows-Prüfsummen weiter unten.

**Aktueller bestätigter Windows-Stand (29.11.2026): Programmeinstellungen.** Die neue Kachel bietet Design, Akzentfarbe, Oberflächengröße, kompakte Kacheln und Baumbreite mit dauerhafter Speicherung. Vom Anwender in der installierten Version erfolgreich getestet. [Update-ZIP, aktuelle Prüfsumme und Testumfang](../windows-einstellungen-2026-11-29.md). Dieser Stand ersetzt die älteren Windows-Prüfsummen weiter unten.

**Benutzertest bestätigt (29.11.2026):** Die Halterverwaltung mit STEP-Import funktioniert laut Rückmeldung des Anwenders in der installierten Windows-Version. [Teststatus und Update](../windows-halterverwaltung-2026-11-29.md).

**Neu: Halterverwaltung mit STEP-Import (29.11.2026).** Unter Werkzeugliste ? Halter sind Neu, Bearbeiten, L?schen, STEP-Import und eine drehbare Vorschau verf?gbar. [Update-ZIP, Datenablage und Testumfang](../windows-halterverwaltung-2026-11-29.md). Dieser Stand ist die neueste Windows-HTML.

**Aktuell: Werkzeugbibliotheken im Explorer-Stil (29.11.2026).** Links Bibliotheken, rechts Werkzeuge; Neu, Bearbeiten und L?schen f?r beide Bereiche. Vom Nutzer positiv bewertet. [Update-ZIP, Quellcode und Testumfang](../windows-werkzeugbibliotheken-2026-11-29.md). Dieser Stand ersetzt die unten genannten ?lteren Windows-Pr?fsummen.

**Deutsch** · [English](../../README.en.md)

Ein gemeinschaftlich zu entwickelndes CAM mit zwei geplanten Zugängen: als
eigenständiges Programm und optional direkt in SolidCraft. Die Oberfläche soll
übersichtlich, mehrsprachig und auf den Arbeitsablauf in der Werkstatt ausgelegt sein.

**Stand: 29.11.2026 – experimentelle CAM-Entwicklung, keine Freigabe für reale CNC-Bearbeitung.**
Fertigungsstudio ist ein Arbeitsname und kein offizielles SolidCraft-Projekt.

**Aktuelle, für Mitentwickler maßgebliche Übersicht:** [Entwicklungsstand 29.11.2026](../aktueller-entwicklungsstand-2026-11-29.md). Die früheren Bedien- und Rust-Prototypabschnitte dieser README sind **historisch bzw. versionsabhängig** und dürfen nicht als vollständige Beschreibung der lokalen Desktopversion verstanden werden.

**Bestätigte CAD-Darstellung (29.11.2026):** Der Anwender bewertet die neue geglättete Windows-Modellansicht als „viel besser“. Die vollständige Desktop-HTML wurde nach dem Test bytegenau unter [`windows/CNC-PathForge-Studio.html`](../../windows/CNC-PathForge-Studio.html) synchronisiert. [Testumfang, SHA-256 und offene Prüfungen](../windows-cad-darstellung-2026-11-29.md).

**Bestätigter Simulationsfortschritt (29.11.2026):** Die Windows-Testinstallation kann das gesamte Setup und einzelne Bearbeitungen getrennt simulieren. Der Anwender hat das Update als funktionierend bestätigt. [Testdokumentation mit Versionsprüfung und Einschränkungen](../windows-setup-und-einzel-simulation-2026-11-29.md). Die **aktuelle Windows-HTML** ist unter [`windows/CNC-PathForge-Studio.html`](../../windows/CNC-PathForge-Studio.html) bytegenau mit dem bestätigten Update synchronisiert (Git-Blob `2f5f0273919def573261c94baa76e18bbdcaf9f9`); ein vollständig reproduzierbarer Windows-Installer samt Laufzeit ist damit noch nicht nachgewiesen.

**Windows-Teststand (29.11.2026):** Das Drag-&-Drop-Verschieben der Bearbeitungen wurde vom Anwender in der installierten CNC PathForge Studio-Version erfolgreich getestet. [Windows-Update, Installationsverfahren und Versionsabgrenzung](../windows-dragdrop-test-2026-11-29.md). Die **getestete Desktop-HTML** ist jetzt separat und vollständig unter [`windows/CNC-PathForge-Studio.html`](../../windows/CNC-PathForge-Studio.html) auf GitHub vorhanden; sie ist weiterhin nicht mit dem kleineren Browser-Prototyp identisch.

**Browser-/Rust-Prototyp-Quellcode:** [`prototype/fertigungsstudio-kacheln.html`](../../prototype/fertigungsstudio-kacheln.html) und die 21 zugehörigen Quellcode-Module unter [`prototype/modules/`](../../prototype/modules). Das historische [Entwicklungsprotokoll vom 28.11.2026](../entwicklungsstand-2026-11-28.md) beschreibt STEP-Kantenerkennung, Konturfräsen, Z-Höhen-Korrekturen, Simulationssteuerung, Materialdarstellung und offene Prüfungen. **Die weiter unten stehenden früheren Einschränkungen dokumentieren ältere Zwischenstände und sind nicht durchgehend auf den aktuellen Windows-Prototyp übertragbar.**

![Fertigungsstudio CAM: deutsche Symbolkacheln, Bearbeitungsbaum und schematische Werkstückvorschau](../images/fertigungsstudio-preview.jpg)

*Das Bild zeigt den früheren Bedienentwurf vom 24. November 2026. Die aktuelle Oberfläche mit einreihiger Symbolleiste, Bearbeitungsbaum links und erweiterbarem Setup ist noch nicht abgebildet.*

## Entwicklungszweige und Testversionen

- **Desktop-Testinstallation des Anwenders:** CNC PathForge Studio. Die vollständige aktuelle HTML-Oberfläche wurde nach den bestätigten Windows-Tests mit GitHub abgeglichen (SHA-256 `a85637c18bdf83c333857e1e04b2713fca7265576d9dc811782a76022a650213`); ein Installer mit allen Laufzeitdateien wurde noch nicht als reproduzierbarer GitHub-Build bestätigt.
- **GitHub-Prototyp:** `prototype/` und der bestehende Rust-GitHub-Actions-Build. Dieser kann von Mitentwicklern separat getestet werden; er enthält **nicht automatisch alle Windows-Funktionen**.
- **Windows-Quellen und Nachträge:** `windows/` mit der vollständigen aktualisierten Desktop-HTML, bereits vorhandenen Assets und dem Drag-&-Drop-Quellcode. Vor einer Weiterentwicklung die [Versionstrennung](../aktueller-entwicklungsstand-2026-11-29.md) lesen.

## Vorschau starten

`prototype/fertigungsstudio-kacheln.html` im Browser öffnen. Keine Installation,
kein Server und keine zusätzlichen Pakete nötig. Die Anzeige ist derzeit deutsch.

**Neue Bedienoberfläche:** Ganz oben eine Symbolkachelreihe **Datei, Setup, Werkzeugliste, Fräsen, 3D Fräsen, Drehen, Laser, Sim, Post** sowie Hell/Dunkel. Links steht nur der Bearbeitungsbaum; rechts daneben die 3D-Werkstückansicht.

Im **Datei-Menü** lassen sich Demo-Projekte als JSON exportieren/importieren und »Programm beenden« auswählen (nur die Browseroberfläche wird geschlossen). **Setup** enthält Rohteilabmessungen, eigene Materialien, Aufspannung und einen interaktiven Nullpunktdialog: Ecken, Kantenmitten, freie XYZ-Werte, vertikale Z-Kanten, XY-Achsdrehung und Z-Umkehr. Alle Angaben sind Projekt-Einstellungen; die Achsentransformation wird noch nicht auf Werkzeugbahnen angewendet.

Die **Werkzeugliste** verwaltet Fräs- und Drehwerkzeugformen, Geometriedaten, frei benannte Halter und Materialprofile mit Schnittgeschwindigkeit, Vorschub und Zustellung. Die Drehzahl- und Vorschubberechnung ist informativ, nicht als Bearbeitungsempfehlung geprüft. Eine ausgewählte STEP/STL/IGES-Halter- oder Bauteildatei wird bisher **nur dem Namen nach vorgemerkt**; ein echter 3D-CAD-Import fehlt. Die Werkzeug-/Materialbibliothek wird – wenn Browser-Speicherung erlaubt ist – im Browser lokal gehalten und gehört auch zu exportierten Demo-Projekten.

**Windows-Test ohne Rust-Installation:** Auf der [Actions-Seite](https://github.com/harry3452/Fertigungsstudio-cam/actions/workflows/rust.yml) den letzten **erfolgreichen** Windows-Lauf öffnen und das Artefakt `Fertigungsstudio-CAM-Windows-Test` herunterladen. ZIP vollständig entpacken und `Start-Fertigungsstudio-Test.cmd` doppelt anklicken. Der lokale Vorschau-Server ist im Paket enthalten; kein Rust-Build auf dem Heimrechner nötig.

**Erstes funktionsfähiges Planfräsen:** Im lokalen Rust-Livebetrieb können jetzt Rohteil und ein geeignetes Werkzeug aus der neuen Oberfläche ausgewählt, Abtragstiefe, Zustellungen, freie Sicherheitshöhe und Vorschübe eingegeben sowie eine echte neutrale Planfräs-Werkzeugbahn berechnet werden. Ergebnis: Tiefenlagen, Bahnanzahl und Bewegungen in der Simulation, zusätzlich als **Bahn-JSON** exportierbar (kein NC-Code). Der gespeicherte freie Nullpunkt, G54–G59, XY-Achsdrehungen um 90° und eine umgekehrte Z-Richtung werden jetzt numerisch in der Bahn-JSON und Simulation berücksichtigt. Die ursprüngliche Rohteilgeometrie bleibt für die Darstellung unverändert; Maschinen-/Kollisionsprüfung fehlt. [Bedienung und Grenzen](../facing-workflow.md).

**STL zuerst, Rohteil danach:** Bauteil über **Datei → Bauteil laden** importieren; das Rohteil wird zunächst auf die STL-Hüllmaße gesetzt. Über **Setup → Rohteil und Material** lassen sich anschließend Rohteil X/Y/Z und die Lage des Modells mit isometrischer 3D-Vorschau und sechs Randabständen einstellen. Die Auswahlkonturen werden nach Lageänderungen neu gewählt. [Anleitung](../stl-model-contour-selection.md).

**Neu: 2D-Kontur – rechteckige Außen-/Innenkontur:** Im Studio über **Fräsen → Außenkontur** bzw. **Innenkontur** mit echtem Rust-Werkzeugweg, Werkzeugradiusversatz (Ø/2), M3/M4 und Gleich-/Gegenlauf, Tiefenzustellung, Sicherheitshöhe und numerischer 3D-/2D-Bahnkontrolle. Nur Rechtecke, keine frei importierten CAD-Konturen; insbesondere bei der Innenkontur ist ein freier Eintauchbereich **nicht geprüft**. [Testanleitung](../contour-workflow.md).

**Planfräsen mit Fräsrichtung und direkter Rückfahrt:** Gleichlauf/Gegenlauf (abhängig von M3/M4 und +Y-Eingriff) schneiden einseitig, heben nach jeder Bahn an und fahren auf direktem XY-Weg zur nächsten Bahn. Zickzack behält halbrunde Wendekurven auf Frästiefe. Die Zuordnung gilt nur unter der angegebenen Eingriffsannahme; keine Kollisions- oder Maschinenprüfung.

**Planfräsen mit wählbarem Bahnwechsel:** Im Planfräs-Dialog zwischen halbrundem Wendebogen auf Frästiefe (gegenläufige Bahnen, nur zwischen Tiefenlagen Rückzug) und klassischem Anheben nach jeder Bahn umschalten. Der Bogen wird als kurze Vorschubsegmente von Rust berechnet. Außerhalb des Rohteils ist ausreichend freier Raum erforderlich; keine Kollisionsprüfung.

**Deutliche berechnete Bahnansicht:** Nach dem Planfräsen öffnet sich automatisch die echte XY-Werkzeugbahn als Draufsicht. Alle Tiefenlagen oder einzelne Z-Lagen auswählbar, dazu ein Schalter zur 3D-Werkstückansicht. Grün = Vorschub/Schnitt, Rot gestrichelt = Eilgang, Gelb = Z-Eintauchen. [Anleitung](../facing-workflow.md).

**Sim** schaltet bei Rust-Bahndaten Schnitt-, Eilgang- und Z-An-/Abfahrbewegungen sowie Werkzeug-/Halterdarstellung ein und aus. Geometrie und Halter sind dabei nur schematisch; es gibt keinen geprüften Materialabtrag oder Kollisionsnachweis. Die ältere Bedienoberfläche bleibt intern als Fallback vorhanden.

Für eine reale Rust-Berechnung der vier unterstützten rechteckigen Verfahren die lokale Vorschau starten und oben **Fräsen → Planfräsen / Außenkontur / Taschenfräsen / Bohren** wählen. Beim Öffnen der HTML-Datei allein bleiben die Bahnen illustrativ.

Der erste Rust-Kern berechnet eingeschränkte Planfräsbahnen für rechteckige
Rohblöcke. Über „Rust-Demo“ zeigt die Vorschau einen berechneten Datensatz;
weitere Rust-Bahnen können als JSON-Datei geladen werden. Mit
`cargo run --locked --offline --example preview_server` startet eine lokale
Live-Vorschau: gedruckte Adresse öffnen und **direkt auf eine der vier
Bearbeitungsschaltflächen** klicken. Der passende Rust-Parameterdialog öffnet
sich. Der Status lautet dann »Rust-Livebetrieb · Berechnung bereit«.
Eine alte lokal gespeicherte HTML-Kopie muss nach dem Update ersetzt werden.
Unter Windows geht das auch per Doppelklick auf `Start-Fertigungsstudio.cmd`
(Rust und Build-Werkzeuge müssen installiert sein).
Eine Kollisionsprüfung ist noch nicht vorhanden.

**Experimenteller Rust-Kern:** Zusätzlich berechnet der Rust-Kern
jetzt einfache rechteckige Außenkonturen, Taschen und axiale Bohrungen mit
optionalem vollständigem Rückzug zwischen den Bohrschritten. Diese Funktionen
sind mit der gemeinsamen Auftragsstruktur verbunden und im lokalen Rust-Server
über **Live-Bearbeitung → Bearbeitungsart** auswählbar. Das Rust-Beispiel
`cargo run --locked --offline --example milling_ops` ist weiterhin verfügbar.
[Live-Bedienung](../live-milling-preview.md).
[Umfang und Grenzen](../milling-operations.md).
Aufbau, Prüfungen und Grenzen: [Erster Kernbaustein](../core-first-step.md).

Die modulare Rust-Erweiterung in PR #7 definiert Maschinen, Werkzeugtypen,
Aufspannungen sowie Fräs-, Dreh- und Laseroperationen. Ein Adapter verbindet
validierte 3-Achs-Planfräsaufträge mit der bestehenden Planfräsberechnung und
Werkzeugbibliothek. Andere Verfahren sind derzeit **nur Datenmodelle**.
Die Einzelheiten stehen in [Architektur](../ARCHITECTURE.md).

Nicht vorhanden: realer CAD-Import, allgemeine Werkzeugwegberechnung, Materialabtrags-
und Kollisionsprüfung, geprüfter NC-Export oder eine SolidCraft-Anbindung.
Der Entwurf darf nicht zur Steuerung einer Maschine verwendet werden.

## Was wir bauen möchten

- Einen gemeinsamen, von der Oberfläche unabhängigen CAM-Kern.
- Ein eigenständiges Programm und eine optionale SolidCraft-Anbindung.
- Eine große Modellansicht, einen Bearbeitungsbaum links und oben klar
  beschriftete Symbolkacheln in Funktionsgruppen.
- Einen zentralen Einstellungsdialog und gezielt einblendbare Bearbeitungsparameter.
- Mehrsprachigkeit von Beginn an: zunächst Deutsch und Englisch, weitere
  Sprachen über Übersetzungsdateien. Die Sprache ist eine Nutzereinstellung.
- Der Kern wird für **3-/5-Achs-Fräsen, Drehen und Laserschneiden** ausgelegt.
  Die erste vorhandene Berechnung ist das begrenzte **3-Achs-Planfräsen**.
  Konturen, Taschen, Bohren, Drehen, Laser und simultane 5-Achs-Bewegungen
  sind noch keine implementierten Werkzeugwegverfahren.

Der Integrationsweg muss noch untersucht werden. Weder ein funktionierendes
SolidCraft-Plugin noch eine Zustimmung der SolidCraft-Maintainer wird behauptet.
Die spätere Anwendung soll in Rust entstehen; HTML/JavaScript dienen hier nur
zum Erproben des Bedienkonzepts. Funktionen werden eigenständig gestaltet;
Herstellercode, Symbole oder Oberflächen anderer CAD-Produkte werden nicht kopiert.

## Mitentwickler gesucht

Wir möchten die Entwicklung gemeinsam tragen. Gesucht werden Menschen, die
Rust programmieren, Oberflächen entwickeln, CAM-Verfahren verstehen,
Postprozessoren prüfen oder Übersetzungen und Tests beitragen möchten.

Konkrete Einstiegspakete stehen in [TASKS.md](../../TASKS.md), die Zusammenarbeit in
[CONTRIBUTING.md](../../CONTRIBUTING.md). Noch keine Aufgaben sind vergeben.

## Mehrsprachigkeit

[docs/multilingual.md](../multilingual.md) hält die Anforderungen fest.
Die spätere Oberfläche darf Texte nicht fest im Programm verteilen.
G-Code, Projektformate und öffentliche Befehlskennungen bleiben sprachunabhängig.
Die Übersetzungsanbindung ist im Prototyp noch nicht implementiert.

## Lizenz und Veröffentlichung

Der eigene Code, die Dokumentation und die eigenen Symbole dieses Pakets stehen
unter der [Apache License 2.0](../../LICENSE). Hinweise zur Herkunft stehen in
[NOTICE](../../NOTICE). Die Lizenz erteilt keine Markenrechte am Projektnamen oder Logo.
Bereits unter Apache 2.0 veröffentlichte Bestandteile bleiben unter diesen
Bedingungen nutzbar; eine spätere andere Lizenz gilt nicht rückwirkend.
SolidCraft- oder CamCraft-Code und die bisherigen Rust-Patches sind hier nicht
enthalten. Deren Wiederverwendung muss separat geprüft werden.

Das [GitHub-Repository](https://github.com/harry3452/Fertigungsstudio-cam) ist
öffentlich. Interessierte können die [offenen Aufgaben](https://github.com/harry3452/Fertigungsstudio-cam/issues)
ansehen und sich dort zur Mitarbeit melden.

## Aktueller Windows-Stand (29.11.2026)

Die lokale Testversion heißt **CNC PathForge Studio**. Ihr aktueller Entwicklungsstand ist in [Windows-Stand vom 29.11.2026](../windows-stand-2026-11-29.md) dokumentiert. Die aktualisierte Windows-HTML-Datei ist unter [`windows/CNC-PathForge-Studio.html`](../../windows/CNC-PathForge-Studio.html) synchronisiert. Grafik-Assets befinden sich unter `windows/assets/`. Ein vollständiger Installer-/Laufzeitvergleich ist separat zu prüfen; die Windows-Dateien sind nicht mit dem modularen Prototyp unter `prototype/` zu verwechseln. Der bestehende GitHub-Actions-Build bleibt unverändert.


### Simulation: feinere Materialabtragskanten (Test 29.11.2026)

Die vom Anwender unter Windows getestete Verbesserung der 2,5D-Rastersimulation ist in `windows/CNC-PathForge-Studio.html` übernommen. Die Qualitätsstufen Schnell/Normal/Hoch verwenden jetzt Rasterwerte **100/220/320** (vorher 80/140/180). Abtastung und Maximalzahl der Abtastpunkte sind erhöht. Rückmeldung: **sichtbar besser, noch nicht perfekt**; weitere Optimierung ist offen. Das korrigierte Update-Skript behebt einen Fehler beim Setzen des Update-Markers. Siehe [Entwicklungsstand 29.11.2026](../aktueller-entwicklungsstand-2026-11-29.md). Eine vollständig reproduzierte Windows-Installation aus dem Repo ist damit noch nicht belegt.


Temposkala am 29.11.2026 vom Benutzer bestaetigt: bisherige 10 x = neue 1 x; Zwischenstufen bis 10 x. Standard und Minimum 1 x, Auswahl wird gespeichert.


Teilsetup Z-Kantenausrichtung vorbereitet, vom Benutzer bestätigt. [Details](../windows-teilsetup-z-kante-2026-11-30.md).


Große Modellauswahl und deutlichere Kanten vorbereitet; nach Anwenderkritik am ersten Z-Update ist die Folgeprüfung offen. [Details](../windows-modellauswahl-2026-11-30.md).


Auswahl-Folgeupdate laut Anwender noch fehlerhaft. Korrigierter Start ohne sofortiges Wiederaufklappen vorbereitet; Benutzerpruefung offen. [Bericht](../windows-modellauswahl-fix-2026-11-30.md).

Modellauswahl-FIX beim Benutzer weiterhin fehlerhaft: keine Kanten, anschliessend keine Navigation. Konkrete Modelldatei und Maustaste zur Reproduktion angefragt; nicht als behoben bestaetigt.


STEP-Auswahlfehler und eingefrorene Ansicht an Test inv.stp reproduziert. Korrektur an beiden lokalen STEP-Teilen mit Bildschirmklick und Neuzeichnung geprueft; vom Benutzer bestätigt. [Details](../windows-step-auswahl-2026-11-30.md).
