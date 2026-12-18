"""Exercise the frozen native Linux desktop, shared UI and actual CAD workers."""
import base64
import http.client
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import time
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from updates import verify_payload, digest, install_tree


def main():
    package, state = map(lambda f: Path(f).resolve(), sys.argv[1:])
    state.mkdir(parents=True, exist_ok=False)
    info = verify_payload(package)
    canonical = Path(__file__).resolve().parents[2] / 'windows/CNC-PathForge-Studio.html'
    assert digest(canonical) == info['uiSha256'] == digest(package / '_internal/ui/CNC-PathForge-Studio.html')
    installed = install_tree(package, state / 'managed')
    env = dict(os.environ, CPF_TEST_PROFILE=str(state / 'profile'), CPF_SMOKE_MS='50000', PYINSTALLER_RESET_ENVIRONMENT='1')
    report = state / 'desktop.json'
    with (state / 'desktop.log').open('w') as log:
        child = subprocess.Popen([str(installed / 'CNCPathForgeStudio'), '--smoke', str(report)], env=env, stdout=log, stderr=log)
        try:
            for _ in range(120):
                if report.is_file() or child.poll() is not None:
                    break
                time.sleep(.5)
            assert report.is_file(), 'Native desktop did not report readiness; see desktop.log'
            data = json.loads(report.read_text())
            assert data['ui']['standardExportAvailable'], data
            assert data['ok'], data
            origin = data['ui']['origin']
            from urllib.parse import urlsplit
            port = urlsplit(origin).port
            def request(route, body, kind='application/x-fertigungsstudio', foreign=False):
                connection = http.client.HTTPConnection('127.0.0.1', port, timeout=60)
                try:
                    connection.request('POST', route, body, {'Content-Type': kind, 'Origin': 'https://invalid.example' if foreign else origin})
                    response = connection.getresponse()
                    result = response.read()
                    assert response.status == (403 if foreign else 200), (route, response.status, result[:500])
                    return None if foreign else json.loads(result)
                finally:
                    connection.close()
            facing = request('/api/facing', b'20 10 5 2.5 6 1 3')
            assert len(facing['moves']) == 60
            # Generate an analytic STEP box inside the controlled CI process.
            import cadquery as cq
            import ezdxf
            step = state / 'sample.step'
            cq.exporters.export(cq.Workplane('XY').box(20, 10, 5), str(step))
            model = request('/api/step-convert', step.read_bytes(), 'application/x-fertigungsstudio-step')
            assert model['format'] == 'stl' and model['topology'] and model['byteLength'] > 134
            drawing = state / 'sample.dxf'
            doc = ezdxf.new('R2010')
            doc.units = 4
            doc.modelspace().add_lwpolyline([(0, 0), (20, 0), (20, 10), (0, 10)], close=True)
            doc.modelspace().add_circle((10, 5), 2)
            doc.saveas(drawing)
            encoded = base64.b64encode(drawing.read_bytes()).decode()
            inspection = request('/api/drawing-convert', json.dumps({'action': 'inspect', 'base64': encoded}).encode())
            assert '0' in inspection['layers']
            solid = request('/api/drawing-convert', json.dumps({'action': 'build', 'base64': encoded, 'layer': '0', 'thickness': 3, 'assumeMm': False}).encode())
            assert solid['format'] == 'step' and solid['holes'] == 1 and solid['size'] == [20.0, 10.0, 3.0]
            laser = request('/api/drawing-convert', json.dumps({'action': 'laser', 'base64': encoded, 'assumeMm': False, 'tolerance': .02}).encode())
            assert laser['drawing']
            request('/api/facing', b'1', foreign=True)
            assert child.wait(timeout=70) == 0, 'Native close guard / shutdown failed'
            assert json.loads(report.read_text()).get('closeGuardDiscard'), 'Discard close guard not exercised'
            try:
                connection = http.client.HTTPConnection('127.0.0.1', port, timeout=1)
                connection.request('GET', '/')
            except OSError:
                pass
            else:
                raise AssertionError('Owned UI service still listening after close')
            verify_payload(installed)
            for folder in ('shared_step', 'shared_drawing'):
                assert not list((installed / '_internal' / folder).rglob('__pycache__'))
            result = {'ok': True, 'sameUiBytesAsWindows': True, 'nativeLinuxQt': True, 'camFacing': True, 'stepTopology': True, 'dxfSolidWithHole': True, 'laserDxf': True, 'foreignOriginRejected': True, 'closeGuardSyntheticDiscard': True, 'servicesStop': True, 'payloadImmutableAfterImports': True, 'humanLinuxAcceptance': False, 'standardExportAvailable': True}
            (state / 'verification.json').write_text(json.dumps(result, indent=2))
            print('PASS frozen Linux desktop, exact Windows UI, CAM, STEP topology, DXF solid/laser, close guard, immutable payload and service shutdown')
        except BaseException:
            log.flush()
            print((state / 'desktop.log').read_text(errors='replace')[-16000:])
            raise
        finally:
            if child.poll() is None:
                child.terminate()
                try:
                    child.wait(timeout=10)
                except subprocess.TimeoutExpired:
                    child.kill()
                    child.wait()

if __name__ == '__main__':
    main()
