Unicode true
Name "Masaüstü Arkadaşım"
OutFile "MasaustuArkadasim-Kurulum.exe"
InstallDir "$LOCALAPPDATA\Programs\MasaustuArkadasim"
RequestExecutionLevel user
SetCompressor /SOLID lzma
SetCompressorDictSize 32
!include MUI2.nsh
!include nsDialogs.nsh
!define MUI_ICON "app\simge.ico"
!define MUI_UNICON "app\simge.ico"
!define MUI_WELCOMEPAGE_TITLE "Masaüstü Arkadaşım"
!define MUI_WELCOMEPAGE_TEXT "Masaüstünde gezen, simgelerinin üstünde parkur yapan bir arkadaş kurulacak.$\r$\n$\r$\nKontrolleri saatin yanındaki simgede. Yönetici izni gerekmez, dosyalarına dokunmaz."
!define MUI_FINISHPAGE_RUN "$INSTDIR\Masaustu Arkadasim.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Şimdi başlat"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Turkish"
!define UK "Software\Microsoft\Windows\CurrentVersion\Uninstall\MasaustuArkadasim"
Section
 nsExec::Exec 'taskkill /F /IM "Masaustu Arkadasim.exe"'
 Pop $0
 Sleep 600
 RMDir /r "$INSTDIR\resources\app"
 SetOutPath "$INSTDIR"
 File /r "win\*.*"
 CreateShortcut "$SMPROGRAMS\Masaüstü Arkadaşım.lnk" "$INSTDIR\Masaustu Arkadasim.exe"
 WriteUninstaller "$INSTDIR\Kaldir.exe"
 WriteRegStr HKCU "${UK}" "DisplayName" "Masaüstü Arkadaşım"
 WriteRegStr HKCU "${UK}" "DisplayIcon" "$INSTDIR\Masaustu Arkadasim.exe"
 WriteRegStr HKCU "${UK}" "UninstallString" '"$INSTDIR\Kaldir.exe"'
 WriteRegStr HKCU "${UK}" "DisplayVersion" "1.0.0"
 WriteRegDWORD HKCU "${UK}" "NoModify" 1
SectionEnd
Section Uninstall
 nsExec::Exec 'taskkill /F /IM "Masaustu Arkadasim.exe"'
 Pop $0
 Sleep 600
 Delete "$SMPROGRAMS\Masaüstü Arkadaşım.lnk"
 DeleteRegValue HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "MasaustuArkadasim"
 DeleteRegKey HKCU "${UK}"
 Delete "$INSTDIR\Kaldir.exe"
 Delete "$INSTDIR\Masaustu Arkadasim.exe"
 RMDir /r "$INSTDIR\resources"
 RMDir /r "$INSTDIR\locales"
 Delete "$INSTDIR\*.dll"
 Delete "$INSTDIR\*.pak"
 Delete "$INSTDIR\*.bin"
 Delete "$INSTDIR\*.dat"
 Delete "$INSTDIR\*.json"
 Delete "$INSTDIR\LICENSE*"
 Delete "$INSTDIR\version"
 RMDir "$INSTDIR"
SectionEnd
