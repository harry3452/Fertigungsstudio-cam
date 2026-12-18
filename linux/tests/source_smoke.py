"""Fast native Qt validation before expensive freezing; same entry point/UI."""
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import time

def main():
    root = Path(__file__).resolve().parents[2]
    folder = Path(sys.argv[1]).resolve()
    folder.mkdir(parents=True, exist_ok=False)
    resources = folder / 'resources'
    (resources / 'ui').mkdir(parents=True)
    (resources / 'cam').mkdir()
    shutil.copy2(root / 'windows/CNC-PathForge-Studio.html', resources / 'ui/CNC-PathForge-Studio.html')
    shutil.copytree(root / 'windows/assets', resources / 'ui/assets')
    shutil.copytree(root / 'prototype/modules', resources / 'shared_step')
    shutil.copytree(root / 'windows/drawing', resources / 'shared_drawing')
    shutil.copy2(root / 'target/release/examples/preview_server', resources / 'cam/preview_server')
    report = folder / 'desktop.json'
    env = dict(os.environ, CPF_RESOURCES=str(resources), CPF_TEST_PROFILE=str(folder / 'profile'), CPF_SMOKE_MS='1500')
    try:
        process = subprocess.run([sys.executable, '-B', str(root / 'linux/app.py'), '--smoke', str(report)], env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, timeout=60)
    except subprocess.TimeoutExpired as error:
        print((error.stdout or b'').decode('utf-8', errors='replace') if isinstance(error.stdout, bytes) else error.stdout)
        raise
    print(process.stdout)
    assert process.returncode == 0, 'Source native desktop exit ' + str(process.returncode)
    data = json.loads(report.read_text())
    assert data['ui']['standardExportAvailable'], data
    assert data['ok'] and data['ui']['language'] == 'en' and data['ui']['platform'] == 'linux' and data.get('closeGuardDiscard'), data
    print('PASS native source Qt UI and close guard before freezing')

if __name__ == '__main__':
    main()
