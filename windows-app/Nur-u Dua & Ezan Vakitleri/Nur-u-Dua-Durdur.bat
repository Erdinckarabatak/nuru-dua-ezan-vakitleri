@echo off
chcp 65001 >nul
title Nur-u Dua & Ezan Vakitleri — Durdur
echo Arka planda calisan Nur-u Dua sunucusu durduruluyor...
powershell -NoProfile -Command "Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like '*win-server.mjs*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }" >nul 2>nul
echo [TAMAM] Uygulama arka plan sunucusu durduruldu.
timeout /t 2 >nul
