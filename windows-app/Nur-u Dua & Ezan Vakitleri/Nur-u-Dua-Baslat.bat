@echo off
chcp 65001 >nul
title Nur-u Dua & Ezan Vakitleri (Windows)
cd /d "%~dp0"

echo.
echo  =========================================================
echo     Nur-u Dua ^& Ezan Vakitleri — Windows Uygulamasi
echo     %%100 Ucretsiz • Reklamsiz • Cevrimdisi Ses Destekli
echo  =========================================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [BILGI] Bilgisayarinizda Node.js bulunamadi.
    echo Windows uzerinden otomatik kurulum deneniyor ^(winget^)...
    where winget >nul 2>nul
    if %errorlevel% equ 0 (
        winget install OpenJS.NodeJS.LTS --accept-package-agreements --accept-source-agreements
        echo.
        echo Kurulum bittiyse bu pencereyi kapatip Nur-u-Dua-Baslat.bat dosyasina tekrar tiklayin.
        pause
        exit /b 0
    ) else (
        echo Lutfen acilan sayfadan ucretsiz Node.js ^(LTS^) surumunu indirip kurun,
        echo ardindan Nur-u-Dua-Baslat.bat dosyasina cift tiklayin.
        start "" "https://nodejs.org/"
        pause
        exit /b 1
    )
)

REM Sunucu zaten calisiyor mu kontrol et
powershell -NoProfile -Command "try { $r = Invoke-WebRequest -UseBasicParsing -TimeoutSec 1 http://localhost:3005/api/health; if ($r.StatusCode -eq 200) { exit 0 } else { exit 1 } } catch { exit 1 }" >nul 2>nul
if %errorlevel% neq 0 (
    echo [1/2] Arka plan uygulamasi baslatiliyor...
    wscript.exe //B "%~dp0Nur-u-Dua-ArkaPlan.vbs"
    powershell -NoProfile -Command "for ($i=0; $i -lt 20; $i++) { try { $r = Invoke-WebRequest -UseBasicParsing -TimeoutSec 1 http://localhost:3005/api/health; if ($r.StatusCode -eq 200) { break } } catch {}; Start-Sleep -Milliseconds 250 }" >nul 2>nul
)

echo [2/2] Uygulama penceresi aciliyor...

REM Microsoft Edge veya Google Chrome ile ayri masaustu uygulama penceresinde ac
set "EDGE_EXE=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not exist "%EDGE_EXE%" set "EDGE_EXE=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"

set "CHROME_EXE=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not exist "%CHROME_EXE%" set "CHROME_EXE=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"

if exist "%EDGE_EXE%" (
    start "" "%EDGE_EXE%" --app=http://localhost:3005 --window-size=1280,860
) else if exist "%CHROME_EXE%" (
    start "" "%CHROME_EXE%" --app=http://localhost:3005 --window-size=1280,860
) else (
    start "" "http://localhost:3005"
)

exit /b 0
