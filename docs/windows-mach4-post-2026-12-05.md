# Mach4-3-Achs-Testpost

[Deutsch](windows-mach4-post-2026-12-05.md) · [English](windows-mach4-post-2026-12-05.en.md)

## Umfang und Bedienung

Erste NC-Ausgabe für **eine aktuelle Plan- oder Konturbearbeitung mit einem eingesetzten Werkzeug**. Im Baum markieren,Post in der gemeinsamen linken Leiste öffnen,Drehzahl/Kühlung/Längenbezug einstellen,NC-Vorschau erzeugen und NC-Datei exportieren. Drehrichtung kommt aus der Strategie. Drehzahl wird aus gespeicherten Werkzeugwerten vorgeschlagen; Postwerte bleiben separat veränderbar. KSS kann Standard-Flutausgabe vorschlagen; maschinenspezifische MMS ausdrücklich zuordnen.

Werkzeugspitze mit G49 am gewählten Werkstücknullpunkt einmessen oder geprüften Mach4-Tabelleneintrag G43 H verwenden. H ist unabhängig von der Werkzeugnummer. M0 als Kontrollhalt. Kein T/M6-Makro und keine angenommene G28/G53-Referenz-/Parkfahrt. Millimeter,absolute Koordinaten,G54-G59,G0/G1,Genauhalt G61. Fräsermittelpunkte sind bereits im CAM versetzt; G40 vermeidet doppelte Radiuskorrektur. Z vor XY. Abwärts gerichtete Vorschübe mit kleinerer Quell-Eintauch-/Schnittrate. Modale Startzeilen setzen vorherige Skalierung/Drehung/lokale Verschiebung zurück; Drehzahl/Kühlung ausdrücklich. Drei bis sechs Nachkommastellen,ASCII-Kommentare,CRLF.

Befehlsreferenz: [offizieller Mach4 Mill Programming Guide](https://www.machsupport.com/wp-content/uploads/2014/05/Mill%20GCode%20Programming.pdf). Tatsächliche Maschinenmakros,Offsets,Ausgangsbelegung,Startzustand,Verfahr-/Drehzahlgrenzen und Spannmittel müssen maschinenspezifisch geprüft werden. Der Export verbindet sich nicht mit Mach4 oder einer Maschine.

## Daten und Prüfungen

Validierte Einzelbahnen aus dem Cache statt angezeigter Setup-Gesamtbahn. Quelle/Werkzeug/Vorschübe/Rohteil/Koordinaten geprüft,Z nach oben erforderlich. Reine Vorschau-,Schlicht-/Adaptiv-,veraltete und aggregierte Bahnen gesperrt. Parametereingaben löschen Vorschau/Export; Download prüft Quelle und Einstellungen erneut. Ausgabetext getrennt vom schreibgeschützten Textfeld. Projekt-v6 speichert geprüfte Postwerte unter nc(version1,profile,byOperation) je Werkzeug/Material; NC wird neu erzeugt,nicht als verbindliches gecachtes Programm gespeichert. Keine Änderung der Bahn-Engine.

17 JS-Suiten bestanden. Posttest liest48 Plan-/Kontur-/Koordinatensystem-Kombinationen unabhängig zurück; Längenbezug,Kühlung,Drehrichtung,Anlaufzeit,Vorschubwahl,Rundung und Injection-Schutz geprüft. Browser mit echtem CAM prüfte Planen und M4-Kontur bei90°,linke Leiste,Pflichtwerte,vollständigen Download,Projekt speichern/öffnen ohne CAM-Neuberechnung,Sperre bei veralteten/Vorschaubahnen,Englisch und seitliche illustrierte Hilfe. Keine unbehandelten Fehler. Download im echten WebView2-Starter separat mit synthetischer gültiger Testbahn bestanden: vollständige NC-/CRLF-Datei gespeichert und isolierter Smoke-Host beendet. Steuerungsausführung und Anwender-Maschinenkonfiguration bleiben ungeprüft; keine Maschinen-/Kollisionsfreigabe.

[Kleine Update-Quellen](../windows/updates/mach4-post-2026-12-05/) akzeptieren0.3.4 und frühere kompatible HTML-Updates; Backup und Ein-/Ausgangshashes geprüft. Benutzerinstallation unverändert. Prototyp auf dev/mach4-post-20261205,noch nicht im main-Installer0.3.4.

Nächste Schritte: gesamtes Setup mit abgestimmtem Werkzeugwechsel/Längenbezug,Prüfung an Maschinen-Referenzprogramm,Taschen/Schlichten und weitere Planer prüfen,danach Kreisbögen/Zyklen. Keine pauschale Entfernung der Vorschau-Sperren.

Nativer Downloadtest: windows/tests/mach4-post.native.cjs,Windows-Host mit --port0,--smoke-report und frischem --data-dir,CDP über WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS. CPF_NATIVE_POST_DIR verweist auf dessen eigenen Hostordner und host.pid; optional CPF_NATIVE_POST_PORT(Standard9397). Niemals die Benutzerinstallation als Testziel verwenden.

Fortsetzung: [Setup-Ausgabe mit demselben Werkzeug](windows-mach4-setup-2026-12-05.md) auf dem Entwicklungszweig vorbereitet. Der Benutzer beurteilt den Einzelcode positiv; tatsächliche Steuerungsausführung bleibt ungeprüft.
