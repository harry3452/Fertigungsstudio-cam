# Oberes und unteres Rohteilaufmaß – 10.12.2026

[English](stock-z-allowance-2026-12-10.en.md)

Setup → Rohteil bietet getrennte Felder Aufmaß oben Z+ und Aufmaß unten Z−. Bei vorhandenem Modell: Rohteilhöhe = Bauteilhöhe + unten + oben; Bauteil-Z = unten. Beide Aufmaße sind unabhängig und dürfen null sein.

Maßänderungen behalten die Bauteil-Z-Lage. Änderungen in X/Y bzw. Zylinderdurchmesser zentrieren weiterhin nur in XY. Eine direkte Änderung der Rohteilhöhe verändert das verbleibende obere Aufmaß; sie setzt das Bauteil nicht mehr oben bündig. Der ausdrückliche Button In XY zentrieren · oben bündig setzt das obere Aufmaß weiterhin absichtlich auf null.

Planfräsen → Höhen → Automatisch aus Rohteil und Bauteil übernimmt nur das obere Aufmaß als Abtragstiefe. Eigener Wert bleibt verfügbar; alte manuelle Strategien bleiben manuell, bis Automatisch gewählt wird. Das untere Aufmaß ist Material unter dem Modell und wird nicht von oben abgefräst; zum Bearbeiten der Unterseite umspannen/neu ausrichten. Kein automatischer zweiter Aufspannungsplan.

Geprüft im isolierten Browser: Modellhöhe 8, oben 6, unten 2 → Rohteilhöhe 16; tatsächliche Rust-Planbahn endet bei Z10. Eingaben, Speichern/Wiederöffnen, Nullwerte, negative Werte, DE/EN, Zylinder und direkte Setup-Bedienung. Numerische Facing-/Zylindertests und Moduleinbettung/Syntax geprüft. Benutzerabnahme offen.

Privates Update: Programm schließen, entpacken, Update-starten.cmd. Keine automatische Installation, kein Upload. Alle vorherigen lokalen Korrekturen enthalten. Native Linux-Abnahme offen. Persönlicher NC-Export erhalten; nicht öffentlich weitergeben.
