# Public preview 0.3.10

[Deutsch](release-0.3.10-2026-12-11.md)

Released11 December 2026 for Windows 10/11 x64 and Linux Ubuntu24.04 x86_64/glibc2.39. Contains pocket/island improvements, checked links, contour ramps/tabs/chains, STEP heights/floors/chamfer protection, persistence fixes, unified editors, diagnostics and hover menus.

Both packages embed identical canonical public UI bytes. NC export remains locked, no setting unlocks it. Private developer packages and user profiles are excluded.

Automated checks passed: 64 numerical JS suites,10 C# updater checks, native Qt source/frozen desktop, CAM/STEP/DXF and7 Linux protocol/update tests. Windows native staging/fresh-install UI, public lock, English, CAM/STEP/DXF, actual0.3.9→0.3.10 helper upgrade, all 10741 installed payload-file hashes, rejection of wrong hashes, retained project/profile markers and uninstall preservation. A first installed smoke run collided with a parallel staging test mutex; serial retry passed unchanged binaries. Actual user installation hashes are unchanged.

Public assets: sizes/digests and small downloaded metadata/checksum files independently verified; both main-package URLs return HEAD200. Unmodified0.3.9 update clients select the correct platform-specific0.3.10 package with matching SHA256 and size.

[Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.10-preview.20261211) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.10-linux-preview.20261211)

Build source: 652bb7101e70ef8d11f6b576362be586ec3db309; UI SHA256 7b1e68a35967c68346fafd523dd0b5878dd0c8c875d78fa69a3314cb88fb728a. Linux build48868661632 / publisher48869758128.

User confirmation covers hover menus and described milling previews. Complete user-project save/reopen and broad human hardware acceptance remain pending. No machine approval; limited collision checking, finer simulation and faster path generation remain open. Unsigned preview.
