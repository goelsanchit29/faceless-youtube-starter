# One-time setup (Windows PowerShell): free voice, word timer and video renderer, about 1 GB. Safe to run again.
#   powershell -ExecutionPolicy Bypass -File setup.ps1
Set-Location $PSScriptRoot
& "$PSScriptRoot\third-party\claude-animation-skills\kit\setup.ps1" -Voice
Write-Host ""
Write-Host "Setup done. Test it in Git Bash:  bash .claude/skills/born-verse-style/engine/make.sh examples/edison-30s"
