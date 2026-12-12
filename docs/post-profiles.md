# Postprozessoren · lokale Vorschau

[Ausgaberegeln und Beispiele](../windows/post-tools/README.de.md) · **Profil prüfen** testet ein Beispielsetup. Geänderte Regeln sind auf die Vorschau beschränkt.

**Einstellungen → Postprozessoren** öffnet die Bibliothek. Standardprofile bleiben erhalten. Kopien und letzte Auswahl werden auf diesem Rechner gespeichert. JSON enthält Einstellungen, keinen Programmcode. Programmstart und -ende erlauben ASCII-Kommentare. Die Steuerbefehle bleiben fest.

Unter **Postprozessor** die Steuerung und eine berechnete Bearbeitung oder das gesamte Setup wählen. Nach einem Profilwechsel die Vorschau neu erzeugen. Das Projekt behält seine Bearbeitungsparameter. Die Profilauswahl gilt projektübergreifend.

- Testprofile für Mach4, Mach3, LinuxCNC, EdingCNC, MASSO, Estlcam, GRBL 1.1, grblHAL, FluidNC und UCCNC.
- Reine Textentwürfe für WinPC-NC, FANUC 0i, SINUMERIK ISO, HEIDENHAIN TNC 640 DIN/ISO und Haas Mill. Automatische Werkzeugwechsel sind ebenfalls reine Entwürfe.
- Nur bereits freigegebene lineare XYZ-Bahnen für Fräsen und Bohren. Außer bei Mach4 sind manuelle Längen und 0 s Anlaufzeit erforderlich. Estlcam, WinPC-NC und TNC setzen einen einzigen extern abgestimmten Werkstückbezug voraus. Bei Estlcam mm, mm/min und Drehzahl extern prüfen.
- Drehen nutzt den separaten Mach4-Testpost. Weitere Drehprofile und Laser sind reserviert.

Die Prüfung vergleicht Bewegungen und Vorschübe nach Formatumwandlung. Sie ersetzt keinen Steuerungstest. Öffentliche Vorschau ohne NC-Export. Keine Maschinentests.

## Referenzen

[Mach3/4](https://www.machsupport.com/help-learning/product-manuals/) · [LinuxCNC](https://linuxcnc.org/docs/html/gcode/overview.html) · [EdingCNC](https://docs.edingcnc.com/language-standard) · [MASSO](https://docs.masso.com.au/supported-g-codes/) · [Estlcam](https://www.estlcam.de/steuerung_cnc_programme.php) · [GRBL](https://github.com/gnea/grbl/wiki/Grbl-v1.1-Commands) · [grblHAL](https://github.com/grblHAL/core) · [FluidNC](https://github.com/bdring/fluidnc-wiki-content/blob/main/features/grbl_compatibility.md) · [UCCNC](https://www.cncdrive.com/UCCNC/UCCNC_usersmanual.pdf) · [WinPC-NC](https://www.lewetz.de/files/download/hbfilou12tute.pdf#page=19) · [FANUC](https://cncedu.hu/wp-content/uploads/2020/10/Fanuc-0i-Mate-MDUsers-Manual.pdf) · [Siemens](https://cache.industry.siemens.com/dl/files/974/109759974/att_959772/v1/808D_ADV_ISO_dialects_op_man_0718_en-US.pdf) · [HEIDENHAIN](https://content.heidenhain.de/doku/tnc_guide/pdf_files/TNC640/34059x-05/diniso/892909-23.pdf) · [Haas](https://www.haascnc.com/content/dam/haascnc/en/service/reference/programming-workbooks/mill---programming-workbook.pdf)
