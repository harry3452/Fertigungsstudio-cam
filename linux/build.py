#!/usr/bin/env python3
"""Build the Linux x86_64 distribution from one shared UI/CAD/Rust source tree."""
import argparse
import hashlib
from importlib import metadata
import json
from pathlib import Path
import platform
import shutil
import subprocess
import sys
import tarfile

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'linux'))
from updates import VERSION, digest

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    if platform.system() != 'Linux' or platform.machine() != 'x86_64':
        raise SystemExit('Build natively on Linux x86_64')
    import re
    shared_version = re.search(r"const VERSION='([^']+)'", (ROOT / 'windows/modules/distribution.js').read_text('utf-8')).group(1)
    if shared_version != VERSION:
        raise ValueError('Linux/Windows version mismatch; update both release versions')
    subprocess.run(['node', str(ROOT / 'windows/assert-public-ui.cjs')], check=True, cwd=ROOT)
    out = args.output.resolve()
    out.mkdir(parents=True, exist_ok=False)
    work, dist = out / 'work', out / 'dist'
    shared = out / 'shared'
    shared.mkdir()
    # Copy canonical files byte-for-byte; never maintain a second Linux UI.
    shutil.copytree(ROOT / 'windows', shared / 'ui', ignore=shutil.ignore_patterns('updates', 'installer', 'tests', 'spacemouse', 'drawing'))
    shutil.copytree(ROOT / 'prototype/modules', shared / 'shared_step', ignore=shutil.ignore_patterns('*.js', '*.cjs', '__pycache__'))
    shutil.copytree(ROOT / 'windows/drawing', shared / 'shared_drawing', ignore=shutil.ignore_patterns('__pycache__'))
    cam = shared / 'cam'
    cam.mkdir()
    shutil.copy2(ROOT / 'target/release/examples/preview_server', cam / 'preview_server')
    cmd = [sys.executable, '-m', 'PyInstaller', '--noconfirm', '--clean', '--onedir', '--name', 'CNCPathForgeStudio', '--distpath', str(dist), '--workpath', str(work), '--specpath', str(out), '--paths', str(ROOT / 'linux')]
    for name in ('ui', 'shared_step', 'shared_drawing', 'cam'):
        cmd += ['--add-data', str(shared / name) + ':' + name]
    for name in ('cadquery', 'OCP', 'vtkmodules', 'ezdxf'):
        cmd += ['--collect-all', name]
    cmd += ['--hidden-import', 'PySide6.QtWebEngineWidgets', '--hidden-import', 'PySide6.QtWebChannel', '--hidden-import', 'PySide6.QtNetwork', '--exclude-module', 'tkinter', str(ROOT / 'linux/app.py')]
    subprocess.run(cmd, check=True, cwd=ROOT)
    package = out / 'CNC-PathForge-Studio'
    shutil.move(dist / 'CNCPathForgeStudio', package)
    # Convert internal library links to regular files for strict archive extraction.
    for file in list(package.rglob('*')):
        if file.is_symlink():
            target = file.resolve(strict=True)
            if not target.is_file() or not target.is_relative_to(package.resolve()):
                raise ValueError('Unsupported bundle link: ' + str(file))
            content, mode = target.read_bytes(), target.stat().st_mode
            file.unlink()
            file.write_bytes(content)
            file.chmod(mode)
    shutil.copy2(ROOT / 'linux/install.sh', package / 'Installieren-Install.sh')
    (package / 'Installieren-Install.sh').chmod(0o755)
    for file in ('LICENSE', 'NOTICE'):
        shutil.copy2(ROOT / file, package / file)
    shutil.copy2(ROOT / 'linux/README.md', package / 'LIESMICH.md')
    shutil.copy2(ROOT / 'linux/README.en.md', package / 'README-FIRST.en.md')
    licenses = package / 'THIRD_PARTY'
    licenses.mkdir()
    lock = []
    for distribution in metadata.distributions():
        name = distribution.metadata['Name']
        lock.append({'name': name, 'version': distribution.version})
        for file in distribution.files or []:
            if any(part.lower() in ('licenses', 'license', 'copying') for part in file.parts) or file.name.lower().startswith(('license', 'copying', 'notice')):
                source = distribution.locate_file(file)
                if source.is_file():
                    dest = licenses / name / str(file).replace('..', '_')
                    dest.parent.mkdir(parents=True, exist_ok=True)
                    shutil.copy2(source, dest)
    shutil.copy2(ROOT / 'linux/THIRD-PARTY-NOTICES.md', licenses / 'README.md')
    source = package / 'Sources'
    source.mkdir()
    for name in ('linux', 'crates'):
        shutil.copytree(ROOT / name, source / name, ignore=shutil.ignore_patterns('__pycache__'))
    for name in ('Cargo.toml', 'Cargo.lock'):
        shutil.copy2(ROOT / name, source / name)
    revision = subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=ROOT, text=True).strip()
    info = {'version': VERSION, 'platform': 'linux-x86_64', 'sourceRevision': revision,
            'windowsBaseline': 'v0.3.10-preview.20261211',
            'uiSha256': digest(ROOT / 'windows/CNC-PathForge-Studio.html'),
            'backendSha256': digest(cam / 'preview_server'),
            'dependencies': sorted(lock, key=lambda x: x['name'].lower()),
            'minimumSystem': 'Ubuntu 24.04 x86_64 / glibc 2.39; X11 or Wayland, system graphics/audio libraries',
            'humanLinuxAcceptance': False, 'buildVariant': 'public-preview', 'machineUseAllowed': False, 'ncExportBlocked': True}
    (package / 'BUILD-INFO.json').write_text(json.dumps(info, indent=2) + '\n', encoding='utf-8')
    rows = [{'path': f.relative_to(package).as_posix(), 'bytes': f.stat().st_size, 'sha256': digest(f)} for f in sorted(package.rglob('*')) if f.is_file()]
    (package / 'PAYLOAD-MANIFEST.json').write_text(json.dumps(rows, indent=2) + '\n', encoding='utf-8')
    archive = out / 'CNC-PathForge-Studio-0.3.10-Linux-x86_64.tar.gz'
    with tarfile.open(archive, 'w:gz', compresslevel=5, dereference=True) as tar:
        tar.add(package, arcname='CNC-PathForge-Studio')
    (out / 'SHA256SUMS-Linux.txt').write_text(digest(archive) + '  ' + archive.name + '\n', encoding='utf-8')
    (out / 'BUILD-INFO-Linux.json').write_text(json.dumps(info, indent=2) + '\n', encoding='utf-8')
    print('Linux package: ' + str(archive))

if __name__ == '__main__':
    main()
