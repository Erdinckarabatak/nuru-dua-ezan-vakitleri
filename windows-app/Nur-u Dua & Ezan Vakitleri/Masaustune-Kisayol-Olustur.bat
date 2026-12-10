@echo off
chcp 65001 >nul
title Nur-u Dua & Ezan Vakitleri — Masaustu Kisayolu
cd /d "%~dp0"

echo Masaustunuze ve Baslat Menusu'ne "Nur-u Dua & Ezan Vakitleri" kisayolu olusturuluyor...

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$ws = New-Object -ComObject WScript.Shell; " ^
  "$target = Join-Path '%~dp0' 'Nur-u-Dua-Baslat.bat'; " ^
  "$iconPath = Join-Path '%~dp0' 'app-icon.ico'; " ^
  "$desktop = [Environment]::GetFolderPath('Desktop'); " ^
  "$s1 = $ws.CreateShortcut((Join-Path $desktop 'Nur-u Dua & Ezan Vakitleri.lnk')); " ^
  "$s1.TargetPath = $target; " ^
  "$s1.WorkingDirectory = '%~dp0'; " ^
  "$s1.IconLocation = $iconPath; " ^
  "$s1.WindowStyle = 7; " ^
  "$s1.Description = 'Nur-u Dua & Ezan Vakitleri — Ucretsiz Dualar, Kur''an ve Namaz Vakitleri'; " ^
  "$s1.Save(); " ^
  "$startMenu = Join-Path ([Environment]::GetFolderPath('Programs')) 'Nur-u Dua & Ezan Vakitleri.lnk'; " ^
  "$s2 = $ws.CreateShortcut($startMenu); " ^
  "$s2.TargetPath = $target; " ^
  "$s2.WorkingDirectory = '%~dp0'; " ^
  "$s2.IconLocation = $iconPath; " ^
  "$s2.WindowStyle = 7; " ^
  "$s2.Save();"

echo.
echo [TAMAM] Masaustunuzde "Nur-u Dua & Ezan Vakitleri" kisayolu olusturuldu!
echo Artik masaustundeki simgeye cift tiklayarak uygulamayi her zaman acabilirsiniz.
echo.
pause
