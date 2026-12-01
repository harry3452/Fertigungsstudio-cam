# Fertigungsstudio CAM / CNC PathForge Studio – Entwicklungsstand 29.11.2026

**01.12.2026 bestaetigt:** Setup ohne Miniaturen direkt am Modell, inklusive freier Nullpunktauswahl. [Details](windows-teilsetup-direkt-2026-12-01.md).

**Nachtrag 01.12.2026: Sprachwahl bestaetigt.** Deutsch/English/Wie Windows in Einstellungen funktioniert laut Anwender. 611 Katalogschluessel; seltene Altmeldungen ggf. noch deutsch. [Details](windows-sprache-2026-12-01.md). Aktuelle HTML SHA256 c42a299bef9c888aa455d1e488c40f2b6f691a735375827431eb351e2a9bc2cd. Offene Z-/Auswahl-Praxistests bleiben separat.

**Aktueller Teststatus:** Nur vorlaeufig positiv; weitere vom Anwender gemeldete Probleme noch nicht beschrieben/reproduziert. Keine abschliessende Funktionsbestaetigung.


**Nachtrag 30.11.2026, vom Anwender bestaetigt:** Teilsetup Z-Ausrichtung und grosse Modellauswahl mit korrigierter STEP-Kantenauswertung. Aktuelle HTML SHA256 b1bc4a88256da79a51e43974fb20a03334888ccf769fa3ae1f6a70e09c7890b4. [Details](windows-step-auswahl-2026-11-30.md). Aeltere Versionsangaben unten beschreiben vorherige Staende; STEP-Zielflaechen (#22) und SpacePilot (#21) bleiben offen.

**Aktuell bestätigt: 465c6b3, Simulation mit neuer Temposkala.** Bisher 10 x = neue 1 x. Aktuelle HTML SHA-256: `32726536f3038fb6cb574cd6dafb52cb70094bec88d4069ee69cb0db96813010`. Nachfolgende ältere Versionsangaben sind historische Zwischenstände. [English current status](aktueller-entwicklungsstand-2026-11-29.en.md).

[Deutsch](aktueller-entwicklungsstand-2026-11-29.md) · [English](aktueller-entwicklungsstand-2026-11-29.en.md)

**Bestätigt: kompakte Konturreiter und grafische Feldhilfen.** [Teststatus](windows-kontur-feldhilfen-2026-11-29.md). Noch offen: direkte STEP-Ebenenauswahl als Zielhöhe. SpacePilot weiterhin zurückgestellt.

**Offen und zurückgestellt: SpacePilot.** Experimentelle Anbindung verbindet sich, steuert aber beim Benutzertest die Ansicht nicht. Keine funktionierende 3D-Maus-Unterstützung behaupten. [Fehlerstatus](windows-spacepilot-2026-11-29.md). Bestätigter Kernstand vor dieser Erweiterung: `e8efcbe`.

**Neuester Windows-Stand: Bahnvorschau, Baum und Sichtbarkeit.** Auswahl zeigt die Bahn; Bearbeiten per Stift. Vollständige Modelldarstellung in der Bahnvorschau, Drag-and-drop und korrigiertes Ein-/Ausblenden. Vom Anwender nach Tests bestätigt. [Baum/Vorschau](windows-bahnvorschau-baum-2026-11-29.md), [Sichtbarkeit und aktuelle Prüfsumme](windows-bahnsichtbarkeit-2026-11-29.md).

**Neuester Windows-Stand: Werkzeugdaten in Strategien.** Automatische materialbezogene Übernahme mit editierbaren Werten. Rückmeldung des Anwenders am 29.11.2026: funktioniert zunächst; weitere Praxistests offen. [Details, Update und aktuelle Prüfsumme](windows-werkzeugdaten-strategien-2026-11-29.md).

**Neuester bestätigter Windows-Stand: Programmeinstellungen.** Kachel mit dauerhaft gespeicherten Darstellungsoptionen, vom Anwender am 29.11.2026 erfolgreich getestet. [Quellcode, Update-ZIP und Testnachweis](windows-einstellungen-2026-11-29.md).

**Neuester Teststatus (29.11.2026):** Der Anwender hat die Halterverwaltung mit STEP-Import in seiner installierten Version getestet und als funktionierend bestätigt. [Benutzerbestätigung](windows-halterverwaltung-2026-11-29.md).

**Neuester Windows-Stand: Halterverwaltung mit echtem STEP-Import.** [Update-ZIP, aktuelle Pr?fsumme, Datenablage und Tests](windows-halterverwaltung-2026-11-29.md).

**Neuester Windows-Stand: Werkzeugbibliotheken im Explorer-Stil.** [Quellcode, Update-ZIP, aktuelle Pr?fsumme und Testumfang](windows-werkzeugbibliotheken-2026-11-29.md). Dieser Nachtrag ersetzt fr?here Versionsangaben f?r die Windows-HTML.

> **Wegweiser für Mitentwickler.** Dies ist der aktuelle zusammenfassende Projektstand. Ältere Anleitungen unter `docs/` bleiben als versionsgebundene Entwicklungsprotokolle erhalten; insbesondere Aussagen von früheren Prototypen gelten nicht automatisch für die Windows-Testinstallation.

## Projekt und Quellcode

| Bereich | Zweck | Stand |
| --- | --- | --- |
| `prototype/` | Browser-/Rust-Prototyp, Module, vorhandene GitHub-Actions-Checks | Eigenständiger, nicht mit der Windows-Installation identischer Entwicklungszweig |
| `windows/CNC-PathForge-Studio.html` | Windows-HTML mit experimenteller, noch nicht funktionierender SpacePilot-Erweiterung (standardmäßig aus) | SHA-256 `f2981f2ba3caeda95597d4d0a9ed6c54a5a882caaf1398f5d44c3a4a19ddaed5`; bestätigter vorheriger Kernstand `e8efcbe` |
| `windows/assets/` | Grafiken, Startbild, Icons | Auf GitHub vorhanden |
| `windows/dragdrop-operation-tree.js` | Nachtrag zur getesteten Drag-&-Drop-Funktion | Quelltext vorhanden |
| `windows/apply-dragdrop-update.cjs` | Prüfsummenabhängige Rekonstruktion aus passendem Windows-Ausgangsstand | Kein allgemeiner Windows-Build |
| `docs/` | Entwicklung, Bedienung, bekannte Grenzen, Einzeltests | Dieses Dokument ist der aktuelle Einstieg |

**Wichtig:** Der GitHub-Actions-Workflow `.github/workflows/rust.yml` bietet das Artefakt `Fertigungsstudio-CAM-Windows-Test` an. Das ist ein **separater Rust-Vorschau-Build**, nicht automatisch die identische Windows-Desktopinstallation des Anwenders. Die vollständige HTML-Oberfläche ist jetzt mit GitHub bytegenau abgeglichen. Einen vollständig reproduzierbaren Installer-/Laufzeit-Build oder ein öffentliches Windows-Release mit *allen* zuletzt getesteten Desktopfunktionen kann dies allein noch nicht belegen.

## Zuletzt in der Windows-Installation ausprobiert oder bestätigt

| Funktion | Sachstand |
| --- | --- |
| Oberfläche und Windows-Start | Lokal installiert und benutzt; Branding CNC PathForge Studio |
| Modellimport | STEP-/STL-Import im lokalen Windows-Teststand erarbeitet; konturbezogene STEP-CAD-Kanten statt ausschließlich STL-Dreieckskanten |
| Rohteil / Bauteil | Rohteilgrößen und Positionierung des Modells im Setup, grafische Kontrolle |
| Nullpunktanzeige | G54–G59-Anzeige am 3D-Werkstück, konfigurierte XYZ-Position, XY-Drehung und Z-Richtung; zuvor als funktionierend bestätigt |
| Werkzeuge | Werkzeugbibliothek; Fräserschaftdurchmesser und Schneidenlänge ergänzt |
| Planfräsen | Grundlegende Werkzeugbahnen funktionieren im bisherigen Test; Wendebogen und Rückfahrtvarianten sind prototypisch vorhanden |
| Außen- und Innenkontur | Konturauswahl und grundlegende Berechnung vorhanden, weitere Geometrietests notwendig |
| Taschenfräsen | Konturparallele Strategie experimentell; Bahnablauf noch nicht als korrekt bestätigt |
| Simulation | Start/Pause/Stopp, Vor-/Zurück-Einzelschritt; 2,5D-Abtragsdarstellung optisch verbessert, kein Kollisionsnachweis |
| Bearbeitungsbaum: Drag & Drop | **Am 29.11.2026 vom Anwender nach Windows-Update erfolgreich bestätigt.** Operationen per Maus umsortierbar, Einfügeposition markiert, Projektdatei speichert die Reihenfolge |
| Bearbeitungsbaum: Leerer Anfangszustand | Als eigenständiges Windows-Update bereitgestellt; Stand zum 29.11. noch nicht ausdrücklich einzeln bestätigt, aber Voraussetzung der nachfolgend erfolgreich getesteten Setup-Simulation |
| Simulation: Setup und Einzeloperation | **Am 29.11.2026 vom Anwender als funktionierend bestätigt.** Jede Bearbeitung einzeln oder alle in Baumreihenfolge; nur vorher berechnete gültige Bahnen. [Testdokumentation](windows-setup-und-einzel-simulation-2026-11-29.md) |
| Modellvorschau: glatte CAD-Darstellung | **29.11.: Nutzer bestätigt sichtbare Verbesserung** („viel besser“); GPU-Tiefentest, geglättete Beleuchtung, verdeckte STEP-Kanten. Konturselektion und Werkzeugbahnen nach Update noch separat zu prüfen. [Testbericht](windows-cad-darstellung-2026-11-29.md) |
| Bearbeitungsbaum beim Start | Gewünschtes Verhalten: nur Setup, keine automatisch hinzugefügten Strategien. **Nicht als vollständig implementiert oder getestet bestätigt** |
| Strategiemenüs / Bohren | Beschlossenes Bedienkonzept: Frässtrategien und Bohren getrennt, Bohroperationen frei mit Fräsoperationen kombinierbar; **nicht als vollständig implementiert oder getestet bestätigt** |

Aussagen zu **geplanter Bedienung** sind keine Nachweise für implementierte CAM-Funktionen. Die im Rust-Prototyp vorhandenen begrenzten Rechteck-Berechnungen und die lokale Windows-Konturbearbeitung sind getrennt zu betrachten.

## Aktueller Bearbeitungsbaum – Anforderungen

- Beim Öffnen eines neuen Projekts nur das Setup anzeigen; keine automatisch vorgegebenen Bearbeitungen.
- Nur tatsächlich hinzugefügte Operationen im Baum anzeigen, auch mehrmals dieselbe Strategie, wenn benötigt.
- Drag & Drop: links festhalten, auf Zielposition ziehen, loslassen; visuelle Einfügemarkierung.
- Reihenfolge im gespeicherten Projekt und in zukünftigen berechneten Abläufen respektieren. **Die vollständige durchgängige Reihenfolge für mehrere Werkzeugbahnen, Simulation und NC-Ausgabe ist noch nicht unabhängig nachgewiesen.**
- Setup bleibt fest. Bohren erhält einen eigenen Menüknopf, bleibt aber eine normale Operation im selben Ablauf.

## Windows-Updateverfahren (vom Anwender gewünscht)

1. Aktualisierungs-ZIP in **separatem** Ordner entpacken.
2. `Update-CNC-PathForge.cmd` ausführen.
3. Das Update findet die vorhandene Installation automatisch; **keinen Ordner manuell auswählen**.
4. Vorherige Datei anhand SHA-256 validieren und sichern, dann Änderung anwenden und Ergebnis prüfen.
5. Die Installation liegt im bisherigen Updateverfahren unter `%LOCALAPPDATA%\Programs\Fertigungsstudio CAM`; HTML: `Quellcode\fertigungsstudio-oberflaeche.html`.

Zuvor bestätigte Drag-&-Drop-Aktualisierung: `CNC-PathForge-Studio-DragDrop-Update.zip`. Details einschließlich Versionsprüfung: [Windows-Drag-&-Drop-Test](windows-dragdrop-test-2026-11-29.md).

## Letzter bestätigter Windows-Test

**29.11.2026: Setup- und Einzelsimulation funktioniert nach Nutzerprüfung.** Die Projektoperationen können über ▶ einzeln oder als Setup in der aktuellen Reihenfolge simuliert werden. Der Test gilt für das separat verteilte Windows-Update, nicht automatisch für den GitHub-Rust-Prototyp. HTML-SHA-256: `a85637c18bdf83c333857e1e04b2713fca7265576d9dc811782a76022a650213`. [Details, Prüfumfang, Grenzen](windows-setup-und-einzel-simulation-2026-11-29.md).

## Offene technische Arbeiten

1. **Synchronisierung:** Die zuletzt getestete Windows-HTML ist jetzt bytegenau auf GitHub. Passende Laufzeitdateien, Installer und Assets noch als vollständige verteilbare Version abgleichen; Unterschiede zum Rust-/Browser-Prototyp nachvollziehbar halten.
2. **Reproduzierbarkeit:** Aus dem veröffentlichten Quellcode den gleichen Windows-Desktop-Teststand bauen und separat testen können.
3. **Bearbeitungsbaum:** Leeren Anfangszustand, mehrfaches Hinzufügen derselben Strategie und getrennten Bohr-Button prüfen; Zusammenstellung der Simulationsbahnen wurde lokal bestätigt, nicht aber Maschinen- oder NC-Ausgabe.
4. **CAM-Strategien:** Taschenräumung, Innen-/Außenkonturen, Ein-/Ausfahrten, Z-Ebenen, Aufmaße und Bahnübergänge anhand verschiedener CAD-Testkörper verifizieren.
5. **Sicherheit:** Spindel- und Werkzeuggeometrie, Kollisionsräume, Spannmittel, Maschinenverfahrwege, Materialabtrag und NC-Postprozessoren validieren; derzeit keine Maschinenfreigabe.
6. **Dokumentation:** Ältere Funktionsbeschreibungen datiert lassen und bei Freigabe einer neuen Version durch aktuelle Tests ersetzen.

## Sicherheit / Lizenz

Dies ist **experimentelle CAM-Entwicklung**. Weder der lokale Windows-Test noch ein GitHub-Build ist zum produktiven CNC-Betrieb freigegeben; es gibt keinen vollständigen Kollisionsnachweis und keinen freigegebenen Postprozessor. Maßgeblich für den Repository-Code sind `LICENSE` und `NOTICE`.

## Weiterführende Dokumentation

- [Windows-Desktopstand (historischer Snapshot vom 29.11.)](windows-stand-2026-11-29.md)
- [Drag-&-Drop-Windows-Test vom 29.11.](windows-dragdrop-test-2026-11-29.md)
- [Setup- und Einzelsimulation: bestätigter Windows-Test vom 29.11.](windows-setup-und-einzel-simulation-2026-11-29.md)
- [CAD-Darstellung: vom Nutzer bestätigte visuelle Verbesserung vom 29.11.](windows-cad-darstellung-2026-11-29.md)
- [Entwicklungsprotokoll 28.11.](entwicklungsstand-2026-11-28.md)
- [Architektur](ARCHITECTURE.md)
- [Mitarbeit](../CONTRIBUTING.md) und [Aufgaben](../TASKS.md)


## Simulationskanten – bestätigter Windows-Test (29.11.2026, Nachtrag)

- Das korrigierte ZIP-Update **CNC-PathForge-Studio-Sim-Kanten-Update-FIX.zip** wurde beim Anwender erfolgreich ausgeführt.
- Rückmeldung: **„besser, nicht perfekt“**. Verbesserte Darstellung bestätigt; weitere Verbesserung der Kanten-/Oberflächenqualität ist offen.
- Die Änderungen wurden danach in `windows/CNC-PathForge-Studio.html` auf `main` übernommen (Commit `3a1846f`).
- Materialabtrag-Raster: Schnell **80 → 100**, Normal **140 → 220**, Hoch **180 → 320**; zulässiges Maximum **180 → 360**.
- Abtastpunkt-Obergrenze **3.000.000 → 12.000.000**; Bahnabtastungsfaktor **0,45 → 0,35**.
- Aktualisierungsmarker `CPF_SIM_EDGE_QUALITY_20261129` ist im Windows-Quellcode enthalten; das ursprüngliche Skript hatte einen Fehler beim Einsetzen des Markers, der im FIX-Update behoben wurde.
- **Grenzen:** 2,5D-Rastersimulation, keine exakte volumetrische Simulation; höhere Rechenzeit und Speicherauslastung möglich. Keine Maschinenfreigabe. Der Windows-Laufzeit-/Installer-Gleichstand mit GitHub bleibt separat zu prüfen.


Simulation-Temposkala: bisherige 10 x wird neue 1 x, Standard/Minimum 1 x; bis 10 x mit Zwischenstufen. Interne API speed bleibt der Vorschubmultiplikator, displaySpeed ist die Anzeige. Neue Speicherung v2. Am 29.11.2026 vom Benutzer bestaetigt. Numerische Timingtests, Browserpruefungen und Updater-Test an Dateikopie erfolgreich.


01.12.2026: Vollstaendiger Windows-Installer inklusive aktueller Oberflaeche/CAM/STEP und Offline-WebView2 gebaut und isoliert geprueft. [Details](windows-installer-2026-12-01.md). #24 bleibt fuer vollstaendigen historischen Quell-Neuaufbau offen.
