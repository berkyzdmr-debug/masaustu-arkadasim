$hedef=Join-Path $env:LOCALAPPDATA 'Programs\MasaustuArkadasim'
Get-Process -Name 'Masaustu Arkadasim','masa' -ErrorAction SilentlyContinue | Where-Object {$_.Path -and $_.Path.StartsWith($hedef)} | Stop-Process -Force
Start-Sleep 1
Remove-Item (Join-Path ([Environment]::GetFolderPath('Programs')) 'Masaustu Arkadasim.lnk') -Force -ErrorAction SilentlyContinue
Remove-ItemProperty 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run' 'MasaustuArkadasim' -ErrorAction SilentlyContinue
Remove-Item 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\MasaustuArkadasim' -Force -ErrorAction SilentlyContinue
if(Test-Path (Join-Path $hedef 'Masaustu Arkadasim.exe')){Set-Location $env:TEMP; Remove-Item $hedef -Recurse -Force -ErrorAction SilentlyContinue}
