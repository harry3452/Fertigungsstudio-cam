# Lokales DXF-zu-Volumen-Testupdate

[English](windows-dxf-3d-2026-12-04.en.md)

Datei → Aus DXF erstellen oeffnet die linke Leiste. Geometrie-Layer, Einheiten und konstante Dicke waehlen; Vorschau im Hauptfenster mit normaler Mausbedienung. Nach Kontrolle der Abmessungen/Durchbrueche bestaetigen und einen echten STEP-BRep-Koerper uebernehmen. Abbrechen laesst das vorhandene Projekt unveraendert. Das Ergebnis wird normal als STEP im Projekt gespeichert; noch keine editierbare DXF-Extrusionshistorie.

Das gemeinsame lokale ZIP enthaelt eine portable Python/CadQuery/ezdxf-Komponente; Benutzer muessen weder Python installieren noch Pakete herunterladen. Keine KI oder externen Dienste. Nur ein Teil mit konstanter Dicke und Durchbruechen, keine Taschen/Sackloecher/PDF/Fotos oder Bemaßungsauswertung. Vorherige Taschen-/Material-/Kameratest-Aenderungen sind enthalten und bleiben bis zum Benutzertest offen.

Windows-Nachweise: 8 echte Geometrie-/STEP-Ruecklesetests, 3 Anfrageprotokolltests und isolierter Browser mit echter Bruecke, CAD-Helper und STEP-Konverter. Geprueft: Vorschau, unveraendertes Projekt vor Uebernehmen, normale Modellnavigation, Abbrechen, Uebernahme 80×50×5 mm einschliesslich Original-STEP/CAD-Topologie und Abweisung fremder Origins. Bildschirmdarstellung geprueft. Updater prueft Paket und bereitgestellte Dateien, bekannte Vorgaenger-Pruefsummen und sichert HTML/Bruecke/Komponentenordner mit Ruecksicherung. Benutzerinstallation bei diesen Pruefungen unveraendert.

Quellen, Bauanleitung und Grenzen: [drawing module](../windows/drawing/README.md). Test in der installierten Benutzeranwendung offen.

Zusaetzliche Regression bestanden: bisheriger STEP-Dateiimport und englische DXF-Einstellleiste.

HTML SHA256 db673133f54fa9885b0fb028c488d36ac7684a0ba72b7b6a9910de01b74d1d51. 9784 payload files; 1136437157 bytes unpacked.

Fertiges Paket: 330067684 bytes, SHA256 `c431daa8dde6f119194b3870187100dc2344a642aa57c9aeeca9e8f1331dab69`. Vollstaendiges isoliertes Update, eingebaute portable Komponente und erzwungene Ruecksicherung bestanden.
