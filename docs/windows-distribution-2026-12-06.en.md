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
