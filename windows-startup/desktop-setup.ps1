# desktop-setup.ps1 - runs at Windows sign-in (shortcut in shell:startup)
#   Desktop 1: Claude in PowerShell + Claude in Edge
#   Desktop 2: Paint, SmartCAD 2D (in place of AutoCAD), Paint 3D
# How: for each app, note the windows already open, start the app, wait for
# its NEW window, then move that window to its desktop. Ends on Desktop 1.
# A log of each run goes to desktop-setup.log next to this script.

$ErrorActionPreference = 'Continue'
$log = Join-Path $PSScriptRoot 'desktop-setup.log'
"=== $(Get-Date)" | Set-Content $log
function Log($m) { "$(Get-Date -Format HH:mm:ss) $m" | Add-Content $log }

try { Import-Module VirtualDesktop -ErrorAction Stop -WarningAction SilentlyContinue }
catch { Log "VirtualDesktop module missing: $_"; exit 1 }

Add-Type @'
using System; using System.Text; using System.Collections.Generic; using System.Runtime.InteropServices;
public class StartupWin {
    delegate bool EnumProc(IntPtr h, IntPtr l);
    [DllImport("user32")] static extern bool EnumWindows(EnumProc p, IntPtr l);
    [DllImport("user32")] static extern bool IsWindowVisible(IntPtr h);
    [DllImport("user32")] static extern int GetWindowTextLength(IntPtr h);
    [DllImport("user32")] static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
    // visible, titled top-level windows: handle -> process id
    public static Dictionary<long, uint> Visible() {
        var r = new Dictionary<long, uint>();
        EnumWindows((h, l) => {
            if (IsWindowVisible(h) && GetWindowTextLength(h) > 0) {
                uint pid; GetWindowThreadProcessId(h, out pid); r[h.ToInt64()] = pid; }
            return true; }, IntPtr.Zero);
        return r;
    }
}
'@

$ProjectDir = Join-Path $env:USERPROFILE 'Documents\AbstractFlowState-apps'
$Edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
# Store-style apps (Paint 3D, SmartCAD) draw their window from ApplicationFrameHost.
$Apps = @(
    @{ Name = 'Claude PowerShell'; Desk = 0; Procs = 'WindowsTerminal', 'powershell', 'OpenConsole', 'conhost'
       Start = { Start-Process powershell.exe -WorkingDirectory $ProjectDir -ArgumentList '-NoExit', '-Command',
                 "`$host.UI.RawUI.WindowTitle = 'Claude PowerShell'; claude" } },
    @{ Name = 'Claude in Edge'; Desk = 0; Procs = 'msedge'
       Start = { Start-Process $Edge -ArgumentList '--new-window', 'https://claude.ai' } },
    @{ Name = 'Paint'; Desk = 1; Procs = 'mspaint', 'ApplicationFrameHost'
       Start = { Start-Process explorer.exe 'shell:AppsFolder\Microsoft.Paint_8wekyb3d8bbwe!App' } },
    @{ Name = 'SmartCAD 2D'; Desk = 1; Procs = 'ApplicationFrameHost', 'SmartCAD*'
       Start = { Start-Process explorer.exe 'shell:AppsFolder\22537MuziburRahman.SmartCAD2D_pf42a04a4zcdy!App' } },
    @{ Name = 'Paint 3D'; Desk = 1; Procs = 'ApplicationFrameHost', 'PaintStudio*'
       Start = { Start-Process explorer.exe 'shell:AppsFolder\Microsoft.MSPaint_8wekyb3d8bbwe!Microsoft.MSPaint' } }
)

function Wait-NewWindow($before, $procs, $seconds) {
    $end = (Get-Date).AddSeconds($seconds)
    while ((Get-Date) -lt $end) {
        $now = [StartupWin]::Visible()
        foreach ($h in $now.Keys) {
            if ($before.ContainsKey($h)) { continue }
            $p = (Get-Process -Id $now[$h] -ErrorAction SilentlyContinue).Name
            foreach ($want in $procs) { if ($p -like $want) { return [IntPtr]$h } }
        }
        Start-Sleep -Milliseconds 400
    }
    return $null
}

# Let Windows finish signing in (taskbar, OneDrive, Edge's background start).
Start-Sleep -Seconds 8
if ((Get-DesktopCount) -lt 2) { $null = New-Desktop; Log 'Desktop 2 created' }

foreach ($a in $Apps) {
    $desk = Get-Desktop $a.Desk
    Switch-Desktop $desk -NoAnimation        # new windows open where you're looking
    Log "Desktop $($a.Desk + 1): $($a.Name)"
    $before = [StartupWin]::Visible()
    try { & $a.Start } catch { Log "  could not start: $_"; continue }
    $h = Wait-NewWindow $before $a.Procs 45
    if (-not $h) { Log '  no new window seen within 45 s'; continue }
    Start-Sleep -Milliseconds 800            # let it finish opening
    try { Move-Window -Desktop $desk -Hwnd $h | Out-Null } catch { Log "  move failed: $_" }
}

Switch-Desktop (Get-Desktop 0)
Log 'done'
