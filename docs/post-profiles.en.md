# Post processors · local preview

[Profile rules and examples](../windows/post-tools/README.md) · Use **Check profile** to test a detached setup. Modified rules are preview-only.

Open **Settings → Post processors**. Editing a preset creates a copy. Copies and the most recent selection are local to this computer. JSON contains settings only. Start and end fields accept ASCII comments. Control commands remain fixed.

Under **Post processor**, select the controller and a calculated operation or the whole setup. Regenerate after switching profiles. Project files retain operation parameters. The selected profile applies across projects.

- Test profiles for Mach4, Mach3, LinuxCNC, EdingCNC, MASSO, Estlcam, GRBL 1.1, grblHAL, FluidNC and UCCNC.
- Text drafts only for WinPC-NC, FANUC 0i, SINUMERIK ISO, HEIDENHAIN TNC 640 DIN/ISO and Haas Mill. Automatic tool changes are drafts only.
- Existing validated linear XYZ milling and drilling paths only. Outside Mach4 use manual tool length and zero spin-up delay. Estlcam, WinPC-NC and TNC assume a single externally matched work origin. For Estlcam verify mm, mm/min and spindle speed externally.
- Turning uses the separate Mach4 test post. Additional turning profiles and laser are reserved.

Replay compares movements and feeds after formatting. Controller compatibility remains unverified. Public preview locks NC export. No machine tests.

## References

[Mach3/4](https://www.machsupport.com/help-learning/product-manuals/) · [LinuxCNC](https://linuxcnc.org/docs/html/gcode/overview.html) · [EdingCNC](https://docs.edingcnc.com/language-standard) · [MASSO](https://docs.masso.com.au/supported-g-codes/) · [Estlcam](https://www.estlcam.de/steuerung_cnc_programme.php) · [GRBL](https://github.com/gnea/grbl/wiki/Grbl-v1.1-Commands) · [grblHAL](https://github.com/grblHAL/core) · [FluidNC](https://github.com/bdring/fluidnc-wiki-content/blob/main/features/grbl_compatibility.md) · [UCCNC](https://www.cncdrive.com/UCCNC/UCCNC_usersmanual.pdf) · [WinPC-NC](https://www.lewetz.de/files/download/hbfilou12tute.pdf#page=19) · [FANUC](https://cncedu.hu/wp-content/uploads/2020/10/Fanuc-0i-Mate-MDUsers-Manual.pdf) · [Siemens](https://cache.industry.siemens.com/dl/files/974/109759974/att_959772/v1/808D_ADV_ISO_dialects_op_man_0718_en-US.pdf) · [HEIDENHAIN](https://content.heidenhain.de/doku/tnc_guide/pdf_files/TNC640/34059x-05/diniso/892909-23.pdf) · [Haas](https://www.haascnc.com/content/dam/haascnc/en/service/reference/programming-workbooks/mill---programming-workbook.pdf)
