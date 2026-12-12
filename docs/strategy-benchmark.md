# Berechnungszeiten · 13.12.2026

Windows, Node v24.22.1, lokale Bahnplanung im Vergleich zu 00701f1. Import, Darstellung und NC-Ausgabe sind ausgenommen. Die SHA-256-Prüfsummen der vollständigen Ergebnisse stimmen in allen neun Fällen überein.

| Fall | Bewegungen | Vorher (ms) | Nachher (ms) |
|---|---:|---:|---:|
| pocket-0 | 3840 | 1573 | 508 |
| pocket-1 | 4962 | 1002 | 514 |
| 3d-parallel | 3483 | 134 | 87 |
| 3d-cross | 6951 | 270 | 144 |
| 3d-radial | 8853 | 376 | 191 |
| 3d-spiral | 3370 | 153 | 88 |
| 3d-rough | 315 | 152 | 48 |
| adaptive | 5335 | 19 | 20 |
| STEP 3 | 14584 | 15372 | 7049 |

Die acht synthetischen Fälle laufen mit `node windows/tests/strategy-benchmark.cjs`. Angegeben ist der Median aus drei Durchläufen nach einem Aufwärmlauf. Die Differenz von 1 ms beim adaptiven Schruppen ist nicht aussagekräftig. STEP 3 ist ein zusätzlicher Einzellauf je Version mit der lokalen Tasche aus PathForge_25D_V2.step mit drei Inseln, Ø8 mm, 3 mm seitlicher Zustellung und zwei Tiefenlagen à 4 mm. Für Wiederholungen CPF_STEP_POCKET_JSON auf die lokale JSON-Datei mit den Eingabedaten der Taschenberechnung setzen.

In Edge brauchte der Hintergrundprozess bei gleichzeitig laufenden Tests rund 15 s für 14.584 Bewegungen. Diese Zeit ist getrennt von den Node-Messungen zu betrachten. Für den vollständigen Bedienablauf fehlte die Verbindung zum Rust-Server. Bei einem engen synthetischen Zwischenraum scheitert die Eingriffsprüfung weiterhin und meldet die XY-Position. Keine Linux- oder Maschinentests.
