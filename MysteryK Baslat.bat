@echo off
title MysteryK
cd /d "%~dp0app"
if errorlevel 1 (
  echo [HATA] "app" klasoru bulunamadi. Bu dosya proje klasorunun icinde olmali.
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo [HATA] Node.js bulunamadi. https://nodejs.org adresinden kurman gerekiyor.
  pause
  exit /b 1
)

rem Uygulama zaten aciksa sadece tarayiciyi ac
netstat -ano | findstr /R /C:":5173 .*LISTENING" >nul
if not errorlevel 1 (
  echo MysteryK zaten calisiyor, tarayici aciliyor...
  start "" http://localhost:5173/
  ping -n 3 127.0.0.1 >nul
  exit /b 0
)

if not exist node_modules (
  echo Ilk calistirma: paketler yukleniyor, biraz surebilir...
  call npm install
  if errorlevel 1 (
    echo [HATA] Paketler yuklenemedi. Internet baglantini kontrol et.
    pause
    exit /b 1
  )
)

echo.
echo  MysteryK baslatiliyor...
echo  Adres: http://localhost:5173/
echo  Uygulamayi kapatmak icin bu pencereyi kapat.
echo.

rem Sunucu hazir olunca tarayiciyi ac
start "" /b cmd /c "ping -n 5 127.0.0.1 >nul & start "" http://localhost:5173/"

call npm run dev -- --port 5173 --strictPort
echo.
echo [HATA] Uygulama durdu. Yukaridaki mesaji kontrol et.
pause
