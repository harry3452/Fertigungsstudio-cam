"""Protocol and update tests that do not need Qt or CAD native libraries."""
import hashlib
import http.client
import json
from pathlib import Path
import sys
import tarfile
import tempfile
import unittest
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from bridge import Bridge
import updates

class Protocol(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        root = Path(self.tmp.name)
        (root / 'ui').mkdir()
        (root / 'ui/CNC-PathForge-Studio.html').write_text('<html><body>shared</body></html>', encoding='utf-8')
        self.server = Bridge(root, 1, [], port=0).start()

    def tearDown(self):
        self.server.stop()
        self.tmp.cleanup()

    def request(self, method, route, body=b'', **extra):
        connection = http.client.HTTPConnection('127.0.0.1', self.server.server_port, timeout=5)
        headers = {'Origin': self.server.origin, 'Content-Type': 'application/x-fertigungsstudio', **extra}
        try:
            connection.request(method, route, body, headers)
            result = connection.getresponse()
            return result.status, result.read()
        finally:
            connection.close()

    def test_exact_page_and_activation(self):
        status, body = self.request('GET', '/')
        self.assertEqual(status, 200)
        self.assertIn(b'<body>shared</body>', body)
        self.assertIn(b'FertigungsstudioCamWorkbench', body)

    def test_origin_host_and_routes(self):
        self.assertEqual(self.request('POST', '/api/cancel', Origin='https://invalid.example')[0], 403)
        self.assertEqual(self.request('GET', '/', Host='evil.example')[0], 403)
        self.assertEqual(self.request('GET', '/../secret')[0], 404)
        self.assertEqual(self.request('POST', '/api/unknown')[0], 404)

    def test_size_and_type(self):
        self.assertEqual(self.request('POST', '/api/facing', b'x' * 1025)[0], 413)
        self.assertEqual(self.request('POST', '/api/poly-contour', b'x' * 65537)[0], 413)
        self.assertEqual(self.request('POST', '/api/step-convert', b'abc')[0], 403)

class Update(unittest.TestCase):
    def release(self, tag='v0.3.8-linux-preview.20261207'):
        name = 'CNC-PathForge-Studio-0.3.8-Linux-x86_64.tar.gz'
        return {'tag_name': tag, 'draft': False, 'assets': [{'name': name, 'state': 'uploaded', 'size': 100, 'digest': 'sha256:' + 'a' * 64, 'browser_download_url': 'https://github.com/' + updates.REPO + '/releases/download/' + tag + '/' + name}]}

    def test_selection_is_linux_only(self):
        good = self.release()
        self.assertEqual(updates.select([good], '0.3.7-preview.20261206')['version'], '0.3.8-preview.20261207')
        self.assertIsNone(updates.select([self.release('v0.3.8-preview.20261207')], '0.3.7-preview.20261206'))
        self.assertIsNone(updates.select([good], '0.3.8-preview.20261207'))
        for key, value in [('digest', ''), ('browser_download_url', 'http://example.com/a'), ('size', 0), ('name', 'malicious.exe')]:
            bad = self.release()
            bad['assets'][0][key] = value
            self.assertIsNone(updates.select([bad], '0.3.7-preview.20261206'))
        good['draft'] = True
        self.assertIsNone(updates.select([good], '0.3.7-preview.20261206'))

    def test_url_restrictions(self):
        for url in ['http://github.com/file', 'https://github.com.evil/file', 'https://user@github.com/file', 'https://github.com:444/file']:
            with self.assertRaises(ValueError):
                updates.allowed_url(url)

    def payload(self, folder, marker):
        folder.mkdir()
        (folder / 'CNCPathForgeStudio').write_text(marker)
        (folder / 'BUILD-INFO.json').write_text(json.dumps({'version': updates.VERSION, 'platform': 'linux-x86_64'}))
        rows = [{'path': f.name, 'bytes': f.stat().st_size, 'sha256': updates.digest(f)} for f in folder.iterdir()]
        (folder / 'PAYLOAD-MANIFEST.json').write_text(json.dumps(rows))

    @unittest.skipIf(sys.platform == 'win32', 'Linux atomic symlink activation')
    def test_upgrade_preserves_profile_and_previous_version(self):
        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            source, base = tmp / 'source', tmp / 'installation'
            self.payload(source, 'old')
            old = updates.install_tree(source, base)
            (base / 'profile').mkdir()
            (base / 'profile/user.json').write_text('keep')
            source2 = tmp / 'source2'
            self.payload(source2, 'new')
            new = updates.install_tree(source2, base)
            self.assertEqual((base / 'current').resolve(), new)
            self.assertEqual((base / 'profile/user.json').read_text(), 'keep')
            self.assertEqual((old / 'CNCPathForgeStudio').read_text(), 'old')
            self.assertEqual((new / 'CNCPathForgeStudio').read_text(), 'new')

    def test_archive_rejects_traversal_links_and_wrong_hash(self):
        import io
        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            for name, symlink in [('../escape', False), ('CNC-PathForge-Studio/link', True)]:
                archive = tmp / 'bad.tar.gz'
                with tarfile.open(archive, 'w:gz') as tar:
                    info = tarfile.TarInfo(name)
                    if symlink:
                        info.type = tarfile.SYMTYPE
                        info.linkname = '/tmp/outside'
                        tar.addfile(info)
                    else:
                        info.size = 3
                        tar.addfile(info, io.BytesIO(b'bad'))
                with self.assertRaises(ValueError):
                    updates.install_archive(archive, updates.digest(archive), tmp / 'base')
                with self.assertRaises(ValueError):
                    updates.install_archive(archive, 'a' * 64, tmp / 'base')
            self.assertFalse((tmp / 'escape').exists())

if __name__ == '__main__':
    unittest.main()
