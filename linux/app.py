#!/usr/bin/env python3
"""Linux entry point; CAD workers and installer also work without a display."""
import json
import os
from pathlib import Path
import subprocess
import sys
import time

sys.dont_write_bytecode = True

def resources():
    return Path(os.environ.get('CPF_RESOURCES', getattr(sys, '_MEIPASS', Path(__file__).resolve().parent.parent)))

def command():
    return [sys.executable] if getattr(sys, 'frozen', False) else [sys.executable, '-B', str(Path(__file__).resolve())]

def desktop_entry(target):
    from updates import user_root
    base = user_root()
    entry = Path(os.environ.get('XDG_DATA_HOME', str(Path.home() / '.local/share'))) / 'applications/cnc-pathforge-studio.desktop'
    entry.parent.mkdir(parents=True, exist_ok=True)
    exe = str(base / 'current/CNCPathForgeStudio')
    icon = str(base / 'current/_internal/ui/assets/icon.png')
    quote = lambda s: s.replace('\\', '\\\\').replace('"', '\\"').replace('`', '\\`').replace('$', '\\$').replace('%', '%%')
    entry.write_text('[Desktop Entry]\nType=Application\nName=CNC PathForge Studio\nExec="' + quote(exe) + '"\nIcon=' + icon + '\nTerminal=false\nCategories=Graphics;Engineering;\n', encoding='utf-8')
    print('Installed / Installiert: ' + str(target))


def main():
    if len(sys.argv) > 1 and sys.argv[1] == '--cad-worker':
        kind = sys.argv[2]
        if kind == 'step':
            sys.path.insert(0, str(resources() / 'shared_step'))
            from step_import import convert
            convert(*map(Path, sys.argv[3:]))
        elif kind == 'drawing':
            sys.path.insert(0, str(resources() / 'shared_drawing'))
            from drawing_cli import execute
            request, output = map(Path, sys.argv[3:])
            result = execute(json.loads(request.read_text('utf-8')))
            output.write_text(json.dumps(result, ensure_ascii=False, allow_nan=False), encoding='utf-8')
        else:
            raise ValueError('Unknown CAD worker')
        return 0
    if len(sys.argv) > 1 and sys.argv[1] == '--install-local':
        from updates import install_tree
        target = install_tree(Path(sys.argv[2]))
        desktop_entry(target)
        return 0
    if len(sys.argv) > 1 and sys.argv[1] == '--apply-update':
        from updates import install_archive
        archive, checksum, expected, parent = sys.argv[2:6]
        for _ in range(600):
            try:
                os.kill(int(parent), 0)
            except ProcessLookupError:
                break
            time.sleep(.1)
        else:
            raise RuntimeError('Application did not close; update cancelled')
        target = install_archive(archive, checksum, expected_version=expected)
        desktop_entry(target)
        env = dict(os.environ, PYINSTALLER_RESET_ENVIRONMENT='1')
        subprocess.Popen([str(target / 'CNCPathForgeStudio')], env=env, start_new_session=True)
        return 0
    from desktop import run
    return run()

if __name__ == '__main__':
    try:
        raise SystemExit(main())
    except Exception as error:
        print(str(error), file=sys.stderr)
        raise SystemExit(1)
