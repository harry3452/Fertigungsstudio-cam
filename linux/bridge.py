"""Loopback bridge shared by the Linux desktop and integration tests. Apache-2.0."""
import base64
import http.client
import json
from pathlib import Path
import subprocess
import tempfile
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

CAM_ROUTES = {'/api/facing', '/api/contour', '/api/poly-contour', '/api/pocket', '/api/drilling', '/api/cancel'}
ACTIVATION = '''<script>(function(){const w=globalThis.FertigungsstudioCamWorkbench;if(!w)return;w.connect(function(kind){const s=globalThis.FertigungsstudioStudio;if(!s)return;const op=s.project().operations.find(o=>o.kind===kind);const b=op&&Array.from(document.querySelectorAll('[data-op-id]')).find(x=>Number(x.dataset.opId)===op.id);if(b)b.click();});})();</script>'''

class Bridge(ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = False

    def __init__(self, resources, backend_port, worker_command, port=47632):
        self.resources = Path(resources)
        self.backend_port = backend_port
        self.worker_command = worker_command
        self.cad_lock = threading.BoundedSemaphore(1)
        super().__init__(('127.0.0.1', port), Handler)
        self.origin = 'http://127.0.0.1:' + str(self.server_port)

    def start(self):
        self.thread = threading.Thread(target=self.serve_forever, daemon=True)
        self.thread.start()
        return self

    def stop(self):
        self.shutdown()
        self.server_close()
        self.thread.join(timeout=5)

class Handler(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'

    def log_message(self, *_):
        pass

    def reply(self, status, data, kind='text/plain; charset=utf-8'):
        if isinstance(data, str):
            data = data.encode('utf-8')
        self.send_response(status)
        for k, v in [('Content-Type', kind), ('Content-Length', str(len(data))),
                     ('Cache-Control', 'no-store'), ('X-Content-Type-Options', 'nosniff'),
                     ('Connection', 'close')]:
            self.send_header(k, v)
        self.end_headers()
        self.wfile.write(data)
        self.close_connection = True

    def valid_host(self):
        return self.headers.get_all('Host') == [self.server.origin.removeprefix('http://')]

    def do_GET(self):
        if not self.valid_host():
            return self.reply(403, 'InvalidHost')
        if self.path != '/':
            return self.reply(404, 'NotFound')
        html = (self.server.resources / 'ui/CNC-PathForge-Studio.html').read_text('utf-8')
        return self.reply(200, html.replace('</html>', ACTIVATION + '</html>'), 'text/html; charset=utf-8')

    def do_POST(self):
        self.connection.settimeout(15)
        route = self.path
        if route not in CAM_ROUTES | {'/api/step-convert', '/api/drawing-convert'}:
            return self.reply(404, 'NotFound')
        expected = 'application/x-fertigungsstudio-step' if route == '/api/step-convert' else 'application/x-fertigungsstudio'
        if (not self.valid_host() or self.headers.get_all('Origin') != [self.server.origin]
                or self.headers.get_all('Content-Type') != [expected]):
            return self.reply(403, 'SameOriginRequired')
        limit = 11_000_000 if route == '/api/drawing-convert' else 8_000_000 if route == '/api/step-convert' else 65536 if route == '/api/poly-contour' else 1024
        sizes = self.headers.get_all('Content-Length') or []
        if len(sizes) != 1 or not sizes[0].isdigit() or self.headers.get('Transfer-Encoding'):
            return self.reply(400, 'InvalidContentLength')
        length = int(sizes[0])
        if not 0 <= length <= limit:
            return self.reply(413, 'RequestBodyTooLarge')
        try:
            body = self.rfile.read(length)
            if len(body) != length:
                return self.reply(400, 'IncompleteBody')
            if route in CAM_ROUTES:
                conn = http.client.HTTPConnection('127.0.0.1', self.server.backend_port, timeout=30)
                try:
                    conn.request('POST', route, body, {'Content-Type': expected, 'Origin': 'http://127.0.0.1:' + str(self.server.backend_port)})
                    response = conn.getresponse()
                    result = response.read(32_000_001)
                    if len(result) > 32_000_000:
                        raise ValueError('CAM response too large')
                    return self.reply(response.status, result, response.getheader('Content-Type', 'text/plain'))
                finally:
                    conn.close()
            if not self.server.cad_lock.acquire(blocking=False):
                return self.reply(409, 'CAD component busy / CAD-Komponente belegt')
            try:
                with tempfile.TemporaryDirectory(prefix='cpf-cad-') as tmp:
                    tmp = Path(tmp)
                    source, output = tmp / 'input.step', tmp / 'response.json'
                    if route == '/api/step-convert':
                        source.write_bytes(body)
                        stl, topology = tmp / 'preview.stl', tmp / 'topology.json'
                        command = self.server.worker_command + ['step', str(source), str(stl), str(topology)]
                    else:
                        source = tmp / 'request.json'
                        source.write_bytes(body)
                        command = self.server.worker_command + ['drawing', str(source), str(output)]
                    process = subprocess.run(command, capture_output=True, timeout=45, check=False)
                    if process.returncode:
                        raise ValueError(process.stderr.decode('utf-8', errors='replace')[-500:])
                    if route == '/api/step-convert':
                        if not 134 <= stl.stat().st_size <= 8_000_000 or not 100 <= topology.stat().st_size <= 4_000_000:
                            raise ValueError('STEP response exceeds limits')
                        result = json.dumps({'format': 'stl', 'byteLength': stl.stat().st_size,
                            'base64': base64.b64encode(stl.read_bytes()).decode('ascii'),
                            'topology': json.loads(topology.read_text('utf-8'))}, allow_nan=False).encode()
                    else:
                        if not 0 < output.stat().st_size <= 11_000_000:
                            raise ValueError('Drawing response exceeds limits')
                        result = output.read_bytes()
                    return self.reply(200, result, 'application/json; charset=utf-8')
            finally:
                self.server.cad_lock.release()
        except subprocess.TimeoutExpired:
            return self.reply(422, 'CAD timeout 45 seconds / CAD-Zeitlimit 45 Sekunden')
        except (ValueError, OSError, http.client.HTTPException) as error:
            return self.reply(422, str(error)[:500])
