param([int]$HostPid,[string]$ExpectedExecutable,[ValidateSet('close')][string]$Action)
$ErrorActionPreference='Stop'
$process=Get-Process -Id $HostPid
if([IO.Path]::GetFullPath($process.Path) -ne [IO.Path]::GetFullPath($ExpectedExecutable)){throw 'Unexpected process; refusing to control window'}
Add-Type @"
using System;using System.Runtime.InteropServices;public static class NativeCloseProbe { [DllImport("user32.dll")]public static extern bool PostMessage(IntPtr h,uint m,IntPtr w,IntPtr l); }
"@
if($process.MainWindowHandle -eq [IntPtr]::Zero){throw 'Test window not ready'}
[NativeCloseProbe]::PostMessage($process.MainWindowHandle,0x10,[IntPtr]::Zero,[IntPtr]::Zero)|Out-Null
