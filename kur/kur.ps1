$ErrorActionPreference='Stop'
$ProgressPreference='SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12
$surum='45.8.3'
$ozet='ecd177071a451c969516cc945187ea1c9dcd5c95804c852081e8d36a994c7600'
$adres="https://github.com/electron/electron/releases/download/v$surum/electron-v$surum-win32-x64.zip"
$burasi=Split-Path -Parent $MyInvocation.MyCommand.Path
$hedef=Join-Path $env:LOCALAPPDATA 'Programs\MasaustuArkadasim'
$gecici=Join-Path ([IO.Path]::GetTempPath()) 'MasaustuArkadasim-indirme'
$exe=Join-Path $hedef 'Masaustu Arkadasim.exe'
# Eski kurulum dosyalarını Geri Dönüşüm Kutusu'na atar. Yalnız bizim adımızı taşıyanlar; çalışan klasöre ve en yeni zip'e dokunmaz.
function Eskiler([string[]]$yerler){
 $ben=[IO.Path]::GetFullPath($burasi)+[IO.Path]::DirectorySeparatorChar; $l=@()
 foreach($y in ($yerler | Where-Object {$_ -and (Test-Path -LiteralPath $_)} | Select-Object -Unique)){
  $l+=Get-ChildItem -LiteralPath $y -File | Where-Object {$_.Name -match '^MasaustuArkadasim( ?\(\d+\))?\.zip$' -or $_.Name -match '^MasaustuArkadasim-Kurulum( ?\(\d+\))?\.exe$'}
  $l+=Get-ChildItem -LiteralPath $y -Directory | Where-Object {$_.Name -match '^MasaustuArkadasim( ?\(\d+\))?$' -and -not $ben.StartsWith($_.FullName+[IO.Path]::DirectorySeparatorChar) -and ((Test-Path -LiteralPath (Join-Path $_.FullName 'dosyalar/kur.ps1')) -or (Test-Path -LiteralPath (Join-Path $_.FullName 'MasaustuArkadasim/dosyalar/kur.ps1')))}
 }
 $yeni=$l | Where-Object {$_.Name -like '*.zip'} | Sort-Object LastWriteTime -Descending | Select-Object -First 1
 $l | Where-Object {-not $yeni -or $_.FullName -ne $yeni.FullName}
}
try{
 Write-Host ''; Write-Host '  Masaüstü Arkadaşım kuruluyor' -ForegroundColor Yellow; Write-Host ''
 New-Item -ItemType Directory -Force $gecici | Out-Null
 $zip=Join-Path $gecici "electron-$surum.zip"
 $tamam=(Test-Path $zip) -and ((Get-FileHash $zip -Algorithm SHA256).Hash -eq $ozet)
 $vd=Join-Path $hedef 'version'
 $guncel=(Test-Path $exe) -and (Test-Path $vd) -and ((Get-Content $vd -Raw).Trim() -eq $surum)
 if($guncel){Write-Host '  1/3  Altyapı zaten kurulu, yalnızca güncelleniyor.'}
 elseif(-not $tamam){
  Write-Host '  1/3  Altyapı indiriliyor (yaklaşık 150 MB, bir kez)...'
  $curl=Get-Command curl.exe -ErrorAction SilentlyContinue
  if($curl){& $curl.Source -L --fail --retry 3 --progress-bar -o $zip $adres; if($LASTEXITCODE -ne 0){throw 'İndirme yarıda kaldı. İnternetini kontrol edip KUR dosyasını yeniden çalıştır.'}}
  else{Invoke-WebRequest -UseBasicParsing $adres -OutFile $zip}
  if((Get-FileHash $zip -Algorithm SHA256).Hash -ne $ozet){Remove-Item $zip -Force; throw 'İnen dosya bozuk. KUR dosyasını yeniden çalıştır.'}
 }else{Write-Host '  1/3  Altyapı zaten inmiş.'}
 Write-Host '  2/3  Dosyalar yerleştiriliyor...'
 Get-Process -Name 'Masaustu Arkadasim','masa' -ErrorAction SilentlyContinue | Where-Object {$_.Path -and $_.Path.StartsWith($hedef)} | Stop-Process -Force
 Start-Sleep -Milliseconds 700
 New-Item -ItemType Directory -Force $hedef | Out-Null
 if(-not $guncel){
 Add-Type -AssemblyName System.IO.Compression.FileSystem
 $a=[IO.Compression.ZipFile]::OpenRead($zip)
 try{foreach($e in $a.Entries){
  if($e.FullName.EndsWith('/')){continue}
  if($e.FullName -like 'locales/*' -and $e.Name -notin 'tr.pak','en-US.pak'){continue}
  if($e.FullName -eq 'resources/default_app.asar'){continue}
  $ad=$e.FullName; if($ad -eq 'electron.exe'){$ad='Masaustu Arkadasim.exe'}
  $yol=Join-Path $hedef $ad; New-Item -ItemType Directory -Force (Split-Path -Parent $yol) | Out-Null
  [IO.Compression.ZipFileExtensions]::ExtractToFile($e,$yol,$true)
 }}finally{$a.Dispose()}
 }
 Remove-Item (Join-Path $hedef 'Kaldir.exe') -Force -ErrorAction SilentlyContinue
 $uyg=Join-Path $hedef 'resources/app'
 if(Test-Path $uyg){Remove-Item $uyg -Recurse -Force}
 Copy-Item (Join-Path $burasi 'app') $uyg -Recurse
 Copy-Item (Join-Path $burasi 'masa.exe') (Join-Path $hedef 'resources/masa.exe') -Force
 Copy-Item (Join-Path $burasi 'kaldir.ps1') (Join-Path $hedef 'kaldir.ps1') -Force
 if($env:OS -eq 'Windows_NT'){Get-ChildItem $hedef -Recurse -File | Unblock-File -ErrorAction SilentlyContinue}
 Write-Host '  3/3  Kısayol oluşturuluyor...'
 $ikon=Join-Path $uyg 'simge.ico'
 if($env:OS -eq 'Windows_NT'){
  $k=(New-Object -ComObject WScript.Shell).CreateShortcut((Join-Path ([Environment]::GetFolderPath('Programs')) 'Masaustu Arkadasim.lnk'))
  $k.TargetPath=$exe; $k.WorkingDirectory=$hedef; $k.IconLocation=$ikon; $k.Save()
  Get-ChildItem ([Environment]::GetFolderPath('Programs')) -Filter 'Masa*Arkada*.lnk' | Where-Object {$_.Name -ne 'Masaustu Arkadasim.lnk'} | Remove-Item -Force -ErrorAction SilentlyContinue
  $u='HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\MasaustuArkadasim'; New-Item -Force $u | Out-Null
  Set-ItemProperty $u DisplayName 'Masaüstü Arkadaşım'; Set-ItemProperty $u DisplayIcon $ikon; Set-ItemProperty $u DisplayVersion '1.0.11'
  Set-ItemProperty $u UninstallString ('powershell.exe -NoProfile -ExecutionPolicy Bypass -File "'+(Join-Path $hedef 'kaldir.ps1')+'"')
 }
 Remove-Item $gecici -Recurse -Force -ErrorAction SilentlyContinue
 try{
  if($env:OS -eq 'Windows_NT'){
   Add-Type -AssemblyName Microsoft.VisualBasic
   $inen=(Get-ItemProperty 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Explorer\User Shell Folders' -ErrorAction SilentlyContinue).'{374DE290-123F-4565-9164-39C4925E467B}'
   if($inen){$inen=[Environment]::ExpandEnvironmentVariables($inen)}else{$inen=Join-Path $env:USERPROFILE 'Downloads'}
   $n=0
   foreach($e in @(Eskiler @($inen,[Environment]::GetFolderPath('Desktop')))){
    try{if($e.PSIsContainer){[Microsoft.VisualBasic.FileIO.FileSystem]::DeleteDirectory($e.FullName,'OnlyErrorDialogs','SendToRecycleBin')}else{[Microsoft.VisualBasic.FileIO.FileSystem]::DeleteFile($e.FullName,'OnlyErrorDialogs','SendToRecycleBin')};$n++}catch{}
   }
   if($n){Write-Host "  $n eski kurulum dosyası Geri Dönüşüm Kutusu'na atıldı."}
  }elseif($env:DENE_YER){Eskiler @($env:DENE_YER) | ForEach-Object {Write-Host ('  silinecek: '+$_.Name)}}
 }catch{}
 Write-Host ''; Write-Host '  Kuruldu! Arkadaşın birazdan ekrana düşecek.' -ForegroundColor Green
 Write-Host '  Kontroller saatin yanındaki okun içinde.'
 if($env:OS -eq 'Windows_NT'){Start-Process explorer.exe ('"'+$exe+'"')}
 Start-Sleep 3
}catch{
 Write-Host ''; Write-Host ('  Olmadı: '+$_.Exception.Message) -ForegroundColor Red
 Write-Host '  Bu ekranın fotoğrafını Claude''a gönder.'; exit 1
}
