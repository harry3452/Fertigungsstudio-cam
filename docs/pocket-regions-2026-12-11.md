# Taschen: Großflächen vor Zwischenräumen – 11.12.2026

[English](pocket-regions-2026-12-11.en.md)

Benutzer bestätigt die Richtung der wachsenden Räumbahnen, beanstandet jedoch zahlreiche Leerfahrten: erst große Flächen, danach Zwischenräume. Benutzer akzeptiert die neue Reihenfolge vorläufig als brauchbaren Zwischenstand; weitere Verfeinerung bleibt möglich. Die lange Bahnberechnung bleibt als bekanntes Problem offen. Die Optimierung des gesamten Systems wird ausdrücklich auf die abschließende Projektphase verschoben.

Die Fronten werden nach freiem Werkzeugraum in breite Flächen und engere Restbereiche aufgeteilt. Eine Abhängigkeitsplanung hält ausschließlich tatsächlich vorher benötigte Schnitte fest. Erreichbare Großflächen haben Vorrang; ein schmaler Zugang wird nur vorgezogen, wenn eine noch offene Großfläche ihn benötigt. Anschließend folgen die übrigen Zwischenräume, zuletzt alle Randgänge. Innerhalb einer Phase werden Schnittlänge und Entfernung zur aktuellen Position gemeinsam gewichtet. Keine bloße globale Sortierung, die die Materialprüfung umgehen würde.

Die bisherigen Schnitt-, Flanken-, Geometrie- und Einstiegsprüfungen bleiben aktiv. Jede neu geordnete Teilbahn wird vor dem Post erneut gegen den vorherigen Abtrag geprüft. Helix, Rampe, senkrechter Einstieg und optionales Werkzeug-unten-halten bleiben erhalten. Die neue Auditversion v2 verlangt Neuberechnung alter Taschenbahnen vor NC-Ausgabe.

Messung am gleichen rechteckigen Ein-Insel-Test mit D8, ae3 und einer Tiefenlage: Rückzüge **31 → 3**. Summe aus Eilgangstrecke und geprüften Verbindungswegen **3118,7 → 2506,2 mm** (rund 20 % weniger). Die Verbindungswege allein steigen; daher prüft der Regressionstest die Gesamtsumme, damit Rückzüge nicht nur gegen längere Umwege getauscht werden. Das sind konkrete Testwerte, keine allgemeine Laufzeitgarantie. Bodenabdeckung und Materialprüfung werden unabhängig weiter geprüft.

57 numerische Suiten einschließlich Reihenfolge-/Leerwegregression; alle drei Einstiege mit/ohne Inseln, Manipulationsabwehr und bisherige Bodenstichproben. Reales Drei-Inseln-STEP, Hintergrundabbruch, M3/M4-Prüfung, gespeicherte Projekte und Materialabtrag im Browser geprüft. Gemeinsame Setup-/Schlichtprüfung ebenfalls durchgeführt. Benutzer bestätigt den Zwischenstand vorläufig; daraus folgt keine Maschinenfreigabe.

Privates Update: Programm schließen, entpacken, Update-starten.cmd ausführen und Taschenbahnen NEU BERECHNEN. Alle bisherigen lokalen Änderungen enthalten. Keine automatische Installation, kein GitHub-Upload. Öffentliche Vorschau unverändert 0.3.9. Gemeinsame Linux-UI; neue native Linux-Abnahme offen. Geometrie-/Raster-/Kollisionsgrenzen des [vorherigen Standes](pocket-fronts-2026-12-11.md) gelten weiter; keine Maschinenfreigabe.

Spätere Rückmeldung: Benutzer bestätigt Taschenfräsen ausdrücklich als gut. Lange Berechnung bleibt offen und ist für die abschließende Systemoptimierung vorgemerkt.
