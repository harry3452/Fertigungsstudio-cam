# Teilsetup links und Koordinatenvorschau

**Abgeloest:** Der Benutzer wuenscht keine kleinen Setup-Vorschauen. Aktuelle unbestaetigte Fassung: [Setup direkt](windows-teilsetup-direkt-2026-12-01.md).

[English](windows-teilsetup-links-2026-12-01.en.md)

Status: vorbereitet und automatisch geprueft; Benutzertest offen. Rohteil/Material, Setup und Nullpunkt verwenden dieselbe linke, nichtmodale Seitenleiste wie die Strategien. Bei der Z-Kantenauswahl bleibt das Setup sichtbar, das Modell daneben bedienbar. Andere Strategieauswahlen behalten ihre bisherige vergroesserte Auswahlansicht. Die Rohteilvorschau zeigt ein fest lesbares XYZ-Pfeilkreuz in derselben isometrischen Projektion: rot X+, gruen Y+, blau Z+. Es bezeichnet die aktuellen Aufspannungsachsen; Z umkehren dreht das Modell dagegen, nicht die Bildschirmkamera.

Pruefungen: setup-panel.browser.cjs mit echter Bildschirm-Kantenauswahl, Z-Umkehr, Projekt-Roundtrip, unveraenderten Modellbytes, Abbrechen/Esc und Eingabenerhalt, links liegendem Panel, sichtbarem Koordinatenkreuz und englischen Bedienelementen. step-axis.browser.cjs mit lokalem Test inv.stp: echte sichtbare STEP-Kante in Englisch, Rechtsdrehen und frische Zeichnung vor/nach Auswahl. Der Klicktest ignoriert verdeckte Kanten und nutzt Desktop-Abmessungen. Reine Orientierungs- und Sprachkatalogtests bestanden. Keine privaten Modelle im Paket.

Update: windows/updates/teilsetup-links-2026-12-01. Akzeptierter Ausgangs-HTML-Hash c42a299bef9c888aa455d1e488c40f2b6f691a735375827431eb351e2a9bc2cd, Ergebnis b76ff36784e9932e0780b4518b044b9062ee4f7b28b1d8d3bf339abac61737b9; 39 eingebettete Skripte syntaktisch geprueft. Updater validiert Hashes und erstellt vorher eine Sicherung. Installierte Benutzeranwendung nicht veraendert. GitHub-Installer bleibt bis zur Benutzerbestaetigung beim vorherigen bestaetigten Stand. Offene Zielflaechen-/SpacePilot-Aufgaben werden nicht als behoben erklaert.

Zusaetzlich wurde ein bereits im Ausgangsstand vorhandener sichtbarer Skript-Rest unterhalb der Oberflaeche entfernt. Das aktive Sprachmodul bleibt unveraendert. Abschliessende Bildschirmkontrolle und isolierter Updater mit Sicherung/Hashvergleich bestanden.
