"""Qt WebEngine host for the exact canonical Windows HTML. Apache-2.0."""
import json
import os
from pathlib import Path
import queue
import selectors
import subprocess
import sys
import threading
import uuid
from PySide6.QtCore import QFile, QIODevice, QLockFile, QObject, QStandardPaths, QTimer, QUrl, Signal, Slot
from PySide6.QtGui import QDesktopServices, QIcon
from PySide6.QtWidgets import QApplication, QFileDialog, QMainWindow, QMessageBox
from PySide6.QtWebChannel import QWebChannel
from PySide6.QtWebEngineCore import QWebEnginePage, QWebEngineProfile, QWebEngineScript
from PySide6.QtWebEngineWidgets import QWebEngineView
from app import resources, command
from bridge import Bridge
import updates

SHIM = r'''
(function(){
 const listeners=new Set(),pending=[];let transport=null;
 globalThis.chrome=globalThis.chrome||{};
 chrome.webview={postMessage(m){if(transport)transport.postMessage(JSON.stringify(m));else pending.push(m);},addEventListener(k,f){if(k==='message')listeners.add(f);},removeEventListener(k,f){if(k==='message')listeners.delete(f);}};
 globalThis.CPFDesktopProtocol=1;globalThis.CPFDesktopUpdates=1;globalThis.CPFDesktopPlatform='linux';globalThis.CPFInstalledVersion=__CPF_VERSION__;
 new QWebChannel(qt.webChannelTransport,function(channel){transport=channel.objects.pathforge;transport.message.connect(function(text){const e={data:JSON.parse(text)};for(const listener of listeners)listener(e);});for(const m of pending)transport.postMessage(JSON.stringify(m));pending.length=0;});
})();
'''.replace('__CPF_VERSION__', json.dumps(updates.VERSION))

class Page(QWebEnginePage):
    def __init__(self, profile, origin, parent):
        super().__init__(profile, parent)
        self.origin = origin

    def acceptNavigationRequest(self, url, kind, main):
        if url.toString() == self.origin + '/' or url.toString() == 'about:blank':
            return True
        if main and url.scheme() in ('https', 'http'):
            QDesktopServices.openUrl(url)
        return False

class Native(QObject):
    message = Signal(str)
    work_result = Signal(object)

    def __init__(self, window):
        super().__init__(window)
        self.window, self.busy, self.candidate, self.archive = window, False, None, None
        self.work_result.connect(self.result)

    def emit(self, data):
        self.message.emit(json.dumps(data, ensure_ascii=False))

    def state(self, name, **extra):
        self.emit(dict(type='cpf-update-state', state=name, current=updates.VERSION, **(self.candidate or {}), **extra))

    @Slot(str)
    def postMessage(self, text):
        if self.window.page.url().toString() != self.window.bridge.origin + '/' or len(text) > 100_001_000:
            return
        try:
            m = json.loads(text)
            if self.window.smoke:
                print('SMOKE_NATIVE ' + str(m.get('type')), flush=True)
            if self.window.smoke and m.get('type') == 'cpf-smoke-discarded':
                self.window.smoke_discarded = True
                return
            if m.get('type') in ('cpf-close-result', 'cpf-update-close-result'):
                if self.window.close_pending and m.get('token') == self.window.close_token:
                    self.window.close_pending = False
                    if m.get('allow') is True:
                        if self.window.update_requested:
                            self.window.launch_update()
                        if self.window.smoke:
                            report = Path(self.window.smoke)
                            data = json.loads(report.read_text('utf-8'))
                            data['closeGuardDiscard'] = self.window.smoke_discarded
                            report.write_text(json.dumps(data), encoding='utf-8')
                        self.window.close_approved = True
                        self.window.close()
                    else:
                        self.window.update_requested = False
                        if self.archive:
                            self.state('ready')
                return
            if m.get('type') == 'cpf-save-project':
                content = m.get('content')
                if not isinstance(content, str) or len(content) > 100_000_000:
                    raise ValueError('Invalid project')
                name = Path(str(m.get('name', 'project.fscam'))).name
                target, _ = QFileDialog.getSaveFileName(self.window, 'Save project / Projekt speichern', str(Path.home() / name), 'CNC PathForge project (*.fscam)')
                error, ok = None, False
                if target:
                    path = Path(target)
                    tmp = path.with_name(path.name + '.' + uuid.uuid4().hex + '.tmp')
                    try:
                        tmp.write_text(content, encoding='utf-8')
                        os.replace(tmp, path)
                        ok = True
                    except OSError as e:
                        error = str(e)
                    finally:
                        tmp.unlink(missing_ok=True)
                self.emit(dict(type='cpf-save-result', requestId=m.get('requestId'), ok=ok, error=error))
                return
            action = m.get('type')
            if action == 'cpf-update-install':
                if self.busy or not self.archive or not self.candidate:
                    return
                if self.window.smoke:
                    raise ValueError('Installation disabled in smoke mode')
                if updates.digest(self.archive) != self.candidate['sha256']:
                    raise ValueError('Update checksum mismatch')
                self.window.update_requested = True
                self.window.close()
                return
            if action not in ('cpf-update-check', 'cpf-update-download') or self.busy:
                return
            self.busy = True
            self.state('checking' if action == 'cpf-update-check' else 'downloading')
            threading.Thread(target=self.worker, args=(action,), daemon=True).start()
        except Exception as e:
            self.state('error', error=str(e)[:500])

    def worker(self, action):
        try:
            if action == 'cpf-update-check':
                candidate = updates.select(updates.releases())
                self.work_result.emit(('checked', candidate))
            else:
                if not self.candidate:
                    raise ValueError('Check for updates first')
                cache = Path(QStandardPaths.writableLocation(QStandardPaths.CacheLocation)) / 'updates'
                last = [-1]
                def progress(percent):
                    if percent != last[0]:
                        last[0] = percent
                        self.work_result.emit(('progress', percent))
                archive = updates.download(self.candidate, cache, progress)
                self.work_result.emit(('downloaded', archive))
        except Exception as e:
            self.work_result.emit(('error', str(e)[:500]))

    @Slot(object)
    def result(self, result):
        kind, data = result
        if kind == 'progress':
            self.state('downloading', percent=data)
            return
        self.busy = False
        if kind == 'checked':
            self.candidate, self.archive = data, None
            self.state('available' if data else 'current')
        elif kind == 'downloaded':
            self.archive = data
            self.state('ready')
        else:
            self.state('error', error=data)

class Window(QMainWindow):
    def __init__(self, smoke=None):
        super().__init__()
        self.smoke, self.close_approved, self.close_pending = smoke, False, False
        self.update_requested, self.close_token = False, None
        self.smoke_discarded = False
        backend = resources() / 'cam/preview_server'
        self.backend = subprocess.Popen([str(backend), '--ephemeral'], stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
        selector = selectors.DefaultSelector()
        selector.register(self.backend.stdout, selectors.EVENT_READ)
        if not selector.select(15):
            self.backend.kill()
            raise RuntimeError('CAM startup timeout')
        line = self.backend.stdout.readline().strip()
        selector.close()
        import re
        match = re.fullmatch(r'Fertigungsstudio local preview: http://127\.0\.0\.1:(\d+)/', line)
        if not match:
            self.backend.kill()
            raise RuntimeError('CAM service did not supply its loopback address: ' + line)
        try:
            self.bridge = Bridge(resources(), int(match[1]), command() + ['--cad-worker'], port=0 if smoke else 47632).start()
        except BaseException:
            self.backend.terminate()
            self.backend.wait(timeout=5)
            raise
        self.setWindowTitle('CNC PathForge Studio')
        self.resize(1440, 900)
        icon = resources() / 'ui/assets/icon.png'
        if icon.is_file():
            self.setWindowIcon(QIcon(str(icon)))
        self.view = QWebEngineView(self)
        self.setCentralWidget(self.view)
        self.profile = QWebEngineProfile('pathforge-linux', self)
        data = Path(os.environ.get('CPF_TEST_PROFILE', str(updates.user_root() / 'profile')))
        data.mkdir(parents=True, exist_ok=True)
        self.profile.setPersistentStoragePath(str(data / 'storage'))
        self.profile.setCachePath(str(data / 'cache'))
        self.profile.downloadRequested.connect(self.download)
        self.page = Page(self.profile, self.bridge.origin, self.view)
        self.view.setPage(self.page)
        self.native = Native(self)
        self.channel = QWebChannel(self.page)
        self.channel.registerObject('pathforge', self.native)
        self.page.setWebChannel(self.channel)
        source = QFile(':/qtwebchannel/qwebchannel.js')
        if not source.open(QIODevice.ReadOnly):
            raise RuntimeError('Qt WebChannel runtime missing')
        script = QWebEngineScript()
        script.setName('PathForge native bridge')
        script.setInjectionPoint(QWebEngineScript.DocumentCreation)
        script.setWorldId(QWebEngineScript.MainWorld)
        script.setRunsOnSubFrames(False)
        script.setSourceCode(bytes(source.readAll()).decode('utf-8') + '\n' + SHIM)
        source.close()
        self.page.scripts().insert(script)
        self.page.newWindowRequested.connect(lambda request: QDesktopServices.openUrl(request.requestedUrl()) if request.requestedUrl().scheme() == 'https' else None)
        self.page.windowCloseRequested.connect(self.close)
        self.page.loadFinished.connect(self.loaded)
        self.page.setUrl(QUrl(self.bridge.origin + '/'))
        self.smoke_tries = 0

    def loaded(self, ok):
        if not ok:
            self.fail('UI load failed')
        elif self.smoke:
            QTimer.singleShot(500, self.smoke_check)

    def smoke_check(self):
        self.smoke_tries += 1
        source = """(()=>{if(!globalThis.FertigungsstudioLifecycle||!globalThis.CPFDistribution)return null;FertigungsstudioI18n.setLanguage('en');return JSON.stringify({title:document.title,language:document.documentElement.lang,projectFormat:FertigungsstudioProjectCodec.VERSION,toolpaths:!!globalThis.FertigungsstudioProjectToolpaths,simulation:!!globalThis.FertigungsstudioOperationSimulation,drawing:!!globalThis.FertigungsstudioDrawing,editor:!!globalThis.CamToolBodyPreview,desktopProtocol:CPFDesktopProtocol,platform:CPFDesktopPlatform,version:CPFInstalledVersion,standardExportAvailable:(()=>{const p=globalThis.CPFPreviewSafety;return p?.exportBlocked===false&&p.machineUseAllowed===false&&!!document.getElementById('cpfPreviewSafetyBanner')&&!!globalThis.CNCPathForgeMach4Post?.generateSetup&&!!globalThis.CPFTurningPost?.generate})(),origin:location.origin});})()"""
        def result(data):
            if isinstance(data, str) and data:
                try:
                    data = json.loads(data)
                except ValueError:
                    data = None
            if not data and self.smoke_tries < 30:
                QTimer.singleShot(500, self.smoke_check)
                return
            if not data or data.get('version') != updates.VERSION or not data.get('standardExportAvailable') or data.get('language') != 'en' or not all(data.get(k) for k in ('toolpaths', 'simulation', 'drawing')):
                self.fail('UI smoke failed: ' + str(data))
                return
            self.view.grab().save(str(Path(self.smoke).with_suffix('.png')))
            Path(self.smoke).write_text(json.dumps(dict(ok=True, ui=data, backendPid=self.backend.pid)), encoding='utf-8')
            print('PATHFORGE_SMOKE ' + self.bridge.origin, flush=True)
            QTimer.singleShot(int(os.environ.get('CPF_SMOKE_MS', '30000')), self.smoke_close)
        self.page.runJavaScript(source, result)

    def smoke_close(self):
        # Only synthetic isolated test sessions may automatically discard.
        assert self.smoke and os.environ.get('CPF_TEST_PROFILE')
        self.page.runJavaScript("FertigungsstudioStudio.project().name='Synthetic Linux smoke';const id=setInterval(()=>{const b=document.querySelector('#cpf-project-question [data-choice=discard]');if(b){clearInterval(id);chrome.webview.postMessage({type:'cpf-smoke-discarded'});b.click();}},100);")
        QTimer.singleShot(100, self.close)

    def fail(self, message):
        if self.smoke:
            Path(self.smoke).write_text(json.dumps(dict(ok=False, error=message)), encoding='utf-8')
            QApplication.exit(1)
        else:
            QMessageBox.critical(self, 'CNC PathForge Studio', message)
            self.close_approved = True
            self.close()

    def download(self, item):
        if item.url().scheme() not in ('blob', 'http') or (item.url().scheme() == 'http' and not item.url().toString().startswith(self.bridge.origin + '/')):
            item.cancel()
            return
        target, _ = QFileDialog.getSaveFileName(self, 'Save file / Datei speichern', str(Path.home() / Path(item.suggestedFileName()).name))
        if target:
            item.setDownloadDirectory(str(Path(target).parent))
            item.setDownloadFileName(Path(target).name)
            item.accept()
        else:
            item.cancel()

    def launch_update(self):
        cache = Path(QStandardPaths.writableLocation(QStandardPaths.CacheLocation))
        cache.mkdir(parents=True, exist_ok=True)
        log = open(cache / 'update-install.log', 'ab')
        subprocess.Popen(command() + ['--apply-update', str(self.native.archive), self.native.candidate['sha256'], self.native.candidate['version'], str(os.getpid())], stdin=subprocess.DEVNULL, stdout=log, stderr=log, start_new_session=True, env=dict(os.environ, PYINSTALLER_RESET_ENVIRONMENT='1'))
        log.close()

    def closeEvent(self, event):
        if self.close_approved:
            event.accept()
            return
        event.ignore()
        if self.close_pending:
            return
        self.close_pending, self.close_token = True, uuid.uuid4().hex
        kind = 'cpf-update-close-result' if self.update_requested else 'cpf-close-result'
        script = """(async()=>{const allow=await globalThis.FertigungsstudioLifecycle?.requestClose();chrome.webview.postMessage({type:%s,token:%s,allow:allow===true});})()""" % (json.dumps(kind), json.dumps(self.close_token))
        self.page.runJavaScript(script)

    def close_timeout(self):
        if self.close_pending:
            self.close_pending = False
            self.update_requested = False
            self.native.state('error', error='Close protection timed out / Speicherschutz antwortet nicht')

    def stop(self):
        self.bridge.stop()
        self.backend.terminate()
        try:
            self.backend.wait(timeout=5)
        except subprocess.TimeoutExpired:
            self.backend.kill()
            self.backend.wait(timeout=5)
        self.view.setPage(QWebEnginePage(self.view))
        self.page.deleteLater()
        self.profile.deleteLater()

def run():
    app = QApplication(sys.argv)
    app.setApplicationName('CNC PathForge Studio')
    app.setOrganizationName('PathForge')
    smoke = sys.argv[sys.argv.index('--smoke') + 1] if '--smoke' in sys.argv else None
    if smoke and not os.environ.get('CPF_TEST_PROFILE'):
        raise ValueError('Smoke tests require an isolated CPF_TEST_PROFILE')
    lock = None
    if not smoke:
        folder = updates.user_root()
        folder.mkdir(parents=True, exist_ok=True)
        lock = QLockFile(str(folder / 'desktop.lock'))
        if not lock.tryLock(0):
            QMessageBox.information(None, 'CNC PathForge Studio', 'PathForge is already running / PathForge läuft bereits.')
            return 1
    window = Window(smoke)
    app.aboutToQuit.connect(window.stop)
    window.show()
    return app.exec()
