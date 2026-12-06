# Korrektur Drehwerkzeug-Geometrieeingaben

[English](windows-turn-geometry-2026-12-06.en.md)

Benutzer bestätigt Fräservorschau, meldet beim Drehen Änderungen nur bei Länge. Vorige Drehvorschau verwendete angenommene Maße und gedeckelte Plattengrößen in Bildschirmpixeln. Ersetzt durch optionale turnGeometry-Felder insertIC, insertThickness, headLength, headWidth, shankHeight, insertOffset und hand. Werte steuern tatsächliche SVG-Pfade und bleiben mit Werkzeug/Projekt gespeichert. Radius/Einstellwinkel ändern Plattenpfad; Dicke hat sichtbare Seitenfläche.

Code wählt nur ISO-Grundform, keine automatische Ziffernentschlüsselung. Fehlende Maße behalten ausdrücklich bezeichneten schematischen Rückfall; kein Hersteller-CAD, Passungsnachweis oder Kollisionsmodell. Schaft/Kopf sind vereinfachte parametrische Körper, keine beliebig eingegebene Kontur. Fräser-/Bohrerzweig unverändert.

Browser prüft tatsächliche Pfadänderung für Schaftbreite, Kopflänge/-breite, Schafthöhe, Plattengröße/-dicke, Versatz, Winkel und Radius; Speichern und unveränderte Bibliothek vor Speichern. Voller Fräser-CAM-/Simulations-/NC- und Profilspeicherablauf erneut bestanden. Numerische Geometrietests und Paket-/Backupprüfung bestanden. Benutzer mit Drehdarstellung weiterhin unzufrieden; auf Wunsch vorerst zurückgestellt. Öffentlicher Installer bleibt0.3.6.
