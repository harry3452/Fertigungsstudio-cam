#ifndef PayloadDir
  #error PayloadDir is required
#endif
#ifndef OfflineWebView
  #error OfflineWebView is required
#endif
#ifndef OutputDir
  #define OutputDir "."
#endif
[Setup]
AppId={code:GetInstallerId}
AppName=CNC PathForge Studio
AppVersion=0.3.10-preview.20261211
AppVerName=CNC PathForge Studio 0.3.10 Preview
AppPublisher=CNC PathForge Studio contributors
AppPublisherURL=https://github.com/harry3452/Fertigungsstudio-cam
AppSupportURL=https://github.com/harry3452/Fertigungsstudio-cam/issues
DefaultDirName={localappdata}\Programs\Fertigungsstudio CAM
DefaultGroupName=CNC PathForge Studio
PrivilegesRequired=lowest
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
MinVersion=10.0.14393
DisableProgramGroupPage=yes
UsePreviousAppDir=yes
UsePreviousLanguage=no
CreateUninstallRegKey=not IsIsolatedTest
UninstallDisplayIcon={app}\CNCPathForgeStudio.exe
AppMutex={code:GetSetupMutex}
SetupIconFile=..\assets\CNC-PathForge-Studio.ico
OutputDir={#OutputDir}
OutputBaseFilename=CNC-PathForge-Studio-0.3.10-preview-Windows-x64-Setup
Compression=lzma2/fast
SolidCompression=yes
WizardStyle=modern
LicenseFile={#PayloadDir}\LICENSE
CloseApplications=yes
RestartApplications=no
SetupLogging=yes
VersionInfoVersion=0.3.10.1
VersionInfoDescription=CNC PathForge Studio Windows Setup
[Languages]
Name: "english"; MessagesFile: "compiler:Default.isl"
Name: "german"; MessagesFile: "compiler:Languages\German.isl"
[CustomMessages]
english.DesktopIcon=Create a desktop shortcut
english.RunApp=Start CNC PathForge Studio
english.RuntimeFailed=WebView2 could not be installed. Restart Windows and run setup again. Error code:
german.DesktopIcon=Desktop-Verknuepfung erstellen
german.RunApp=CNC PathForge Studio starten
german.RuntimeFailed=WebView2 konnte nicht installiert werden. Windows neu starten und Setup erneut ausfuehren. Fehlercode:
[Tasks]
Name: "desktopicon"; Description: "{cm:DesktopIcon}"; Flags: unchecked; Check: not IsIsolatedTest
[Files]
Source: "{#PayloadDir}\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs
Source: "{#OfflineWebView}"; DestDir: "{tmp}"; DestName: "PathForge-WebView2-X64.exe"; Flags: dontcopy
[Icons]
Name: "{userprograms}\CNC PathForge Studio"; Filename: "{app}\CNCPathForgeStudio.exe"; WorkingDir: "{app}"; Check: not IsIsolatedTest
Name: "{userdesktop}\CNC PathForge Studio"; Filename: "{app}\CNCPathForgeStudio.exe"; WorkingDir: "{app}"; Tasks: desktopicon; Check: not IsIsolatedTest
[Run]
Filename: "{app}\CNCPathForgeStudio.exe"; Description: "{cm:RunApp}"; Flags: nowait postinstall skipifsilent unchecked; Check: not IsIsolatedTest
[Code]
function IsIsolatedTest: Boolean;
begin
  Result := ExpandConstant('{param:ISOLATEDTEST|0}') = '1';
end;
function GetSetupMutex(Param: String): String;
begin
  if IsIsolatedTest then Result := ''
  else Result := 'Local\CNCPathForgeStudio.47632';
end;
function GetInstallerId(Param: String): String;
begin
  if IsIsolatedTest then Result := 'CNCPathForgeStudio.IsolatedInstallerTest'
  else Result := '{60405B41-6B0E-4FA0-9907-9B40C1CFB6F3}';
end;
function WebViewInstalled: Boolean;
var Version: String;
begin
  Result := (RegQueryStringValue(HKLM32, 'SOFTWARE\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}', 'pv', Version) and (Version <> '') and (Version <> '0.0.0.0')) or
    (RegQueryStringValue(HKLM64, 'SOFTWARE\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}', 'pv', Version) and (Version <> '') and (Version <> '0.0.0.0')) or
    (RegQueryStringValue(HKCU, 'Software\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}', 'pv', Version) and (Version <> '') and (Version <> '0.0.0.0'));
end;
function PrepareToInstall(var NeedsRestart: Boolean): String;
var Code: Integer;
begin
  Result := '';
  if not WebViewInstalled then begin
    if IsIsolatedTest then begin
      Result := 'Isolated test requires an existing WebView2 Runtime; no system prerequisite is installed in test mode.';
      exit;
    end;
    ExtractTemporaryFile('PathForge-WebView2-X64.exe');
    if not Exec(ExpandConstant('{tmp}\PathForge-WebView2-X64.exe'), '/silent /install', '', SW_HIDE, ewWaitUntilTerminated, Code) then
      Result := ExpandConstant('{cm:RuntimeFailed}') + ' ' + IntToStr(Code)
    else if (Code <> 0) and (Code <> 3010) then
      Result := ExpandConstant('{cm:RuntimeFailed}') + ' ' + IntToStr(Code)
    else if Code = 3010 then NeedsRestart := True;
  end;
end;
