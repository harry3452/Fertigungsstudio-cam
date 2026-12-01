# Setup direkt am grossen Modell

[English](windows-teilsetup-direkt-2026-12-01.en.md)

Status: vom Benutzer am 01.12.2026 bestaetigt (viel besser; freie Auswahl positiv bewertet). Automatisierte Entwicklerpruefungen separat bestanden. Ersetzt die noch unbestaetigte Fassung mit kleinen Setup-Vorschauen. Setup, Rohteil und Nullpunkt bleiben links; kleine Canvas-/SVG-Vorschauen sind entfernt. Das grosse Modell zeigt Rohteil-/Lageentwuerfe und Achsen. Z-Kante und Z-Umkehr erfolgen dort wie bisher. Nullpunkt am Modell waehlen aktiviert die Auswahl: markierte Rohteilpunkte auf der eingestellten Z-Ebene oder eine sichtbare Modelloberflaeche anklicken. Numerische XYZ-Felder bleiben verfuegbar. Keine automatische Werkzeugwegtransformation ergaenzt.

Rohteil-/Nullpunktentwuerfe werden nur angezeigt und mit Uebernehmen gespeichert; Schliessen verwirft diese ungespeicherten Eingaben. Bestehende Z-Modellausrichtung bleibt eine sofortige Projektaenderung. Esc beendet aktive Auswahl bei offenem Setup. Rechte Maustaste dreht weiterhin. Waehrend Setup offen ist, hat die Modellansicht Vorrang vor geladenen Bahnen. Keine Benutzerdateien oder Bibliotheken veraendert.

Nachweis: setup-direct.browser.cjs prueft echte Bildschirmkanten, Z-Umkehr, Projekt-Roundtrip, unveraenderte Modellbytes, Abbrechen/Esc, keine kleinen Vorschauen, Rohteilentwurf ohne Projektaenderung, echten Nullpunktklick im Hauptfenster und Speichern, englische Bedienelemente und keine JS-Ausnahmen. step-axis.browser.cjs prueft Test inv.stp lokal mit sichtbarem STEP-Klick und Rechtsdrehen vor/nach Auswahl. Reine Orientierungs- und Sprachtests bestanden. Private Modelle nicht gebuendelt.

Updater akzeptiert c42a299b... (DE/EN/Installer) und b76ff367... (voriges Setup-links). Ergebnis 634490ec46b167ed4b7ba55d06b1ee51c608782a96dd80c8c833e58cb1d34e84; 40 eingebettete Skripte syntaktisch geprueft. Update-Downloads/CNC-PathForge-Setup-direkt-Update.zip. Installierte Anwendung unveraendert. GitHub/Installer werden nach Benutzerbestaetigung synchronisiert. Vorige allgemeine Z-/Zielflaechen-/SpacePilot-Aufgaben damit nicht pauschal geschlossen.

Finale isolierte Updaterpruefung von beiden unterstuetzten Ausgangsstaenden erfolgreich, inklusive Sicherungsdateien und identischem Ergebnis-Hash. Abschliessende Sichtkontrolle zeigt keine Setup-Miniaturen.
