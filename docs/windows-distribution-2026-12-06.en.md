# Tester distribution and updates

[Deutsch](windows-distribution-2026-12-06.md)

Version 0.3.6-preview.20261206 contains current development including laser DXF and graphical tool selection. Complete Windows x64 package: extract and run Start-Setup.cmd. No earlier version is needed.

## Updates

The new installed application checks this project's public GitHub preview releases at startup and through Updates. Newer versions are indicated on the tile and status line. Download and install downloads the complete setup, checks size and GitHub's SHA-256 digest, invokes existing save/discard protection for unsaved work, closes the app and restarts it after successful installation. No GitHub account is needed for downloads. Network failures can be retried. No background installation without a click.

Older hosts need this complete package installed manually once. Closing the update window cancels automatic installation handoff; a downloaded package can subsequently be installed explicitly. Incomplete/invalid downloads are never executed. Only fixed project release URLs and known HTTPS redirect hosts are accepted, with no downgrades. The preview channel uses dated version tags; future releases must provide a matching standalone setup EXE asset. The old ZIP alone does not support automatic installation.

DesktopProfile containing libraries/preferences remains outside program files. Personal projects are not deleted. Updating is not a separate backup. Integrity checking trusts the project's GitHub account and is not a code signature; app and setup remain unsigned. Installation failures display a message with the log path.

## Bugs and ideas

Two tiles open prepared public GitHub forms. Version is prefilled; testers supply reproduction steps, results, screenshots and suggestions themselves. GitHub sign-in is required to submit. Projects, libraries and personal data are not sent automatically.

## Limitations

Development preview for testing, not machine-approved. The 26 experimental strategies remain excluded from NC output. Existing collision, five-axis, turning/laser and SpacePilot limitations remain. Automated checks and user testing are recorded separately.

Asset contract: [GitHub REST documentation](https://docs.github.com/en/rest/releases/assets).

## Verification status, 6 December 2026

29 numerical JS suites, 77 inline scripts/49 embedded modules, DE/EN browser flows, C# update policy and native GitHub channel checked. Actual download transport was tested using the known OCCT release source archive, including redirects, size and SHA-256; the archive was not executed. Native host loads current UI and STEP/DXF imports work. Save/discard protection and owned-service shutdown passed separate native tests.

An actual isolated upgrade from 0.3.5 to a 0.3.6 candidate passed: wrong digest blocked before changes, user-added project and separate profile marker retained, all 14919 installed files independently hash-checked. Final large-file verification was subsequently moved off the UI thread and the final host was checked natively again. The final installer was also installed in isolation; all 14920 payload files were independently hash-checked. Isolated mode suppresses automatic restart to avoid opening a normal user profile. Actual user installation remains untouched.

## Publication

[Version 0.3.6](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.6-preview.20261206) is public. All five assets verified against size/GitHub digest; setup and full ZIP accessible anonymously with HTTP200. Main contains current source and feedback forms. Normal user updater testing and clean-VM testing remain pending.
