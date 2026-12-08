# Öffentliche und persönliche Oberflächen-Builds

[English](ui-build-variants-2026-12-08.en.md)

Der kanonische öffentliche Quellcode bleibt exportgesperrt. Die persönliche Entwicklerversion behält Fräs-/Dreh-.nc-Export und eine zweisprachige Kennzeichnung als private Version. Beide Varianten verwenden dieselbe Berechnung, Geometrie, Simulation und Projektlogik; keine zweite unabhängige Oberfläche. Eine Transformation beim Paketbau stellt nur im ausdrücklich gewählten Entwicklerartefakt die geprüften Exportfunktionen und direkten Post-APIs wieder her. Kein Laufzeitschalter und keine Bestätigung entsperrt die öffentliche Variante. Bei unerwartetem Quelltext bricht der Variantenbau ab.

Bau: node windows/build-ui-variant.cjs --public|--developer --output DATEI. Kanonische Oberfläche überschreiben wird abgewiesen. Public-Modus liefert exakt deren Bytes; normaler Windows-/Linux-Paketbau nutzt weiterhin die kanonische Datei. Quellen unter private-developer niemals für öffentliche Releases verwenden. Entwicklerpaket ist keine Maschinenfreigabe.

Persönliches Paket: windows/updates/private-developer-2026-12-08; HTML-SHA256 e5f5c80ac12b9516685268f2287215cb8ff0afa81936c0b44f2b2a7243cdae41. Externe Tester erhalten stattdessen preview-lock-2026-12-08. Updater prüfen den Ausgangsstand und sichern die bisherige Oberfläche. Benutzerinstallation unverändert. Persönliche Tests nutzen Entwicklerpakete; der öffentliche Updatekanal installiert gesperrte öffentliche Builds.

Variantenprüfung: öffentliche Bytegleichheit, Abbruch bei Quelltextabweichung, mathematische Tests beider direkten Posts sowie Syntax aller eingebetteten Skripte bestanden. Isolierter Browser: tatsächliche .nc-Ausgabe Fräsen/Drehen, Verwerfen veralteter Ausgabe, Projektwerte, Simulation und DE/EN-Kennzeichnung bestanden. Nachweis milling-regions-browser-1796750521085. Keine Maschinen- oder native Linux-Abnahme. Benutzertest und Veröffentlichung offen.

Updaterprüfung an synthetischen Installationen bestanden: Sicherung, Wiederholung, erhaltene Benutzerdatei, Ablehnung falscher Ausgangsdatei und Paketmanipulation; Windows/PowerShell und POSIX/Git Bash. Bericht private-developer-update-check-1796750471222. Keine native Linux- oder native WebView-Abnahme behauptet.
