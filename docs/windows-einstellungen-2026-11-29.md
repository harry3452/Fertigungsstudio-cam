# Programmeinstellungen - 29.11.2026

[Deutsch](windows-einstellungen-2026-11-29.md) · [English](windows-einstellungen-2026-11-29.en.md)

Status: Implementiert, automatisiert geprüft und am 29.11.2026 vom Anwender in der installierten Version als funktionierend bestätigt.

Die obere Kachelleiste enthält nach Post den neuen Eintrag Einstellungen. Der eigene modale Dialog bietet Hell/Dunkel/Windows-Design, Akzentfarbe, Oberflächengröße (90/100/110/125 Prozent), normale/kompakte Kacheln und die Breite des Bearbeitungsbaums. Speichern übernimmt die Auswahl und persistiert sie unter cpf-program-settings-v1 in localStorage. Abbrechen verändert nichts. Standardwerte werden erst durch Speichern übernommen. Die bisherigen Design-Schnellschalter bleiben synchronisiert.

Editierbare Quelle: windows/modules/program-settings.js; das Modul ist vollständig in windows/CNC-PathForge-Studio.html eingebettet. Darstellungseinstellungen ändern keine Werkzeuge, Halter oder Bearbeitungsparameter. Die Windows-Designwahl reagiert auf Änderungen des vom Browser gemeldeten Systemdesigns. Vergrößerung nutzt CSS-Zoom für Bedienleisten, Baum und Dialoge; das Modell wird nicht skaliert.

Update: windows/updates/einstellungen-2026-11-29. Der Updater akzeptiert den bestätigten Halterstand (HTML SHA-256 6f7ef15bf4c5016235d0f434d4c267092735723d485c6c0ed712b50098613163), prüft die Nutzdatei und sichert vor dem Austausch. Neue HTML SHA-256: bf860b8626fe8393db9b2784a83d23673d14964792867325bd2a6f123913a357.

Prüfung: 32 ausführbare Inline-Skripte syntaktisch gültig. Isolierter Edge-Test: Kachel öffnet Dialog, alle Optionen wirken, Bearbeitungsdaten unverändert, Abbrechen verwirft Eingaben, Neustartpersistenz, Standardwerte erst nach Speichern, Systemdesign und bestehende Schnellschalter. Keine unbehandelten JS-Fehler. Updater an einer Kopie inklusive Sicherung und wiederholtem Aufruf geprüft. Die installierte Anwendung wurde nicht ersetzt.

Benutzerbestätigung am 29.11.2026: „ok funktioniert“. Der Anwender hat das Einstellungen-Update in seiner installierten Version erfolgreich getestet. Ein gesondertes Einzelprotokoll zu jeder Option wurde nicht gemeldet. Die Bestätigung betrifft die Programmeinstellungen. Quellcode und Update-HTML bleiben gegenüber dem getesteten Paket unverändert.

Der automatisierte Bedienungstest ist unter windows/tests/program-settings.browser.cjs versioniert. Er benötigt Node.js mit eingebautem WebSocket und einen isolierten Chromium-/Edge-Testbrowser mit Debug-Port 9340. Ausschließlich ein separates Testprofil verwenden; der Test verändert Programmeinstellungen und schließt seinen Testbrowser. Screenshots werden im temporären Verzeichnis gespeichert.
