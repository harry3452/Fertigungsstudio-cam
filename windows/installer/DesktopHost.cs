// CNC PathForge Studio desktop host, Apache-2.0. No machine connection.
using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Threading.Tasks;
using System.Web.Script.Serialization;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
[assembly: System.Reflection.AssemblyTitle("CNC PathForge Studio")]
[assembly: System.Reflection.AssemblyProduct("CNC PathForge Studio")]
[assembly: System.Reflection.AssemblyVersion("0.3.10.0")]
[assembly: System.Reflection.AssemblyFileVersion("2026.12.6.1")]
namespace PathForge {
internal sealed class Desktop : Form {
    private readonly WebView2 web = new WebView2();
    private readonly string root = FindRoot();
    private static string FindRoot() {
        string here=AppDomain.CurrentDomain.BaseDirectory;
        if(Directory.Exists(Path.Combine(here,"Quellcode")))return here;
        string parent=Path.GetFullPath(Path.Combine(here,".."));
        return Directory.Exists(Path.Combine(parent,"Quellcode"))?parent:here;
    }
    private readonly string data, smoke, ready;
    private readonly int requestedPort, smokeDuration;
    private Process backend, bridge;
    private bool closing, readyHandled, closeApproved, closePending;
    private string closeToken;
    private int port;
    private bool updateBusy; private UpdateCandidate updateCandidate; private string updateFile;
    private readonly JavaScriptSerializer json = new JavaScriptSerializer { MaxJsonLength=160000000 };
    private static string Arg(string[] args, string name, string fallback) {
        for (int i=0;i<args.Length-1;i++) if(args[i]==name) return args[i+1];
        return fallback;
    }
    private static string Q(string value) { return "\"" + value.Replace("\"", "") + "\""; }
    [STAThread] private static int Main(string[] args) {
        Application.EnableVisualStyles(); Application.SetCompatibleTextRenderingDefault(false);
        try { bool created; using(var mutex=new System.Threading.Mutex(true,"Local\\CNCPathForgeStudio."+Arg(args,"--port","47632"),out created)) { if(!created) { MessageBox.Show("CNC PathForge Studio is already running. / CNC PathForge Studio laeuft bereits."); return 0; } try { using (var app = new Desktop(args)) Application.Run(app); } finally { mutex.ReleaseMutex(); } } return Environment.ExitCode; }
        catch(Exception ex) { MessageBox.Show(ex.Message, "CNC PathForge Studio", MessageBoxButtons.OK, MessageBoxIcon.Error); return 1; }
    }
    private Desktop(string[] args) {
        smoke = Arg(args,"--smoke-report",null);
        smokeDuration=Math.Max(5000,Math.Min(180000,int.Parse(Arg(args,"--smoke-ms","30000"))));
        data = Path.GetFullPath(Arg(args,"--data-dir",Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"Fertigungsstudio CAM","DesktopProfile")));
        requestedPort = int.Parse(Arg(args,"--port","47632"));
        if(requestedPort<0 || requestedPort>65535) throw new ArgumentOutOfRangeException("port");
        ready = Path.Combine(Path.GetTempPath(),"pathforge-"+Guid.NewGuid().ToString("N")+".ready");
        Text="CNC PathForge Studio"; MinimumSize=new Size(850,600); WindowState=FormWindowState.Maximized;
        BackColor=Color.FromArgb(8,26,43); StartPosition=FormStartPosition.CenterScreen;
        string icon=Path.Combine(root,"Quellcode","PathForge-Assets","CNC-PathForge-Studio.ico");
        if(File.Exists(icon)) Icon=new Icon(icon);
        web.Dock=DockStyle.Fill; web.DefaultBackgroundColor=BackColor; Controls.Add(web);
        if(smoke!=null) { ShowInTaskbar=false; Opacity=0; WindowState=FormWindowState.Minimized; }
        Shown+=async delegate { await StartApp(); };
        FormClosing+=OnClosing;
        FormClosed+=delegate { StopServices(); };
    }
    private Process StartOwned(string file,string arguments) {
        var info=new ProcessStartInfo(file,arguments); info.WorkingDirectory=root;
        info.UseShellExecute=false; info.CreateNoWindow=true;
        info.RedirectStandardOutput=true; info.RedirectStandardError=true;
        var process=new Process(); process.StartInfo=info;
        if(!process.Start()) throw new IOException("Could not start / Start fehlgeschlagen: "+Path.GetFileName(file));
        process.StandardError.ReadToEndAsync(); return process;
    }
    private async Task StartApp() {
        try {
            string html=Path.Combine(root,"Quellcode","fertigungsstudio-oberflaeche.html");
            if(!File.Exists(html)) throw new FileNotFoundException("Application files missing. Reinstall / Programmdateien fehlen. Bitte neu installieren.",html);
            string converter=Path.Combine(root,"tools","step","fst-step-import.exe");
            if(!File.Exists(converter)) throw new FileNotFoundException("STEP component missing / STEP-Komponente fehlt.",converter);
            var probe=new TcpListener(IPAddress.Loopback,requestedPort);
            try { probe.Start(); port=((IPEndPoint)probe.LocalEndpoint).Port; }
            catch(SocketException) { throw new IOException("Another application is using port 47632. Close the other CNC PathForge/Fertigungsstudio window first. / Bitte das andere Programmfenster schliessen."); }
            finally { probe.Stop(); }
            backend=StartOwned(Path.Combine(root,"preview_server.exe"),"--ephemeral");
            var lineTask=backend.StandardOutput.ReadLineAsync();
            if(await Task.WhenAny(lineTask,Task.Delay(15000))!=lineTask) throw new TimeoutException("CAM service startup timed out / CAM-Dienst antwortet nicht.");
            string line=await lineTask;
            const string prefix="Fertigungsstudio local preview: "; Uri uri;
            if(line==null || !line.StartsWith(prefix) || !Uri.TryCreate(line.Substring(prefix.Length),UriKind.Absolute,out uri) || uri.Host!="127.0.0.1")
                throw new IOException("CAM service did not provide its loopback address / CAM-Dienst konnte nicht starten.");
            bridge=StartOwned(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.System),"WindowsPowerShell","v1.0","powershell.exe"),
                "-NoProfile -ExecutionPolicy Bypass -File "+Q(Path.Combine(root,"Serve-Fertigungsstudio-UI.ps1"))+" -Port "+port+" -TargetPort "+uri.Port+" -ReadyFile "+Q(ready));
            for(int i=0;i<100 && !File.Exists(ready);i++) { if(bridge.HasExited) throw new IOException("UI bridge failed / Oberflaechendienst fehlgeschlagen."); await Task.Delay(150); }
            if(!File.Exists(ready)) throw new TimeoutException("UI bridge startup timed out / Oberflaechendienst antwortet nicht.");
            Directory.CreateDirectory(data);
            var environment=await CoreWebView2Environment.CreateAsync(null,data,null);
            await web.EnsureCoreWebView2Async(environment);
            web.CoreWebView2.Settings.IsStatusBarEnabled=false;
            await web.CoreWebView2.AddScriptToExecuteOnDocumentCreatedAsync("globalThis.CPFDesktopProtocol=1;globalThis.CPFDesktopUpdates=1;globalThis.CPFInstalledVersion="+json.Serialize(Updates.Current)+";");
            web.CoreWebView2.WindowCloseRequested+=delegate { BeginInvoke(new Action(Close)); };
            web.CoreWebView2.WebMessageReceived+=OnMessage;
            web.CoreWebView2.NewWindowRequested+=delegate(object sender, CoreWebView2NewWindowRequestedEventArgs e) {
                e.Handled=true; Uri target; if(Uri.TryCreate(e.Uri,UriKind.Absolute,out target) && (target.Scheme=="https"||target.Scheme=="http"))
                    Process.Start(new ProcessStartInfo(target.AbsoluteUri){UseShellExecute=true});
            };
            web.CoreWebView2.NavigationStarting+=delegate(object sender,CoreWebView2NavigationStartingEventArgs e) {
                Uri target; if(Uri.TryCreate(e.Uri,UriKind.Absolute,out target) && target.Scheme=="http" && target.Host=="127.0.0.1" && target.Port==port) return;
                if(e.Uri=="about:blank") return; e.Cancel=true;
                if(Uri.TryCreate(e.Uri,UriKind.Absolute,out target) && target.Scheme=="https") Process.Start(new ProcessStartInfo(target.AbsoluteUri){UseShellExecute=true});
            };
            web.CoreWebView2.NavigationCompleted+=async delegate { if(smoke!=null && !readyHandled) { readyHandled=true; await SmokeCheck(); } };
            web.Source=new Uri("http://127.0.0.1:"+port+"/");
        } catch(Exception ex) { Fail(ex); }
    }
    private async void OnClosing(object sender,FormClosingEventArgs e) {
        if(closeApproved || web.CoreWebView2==null)return;
        if(updateClose!=null){e.Cancel=true;return;}
        e.Cancel=true;
        if(closePending)return;
        closePending=true;closeToken=Guid.NewGuid().ToString("N");
        try {
            string available=await web.ExecuteScriptAsync("Boolean(globalThis.FertigungsstudioLifecycle)");
            if(available!="true") { closePending=false; MessageBox.Show(this,"Close protection is not ready. Please wait. / Der Speicherschutz ist noch nicht bereit. Bitte warten.",Text);return; }
            await web.ExecuteScriptAsync("FertigungsstudioLifecycle.requestClose().then(allow=>chrome.webview.postMessage({type:'cpf-close-result',token:"+json.Serialize(closeToken)+",allow:allow===true})).catch(()=>chrome.webview.postMessage({type:'cpf-close-result',token:"+json.Serialize(closeToken)+",allow:false}))");
        } catch { closePending=false; }
    }
    private void OnMessage(object sender,CoreWebView2WebMessageReceivedEventArgs e) {
        Uri source;if(!Uri.TryCreate(e.Source,UriKind.Absolute,out source)||source.Scheme!="http"||source.Host!="127.0.0.1"||source.Port!=port)return;
        try {
            var m=json.Deserialize<System.Collections.Generic.Dictionary<string,object>>(e.WebMessageAsJson);
            string type=Convert.ToString(m["type"]);
            if(type=="cpf-update-close-result"){if(updateClose!=null&&Convert.ToString(m["token"])==updateToken)updateClose.TrySetResult(m.ContainsKey("allow")&&m["allow"] is bool&&(bool)m["allow"]);return;}
            if(type=="cpf-close-result") {
                if(!closePending||Convert.ToString(m["token"])!=closeToken)return;
                closePending=false;if(m.ContainsKey("allow")&&m["allow"] is bool&&(bool)m["allow"]) {closeApproved=true;BeginInvoke(new Action(Close));}return;
            }
            if(type=="cpf-update-check"||type=="cpf-update-download"||type=="cpf-update-install") { HandleUpdate(type);return; }
            if(type!="cpf-save-project")return;
            BeginInvoke(new Action(delegate { SaveProjectMessage(m); }));
        } catch(Exception ex) { Debug.WriteLine(ex); }
    }
    private TaskCompletionSource<bool> updateClose; private string updateToken;
    private async Task<bool> ApproveUpdateClose(){
        updateClose=new TaskCompletionSource<bool>();updateToken=Guid.NewGuid().ToString("N");
        await web.ExecuteScriptAsync("FertigungsstudioLifecycle.requestClose().then(allow=>chrome.webview.postMessage({type:'cpf-update-close-result',token:"+json.Serialize(updateToken)+",allow:allow===true})).catch(()=>chrome.webview.postMessage({type:'cpf-update-close-result',token:"+json.Serialize(updateToken)+",allow:false}))");
        try{return await updateClose.Task;}finally{updateClose=null;updateToken=null;}
    }
    private void UpdateState(string state,int percent=0,string error=null) {
        if(web.CoreWebView2==null||closing)return;
        web.CoreWebView2.PostWebMessageAsJson(json.Serialize(new {type="cpf-update-state",state=state,current=Updates.Current,version=updateCandidate==null?null:updateCandidate.Version,notes=updateCandidate==null?null:updateCandidate.Notes,percent=percent,error=error}));
    }
    private async void HandleUpdate(string action) {
        if(updateBusy)return;updateBusy=true;
        try {
            if(action=="cpf-update-check") {
                UpdateState("checking");updateCandidate=await Task.Run(()=>Updates.Select(Updates.ReadReleases(),Updates.Current));updateFile=null;UpdateState(updateCandidate==null?"current":"available");
            } else if(action=="cpf-update-download") {
                if(updateCandidate==null)throw new IOException("Check for updates first / Zuerst Updates pruefen.");
                UpdateState("downloading");var candidate=updateCandidate;
                string cache=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"CNC PathForge Studio","Updates");
                updateFile=await Task.Run(()=>Updates.Download(candidate,cache,pct=>{if(!IsDisposed&&!closing)BeginInvoke(new Action(()=>UpdateState("downloading",pct)));}));UpdateState("ready");
            } else if(action=="cpf-update-install") {
                if(smoke!=null)throw new IOException("Installation disabled in smoke mode");
                if(updateCandidate==null||updateFile==null||!File.Exists(updateFile))throw new IOException("Update not verified / Update nicht geprueft.");
                string finalHash=await Task.Run(()=>Updates.Hash(updateFile));
                if(closing||IsDisposed)return;
                if(finalHash!=updateCandidate.Sha256)throw new IOException("SHA256 mismatch");
                // Repeat save/discard protection natively, even if a stale UI sends this message.
                if(!await ApproveUpdateClose()){UpdateState("ready");return;}
                string helper=Path.Combine(root,"Install-Update.ps1");if(!File.Exists(helper))throw new IOException("Update helper missing");
                var info=new ProcessStartInfo(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.System),"WindowsPowerShell","v1.0","powershell.exe"),"-NoProfile -ExecutionPolicy Bypass -File "+Q(helper)+" -Installer "+Q(updateFile)+" -Hash "+Q(updateCandidate.Sha256)+" -AppRoot "+Q(root.TrimEnd(Path.DirectorySeparatorChar))+" -HostPid "+Process.GetCurrentProcess().Id+" -ExpectedVersion "+Q(updateCandidate.Version));
                info.UseShellExecute=false;info.CreateNoWindow=true;Process.Start(info);closeApproved=true;BeginInvoke(new Action(Close));
            }
        } catch(Exception ex){UpdateState("error",0,ex.Message);}finally{updateBusy=false;}
    }
    private void SaveProjectMessage(System.Collections.Generic.Dictionary<string,object> m) {
            object requestId=m["requestId"];bool ok=false;string error=null;
            try {
                string content=Convert.ToString(m["content"]);
                if(content.Length>100000000)throw new IOException("Project too large / Projekt zu gross");
                using(var dialog=new SaveFileDialog()) {
                    dialog.AutoUpgradeEnabled=false;dialog.RestoreDirectory=true;dialog.InitialDirectory=Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments);
                    dialog.Title="Save project / Projekt speichern";dialog.Filter="CNC PathForge project (*.fscam)|*.fscam";dialog.DefaultExt="fscam";dialog.AddExtension=true;dialog.OverwritePrompt=true;
                    dialog.FileName=Path.GetFileName(Convert.ToString(m["name"]));
                    if(dialog.ShowDialog(this)==DialogResult.OK) {
                        string target=dialog.FileName,temp=target+"."+Guid.NewGuid().ToString("N")+".tmp";
                        try { File.WriteAllText(temp,content,new UTF8Encoding(false));if(File.Exists(target))File.Replace(temp,target,null);else File.Move(temp,target);ok=true; }
                        finally {if(File.Exists(temp))File.Delete(temp);}
                    }
                }
            } catch(Exception ex) {error=ex.Message;}
            web.CoreWebView2.PostWebMessageAsJson(json.Serialize(new {type="cpf-save-result",requestId=requestId,ok=ok,error=error}));
    }
    private async Task SmokeCheck() {
        try {
            for(int i=0;i<100;i++) { string available=await web.ExecuteScriptAsync("Boolean(globalThis.FertigungsstudioI18n && globalThis.FertigungsstudioStudio && globalThis.FertigungsstudioSTLPicker)"); if(available=="true") break; if(i==99) throw new IOException("Desktop UI modules missing"); await Task.Delay(100); }
            string state=await web.ExecuteScriptAsync("(()=>{const before=JSON.stringify(FertigungsstudioStudio.project());FertigungsstudioI18n.setLanguage('en');return JSON.stringify({title:document.title,language:document.documentElement.lang,projectUnchanged:before===JSON.stringify(FertigungsstudioStudio.project()),picker:typeof FertigungsstudioSTLPicker.beginAxis==='function',projectFormat:globalThis.FertigungsstudioProjectCodec?.VERSION,toolpaths:!!globalThis.FertigungsstudioProjectToolpaths,setupSimulation:!!globalThis.FertigungsstudioOperationSimulation,drawing:!!globalThis.FertigungsstudioDrawing,url:location.href});})()");
            var report=json.DeserializeObject(json.Deserialize<string>(state));
            Directory.CreateDirectory(Path.GetDirectoryName(Path.GetFullPath(smoke)));
            File.WriteAllText(smoke,json.Serialize(new {ok=true,ui=report,uiPort=port,backendPid=backend.Id,bridgePid=bridge.Id,dataDirectory=data}),new UTF8Encoding(false));
            // Leave a bounded window for HTTP integration checks performed by the test harness.
            await Task.Delay(smokeDuration); if(!IsDisposed)Close();
        } catch(Exception ex) { Fail(ex); }
    }
    private void Fail(Exception ex) {
        Environment.ExitCode=1;
        if(smoke!=null) { try { File.WriteAllText(smoke,json.Serialize(new {ok=false,error=ex.ToString()}),new UTF8Encoding(false)); } catch{} }
        else MessageBox.Show(this,ex.Message+"\n\nReinstall with the complete setup if needed. / Bei Bedarf vollstaendiges Setup erneut ausfuehren.",Text,MessageBoxButtons.OK,MessageBoxIcon.Error);
        closeApproved=true;Close();
    }
    private void StopServices() {
        if(closing)return; closing=true;
        try { web.Dispose(); } catch{}
        foreach(var process in new [] {bridge,backend}) if(process!=null) { try { if(!process.HasExited) {process.Kill();process.WaitForExit(5000);} } catch{} process.Dispose(); }
        try { if(File.Exists(ready))File.Delete(ready); } catch{}
    }
}}
