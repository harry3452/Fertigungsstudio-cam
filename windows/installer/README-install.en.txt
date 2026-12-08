PUBLIC PREVIEW: No machine tests. Milling/turning NC export is locked. Calculation and simulation remain available.

﻿CNC PathForge Studio - Windows 10/11 x64 - development preview

Run the Setup EXE and select installer language and destination.
Launch from the Start menu or optional desktop shortcut.
An existing WebView2 Runtime is reused. If missing, setup installs it from
the complete bundled Microsoft offline installer.
No separate Rust, Python or development environment installation is needed.

Choose the UI language under Settings > Language.
Private libraries and projects are not bundled. The browser profile under
LocalAppData/Fertigungsstudio CAM/DesktopProfile is retained on uninstall.
Back up your project files separately. The app uses loopback port 47632;
only one normal application window can run at a time.

This is a development preview. Previously documented provisional Z/picking
behavior and incomplete features remain tracked in the GitHub project.
No approved NC export or machine-safety validation is claimed.

Sources, tasks and documentation:
https://github.com/harry3452/Fertigungsstudio-cam
Build provenance: BUILD-INFO.json. Licenses: LICENSE, NOTICE, THIRD_PARTY.

Updates: use the Updates tile. Report a bug or Idea / improvement opens a GitHub form; sign in to submit. Existing older versions need this full installer once.
