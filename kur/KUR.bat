@echo off
title Masaustu Arkadasim
chcp 65001 >nul
if not exist "%~dp0dosyalar\kur.ps1" (
  echo.
  echo   Once zip dosyasina sag tikla, "Tumunu ayikla" de.
  echo   Sonra acilan klasorden KUR dosyasini calistir.
  echo.
  pause
  exit /b 1
)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0dosyalar\kur.ps1"
if errorlevel 1 pause
