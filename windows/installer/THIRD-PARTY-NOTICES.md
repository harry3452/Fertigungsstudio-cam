# Bundled components and sources

Project application and desktop-host source: Apache-2.0, see LICENSE and NOTICE.
Microsoft WebView2 SDK 1.0.4370.26: accompanying LICENSE.txt and NOTICE.txt in WebView2/.
Microsoft WebView2 Evergreen Runtime: the original Microsoft-signed standalone installer is included in Setup and invoked only when missing. Microsoft distribution terms apply.
Python 3.11: accompanying Python license in STEP/.
OCP / cadquery-ocp 7.9.3.1.1: Apache-2.0, accompanying OCP license in STEP/; https://github.com/CadQuery/OCP.
Open CASCADE Technology 7.9.3: LGPL-2.1 with the OCCT exception, license/exception in STEP/. Exact upstream source archive is published next to the installer: OCCT-7.9.3-source.tar.gz. https://github.com/Open-Cascade-SAS/OCCT/tree/V7_9_3.
VTK 9.6.2: BSD-3-Clause, see VTK-Copyright.txt; https://github.com/Kitware/VTK/tree/v9.6.2.
NumPy 2.4.6 and its wheel's bundled libraries: complete available wheel notices in NumPy/ and original package metadata; https://numpy.org.
PyInstaller bootloader 6.22.3: GPL with the distribution exception, see PyInstaller-COPYING.txt; https://github.com/pyinstaller/pyinstaller/tree/v6.22.3.
The Python dependency snapshot is retained in STEP/PYTHON-DEPENDENCIES.txt. Not every listed build dependency is part of the frozen executable.

The legacy CAM and frozen STEP executables are pinned binary inputs. This release adds reproducible packaging and a source-built desktop host; it does not claim that those legacy executables were rebuilt from their full source chain. Runtime provenance remains tracked in issue #24.
No customer models, user browser profiles, local libraries or credentials are included.

The optional DXF-to-solid runtime in tools/drawing uses embedded Python 3.13.11, CadQuery 2.8.0, ezdxf 1.4.4 and pinned dependencies listed in tools/drawing/requirements-lock.txt. Python LICENSE.txt and package dist-info licenses/notices are retained inside that runtime. It includes a second OCP/OCCT and VTK dependency set; the same OCCT 7.9.3 source archive accompanies this release. See windows/drawing/ for project helper source and build instructions.
