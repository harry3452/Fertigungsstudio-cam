# Windows-Test: glattere CAD-Darstellung (29.11.2026)

[Deutsch](windows-cad-darstellung-2026-11-29.md) · [English](windows-cad-darstellung-2026-11-29.en.md)

## Anwenderprüfung

Der Anwender hat das Update `CNC-PathForge-Studio-Glatte-CAD-Darstellung-Update.zip` in der installierten Windows-Version getestet und die Darstellung mit „viel besser“ bewertet. **Bestätigt ist die sichtbare Verbesserung der Modellanzeige**, nicht eine vollständige Funktions- oder Genauigkeitsprüfung.

## Version und Quellcode

- Neue vollständige Windows-HTML: [`windows/CNC-PathForge-Studio.html`](../windows/CNC-PathForge-Studio.html).
- HTML-SHA-256: `7d8b2c70502d408df991a9eca407c35889d7840f6f8cd87293b2f750a68400bb`.
- Git-Blob-SHA-1: `59f40ff6521b7b37b19aa9a4718bd299f1318c19`.
- Vorheriger Stand: SHA-256 `a85637c18bdf83c333857e1e04b2713fca7265576d9dc811782a76022a650213`.
- Vollständiger Windows-HTML-Quellcode wurde nach Nutzerbestätigung auf `main` synchronisiert; Assets liegen weiterhin unter `windows/assets/`.

## Änderungen der Modellvorschau

- GPU-gestützte, tiefengeprüfte 3D-Oberflächendarstellung statt ausgedünnter Dreiecksvorschau.
- Glattere Beleuchtung auf gekrümmten Oberflächen bei Erhalt scharfer Bauteilkanten.
- Verdeckte STEP-/B-Rep-Kanten sollen nicht mehr durch Vorderflächen sichtbar sein.
- Rohteilumrandung, Werkstücknullpunktanzeige (G54–G59) und Konturauswahl bleiben als Funktionen vorgesehen.
- Modellgeometrie und Werkzeugbahnberechnung werden von der Darstellungsänderung nicht absichtlich verändert.

## Noch nicht bestätigt

- Zuverlässigkeit der Konturauswahl nach dem Darstellungswechsel.
- Korrekte Behandlung verdeckter Kanten in komplexeren STEP-Modellen.
- Gleiches Verhalten für alle STL- und STEP-Geometrien, insbesondere bei sehr großen Modellen.
- Überprüfung der Präzision und Unversehrtheit der Werkzeugbahnen nach diesem Update.
- Funktionsfähigkeit des vollständigen Windows-Installationspakets aus einem frischen GitHub-Checkout.

Die glatte Schattierung kann die Wahrnehmung verbessern, **erhöht aber nicht die geometrische Auflösung einer STL-Datei**. Keine Kollisionsprüfung und keine Maschinenfreigabe.

## Installation der getesteten Updateversion

Die Windows-Testpakete werden separat entpackt. `Update-CNC-PathForge.cmd` erkennt die vorhandene Installation automatisch, überprüft die Ausgangsversion und erstellt vor dem Austausch eine Sicherung. Kein manueller Installationsordner notwendig.
