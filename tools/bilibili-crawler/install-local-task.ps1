[CmdletBinding()]
param(
    [string]$PythonExe = $env:BEIWOWO_PYTHON,
    [string]$Time = "04:30",
    [string]$TaskName = "BeiwowoCrawlerScheduledUpdate",
    [switch]$Remove
)

# Installs a daily Windows Task Scheduler job for this user (no admin required).
# Usage:
#   powershell -ExecutionPolicy Bypass -File install-local-task.ps1 -PythonExe "C:\path\to\python.exe"
#   powershell -ExecutionPolicy Bypass -File install-local-task.ps1 -Remove

$ErrorActionPreference = "Stop"
$crawlerDir = (Resolve-Path -LiteralPath $PSScriptRoot).Path

if ($Remove) {
    Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue | Unregister-ScheduledTask -Confirm:$false
    Write-Host "Removed scheduled task (if it existed): $TaskName"
    return
}

if (-not $PythonExe) {
    $found = Get-Command python -ErrorAction SilentlyContinue
    if ($found -and $found.Source -notmatch "\\Microsoft\\WindowsApps\\") {
        $PythonExe = $found.Source
    }
}
if (-not $PythonExe -or -not (Test-Path -LiteralPath $PythonExe)) {
    throw "Pass -PythonExe with the full path of a real Python 3 executable (the Windows Store stub is not usable)."
}
$PythonExe = (Resolve-Path -LiteralPath $PythonExe).Path
$script = Join-Path $crawlerDir "scheduled_update.py"
$requirements = Join-Path $crawlerDir "requirements.txt"
if (-not (Test-Path -LiteralPath $script)) {
    throw "scheduled_update.py was not found next to this installer."
}

# Keep dependencies local to this folder when pip is available. The bundled
# _vendor folder (if present) is added to sys.path by scheduled_update.py.
$vendor = Join-Path $crawlerDir "_vendor"
$env:PYTHONPATH = $vendor
& $PythonExe -c "import requests" 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "requests is not available; installing it into _vendor ..."
    New-Item -ItemType Directory -Force -Path $vendor | Out-Null
    & $PythonExe -m pip install --disable-pip-version-check --target $vendor -r $requirements
    if ($LASTEXITCODE -ne 0) {
        throw "pip install failed. Run requirements installation manually, then retry."
    }
}
& $PythonExe $script --help | Out-Null
if ($LASTEXITCODE -ne 0) {
    throw "scheduled_update.py --help failed. Check that Python and requests work."
}

$logs = Join-Path $crawlerDir "logs"
New-Item -ItemType Directory -Force -Path $logs | Out-Null
$logFile = Join-Path $logs "local-task.log"
$arguments = '"{0}" --log-file "{1}"' -f $script, $logFile
$action = New-ScheduledTaskAction -Execute $PythonExe -Argument $arguments -WorkingDirectory $crawlerDir
$trigger = New-ScheduledTaskTrigger -Daily -At $Time
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Minutes 45)
$description = "Daily incremental Bilibili crawler for Beiwowo. Runs only when the PC is available; never deletes older works."

Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger $trigger -Settings $settings -Description $description -Force | Out-Null
$task = Get-ScheduledTask -TaskName $TaskName
Write-Host "Installed task: $($task.TaskName) [$($task.State)]"
Write-Host "Daily at $Time (this PC's local time); missed runs start when the PC becomes available."
Write-Host "Python: $PythonExe"
Write-Host "Log: $logFile"
