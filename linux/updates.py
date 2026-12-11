"""Linux package selection, bounded download and per-user atomic activation."""
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import tarfile
import tempfile
import urllib.request
import uuid

REPO = 'harry3452/Fertigungsstudio-cam'
VERSION = '0.3.10-preview.20261211'
TAG = re.compile(r'^v(\d+)\.(\d+)\.(\d+)-linux-preview\.(\d{8})$')

def version(value):
    m = re.fullmatch(r'(\d+)\.(\d+)\.(\d+)-(?:linux-)?preview\.(\d{8})', value.removeprefix('v'))
    if not m:
        raise ValueError('Invalid version')
    return tuple(map(int, m.groups()))

def select(releases, current=VERSION):
    best, highest = None, version(current)
    for release in releases:
        tag = release.get('tag_name', '')
        if release.get('draft', True) or not TAG.fullmatch(tag) or version(tag) <= highest:
            continue
        numbers = TAG.fullmatch(tag).groups()
        name = f'CNC-PathForge-Studio-{".".join(numbers[:3])}-Linux-x86_64.tar.gz'
        url = f'https://github.com/{REPO}/releases/download/{tag}/{name}'
        for asset in release.get('assets', []):
            size, digest = asset.get('size'), asset.get('digest', '')
            if (asset.get('name') == name and asset.get('state') == 'uploaded'
                    and asset.get('browser_download_url') == url and isinstance(size, int)
                    and 0 < size <= 2_000_000_000 and re.fullmatch(r'sha256:[a-f0-9]{64}', digest)):
                best = {'version': tag[1:].replace('-linux-', '-'), 'url': url,
                        'size': size, 'sha256': digest[7:], 'notes': release.get('body', '')[:12000]}
                highest = version(tag)
    return best

class Redirects(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, url):
        allowed_url(url)
        return super().redirect_request(req, fp, code, msg, headers, url)

def allowed_url(url):
    from urllib.parse import urlsplit
    u = urlsplit(url)
    if (u.scheme != 'https' or u.hostname not in {'api.github.com', 'github.com', 'release-assets.githubusercontent.com', 'objects.githubusercontent.com'}
            or u.port not in (443, None) or u.username or u.password):
        raise ValueError('Unexpected update URL')

def open_url(url):
    allowed_url(url)
    return urllib.request.build_opener(Redirects()).open(urllib.request.Request(url, headers={'User-Agent': 'CNC-PathForge-Studio/' + VERSION, 'Accept': 'application/vnd.github+json'}), timeout=30)

def releases():
    with open_url('https://api.github.com/repos/' + REPO + '/releases?per_page=50') as response:
        data = response.read(8_000_001)
    if len(data) > 8_000_000:
        raise ValueError('Release response too large')
    return json.loads(data)

def digest(file):
    with open(file, 'rb') as stream:
        return hashlib.file_digest(stream, 'sha256').hexdigest()

def download(candidate, cache, progress):
    import time
    cache = Path(cache)
    cache.mkdir(parents=True, exist_ok=True)
    target = cache / ('update-' + uuid.uuid4().hex + '.tar.gz')
    start, count = time.monotonic(), 0
    try:
        with open_url(candidate['url']) as response, target.open('xb') as output:
            while block := response.read(131072):
                count += len(block)
                if count > candidate['size'] or time.monotonic() - start > 1800:
                    raise ValueError('Update download exceeds limit')
                output.write(block)
                progress(count * 100 // candidate['size'])
        if count != candidate['size'] or digest(target) != candidate['sha256']:
            raise ValueError('Update checksum/size mismatch')
        return target
    except BaseException:
        target.unlink(missing_ok=True)
        raise

def user_root():
    return Path(os.environ.get('XDG_DATA_HOME', str(Path.home() / '.local/share'))) / 'cnc-pathforge-studio'

def verify_payload(root):
    rows = json.loads((root / 'PAYLOAD-MANIFEST.json').read_text('utf-8'))
    if not rows or len(rows) > 50000:
        raise ValueError('Invalid payload manifest')
    expected = set()
    for row in rows:
        name = row['path']
        path = root / name
        if name in expected or Path(name).is_absolute() or '..' in Path(name).parts or path.is_symlink() or not path.is_file():
            raise ValueError('Invalid payload path')
        expected.add(name)
        if path.stat().st_size != row['bytes'] or digest(path) != row['sha256']:
            raise ValueError('Payload checksum mismatch: ' + name)
    actual = {f.relative_to(root).as_posix() for f in root.rglob('*') if f.is_file()}
    if actual != expected | {'PAYLOAD-MANIFEST.json'}:
        raise ValueError('Unexpected or missing payload files')
    return json.loads((root / 'BUILD-INFO.json').read_text('utf-8'))

def install_tree(source, base=None):
    source = Path(source).resolve()
    info = verify_payload(source)
    base = Path(base) if base else user_root()
    if base.is_symlink():
        raise ValueError('Installation root must not be a symlink')
    versions = base / 'versions'
    versions.mkdir(parents=True, exist_ok=True)
    identity = info['version'] + '-' + uuid.uuid4().hex[:12]
    target = versions / identity
    shutil.copytree(source, target, symlinks=False)
    verify_payload(target)
    link = base / ('current-' + uuid.uuid4().hex)
    link.symlink_to(target, target_is_directory=True)
    os.replace(link, base / 'current')
    return target

def install_archive(archive, expected_hash, base=None, expected_version=None):
    archive = Path(archive)
    if digest(archive) != expected_hash:
        raise ValueError('Update checksum mismatch')
    with tempfile.TemporaryDirectory(prefix='cpf-update-') as tmp:
        with tarfile.open(archive, 'r:gz') as package:
            members = package.getmembers()
            total, names = 0, set()
            for m in members:
                parts = Path(m.name).parts
                if not parts or Path(m.name).is_absolute() or '..' in parts or m.name in names or not (m.isfile() or m.isdir()):
                    raise ValueError('Unsafe archive member')
                total += m.size
                names.add(m.name)
                if total > 8_000_000_000 or len(names) > 50000:
                    raise ValueError('Archive exceeds limits')
            package.extractall(tmp, members=members, filter='data')
        source = Path(tmp) / 'CNC-PathForge-Studio'
        info = verify_payload(source)
        if expected_version and info['version'] != expected_version:
            raise ValueError('Unexpected update version')
        return install_tree(source, base)
