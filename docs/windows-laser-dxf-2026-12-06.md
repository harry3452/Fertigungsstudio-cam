# Laser-DXF als flache Zeichnung

[Deutsch](windows-laser-dxf-2026-12-06.md) · [English](windows-laser-dxf-2026-12-06.en.md)

Vorbereitet zum Benutzertest, noch nicht im öffentlichen Vollinstaller 0.3.5. Kleine Update-ZIP: CNC-PathForge-Laser-DXF-Testupdate.zip. Quellstand und installierte Anwendung bleiben bis zum Test getrennt.

## Bedienung

Laser → DXF öffnen → Datei wählen → Zeichnung laden. Auch im bisherigen Zeichnungsdialog gibt es DXF für Laser öffnen. Import bleibt eine flache Zeichnung im großen Hauptfenster; es wird kein Volumenkörper und keine Laserbahn erzeugt. Die Einstellleiste bleibt links. Drehen/Zoomen und Oben/Einpassen nutzen die vorhandene Navigation.

Ebenen können ausgeblendet und als Schneiden, Gravieren, Markieren oder Referenz zugeordnet werden. Unbekannte Ebenennamen beginnen als Referenz. Diese Zuordnung ist noch keine ausgeführte Bearbeitung. Projekt speichern enthält Original-DXF, approximierte Konturen und Ebeneneinstellungen. Neues Projekt/anderes Modell entfernt die vorherige Laseransicht; Speicherschutz bleibt wirksam.

## Umfang und Grenzen

Linien, Kreise, Bögen, 2D-Polylinien mit Bulges, Ellipsen und Splines; begrenzte Blockauflösung. Nur eine gemeinsame horizontale Ebene, gemeinsame Z-Verschiebung wird mit Hinweis auf Z0 gelegt. DXF-Einheiten werden in mm umgerechnet; ohne Einheiten ist eine ausdrückliche mm-Bestätigung nötig. Kurven werden mit einstellbarer Toleranz polygonal angenähert; eindeutige Endpunkte derselben Ebene werden innerhalb 0.0001 mm verbunden. Verzweigungen bleiben offen.

Text, Maße und Schraffuren werden mit sichtbarem Hinweis ausgelassen. Schrift für Konturbearbeitung im CAD vorher in Kurven umwandeln. Andere nicht unterstützte Geometrie, nicht ebene Zeichnungen und überschrittene Grenzen werden vollständig abgelehnt; das alte Projekt bleibt erhalten. Grenzen: 8MB DXF,10000 Elemente,30000 Punkte,512 Ebenen,begrenzte Blocktiefe. Kein G-Code, keine Schnittfugenkompensation und keine Laser-Leistungssteuerung.

## Nachweise und Update

29 JS-Suiten und19 Python-Tests bestanden. Browser mit echtem Helfer: flacher Import, linke Leiste, Ebenenrollen/Sichtbarkeit, Projekt-Rundlauf, Englisch, Modellwechsel. Bereitgestellte Testzeichnung tatsächlich geöffnet:34 geschlossene und3 offene Konturen. Bestehender 3D-DXF-Import bleibt geprüft. Mehrdatei-Updater prüft und sichert HTML/CLI/neues Geometriemodul vor Austausch. Originalbackup, Wiederholung, Fremdversion, manipuliertes Paket und tatsächliche Rücknahme nach Dateisperre isoliert geprüft. Anwendung nicht automatisch aktualisiert. Prüfsummen unter ../windows/updates/laser-dxf-2026-12-06/manifest.json.

## Später: PDF und Bilder

Auf Benutzerwunsch vorgesehen, noch nicht implementiert: Vektor-PDF anhand vorhandener Konturen übernehmen; Raster-PDF, Fotos und Scans über Konturerkennung mit ausdrücklich bestätigtem Maßstab. Die neue mm-basierte 2D-Konturstruktur ist unabhängig vom späteren Eingabeformat. PDF-/Bildimport darf keine geratenen Maße als fertige Maschinengeometrie ausgeben. Keine neue GitHub-Aufgabe dafür angelegt.

Technischer Bezug: [ezdxf Path](https://ezdxf.readthedocs.io/en/stable/path.html), [Blockzerlegung](https://ezdxf.readthedocs.io/en/stable/disassemble.html).

## Benutzerbestätigung und Werkzeugkachel

Laser-DXF-Import am 06.12.2026 vom Benutzer als funktionierend bestätigt. Danach Werkzeugliste als letzte Kachel hinter Postprozessor ergänzt. Vorhandenes Bibliothekssymbol und Dialog wiederverwendet, Dateimenüzugang erhalten. Neues kumulatives Paket CNC-PathForge-Werkzeugkachel-Testupdate.zip enthält auch den bestätigten DXF-Import samt Helfern. Kachelposition/Klick und Update von der bestätigten DXF-Fassung mit Originalbackup geprüft. Keine neue Vollinstaller-Veröffentlichung.

Werkzeugkachel am Ende am 06.12.2026 ebenfalls vom Benutzer als funktionierend bestätigt. Keine Programmänderung bei diesem Statusabgleich.
