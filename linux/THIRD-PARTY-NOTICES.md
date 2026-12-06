# Third-party components / Drittanbieter

The Linux bundle retains package license files under this directory and the
application sources under Sources. The UI and CAM source are Apache-2.0.

- Qt for Python / Qt WebEngine (PySide6, Shiboken): LGPL-3.0/GPL/commercial,
  dynamically linked; bundled notices/licenses apply. Source and relinking:
  https://code.qt.io/cgit/pyside/pyside-setup.git/ and https://code.qt.io/cgit/qt/
- Open CASCADE via cadquery-ocp: LGPL-2.1 with OCCT exception;
  https://github.com/Open-Cascade-SAS/OCCT/tree/V7_9_3
- CadQuery: Apache-2.0, https://github.com/CadQuery/cadquery
- ezdxf: MIT, https://github.com/mozman/ezdxf
- VTK: BSD, https://gitlab.kitware.com/vtk/vtk
- Python: PSF; PyInstaller: GPL with bootloader distribution exception.
- NumPy/SciPy and remaining dependencies: bundled license texts and pinned
  package versions in BUILD-INFO.json apply.

No dependency is downloaded when the installed app starts. Linux packages are
built natively on Linux; the Windows EXE is never run through Wine.

Das Paket enthält Bibliotheken und Lizenztexte. Beim Programmstart werden
keine Abhängigkeiten nachgeladen; Windows-EXEs werden nicht über Wine gestartet.
