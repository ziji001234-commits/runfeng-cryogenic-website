@echo off
setlocal enabledelayedexpansion

echo ========================================
echo  Incremental Deploy Script
echo ========================================
echo.

set REMOTE=root@45.114.124.25
set REMOTE_PATH=/var/www/runfeng/app

echo Checking index.html...
for /f "tokens=*" %%i in ('certutil -hashfile "dist\index.html" MD5 ^| findstr /v ":" ^| findstr /v "CertUtil"') do set LOCAL_HASH=%%i
set LOCAL_HASH=%LOCAL_HASH: =%
for /f "tokens=*" %%i in ('ssh %REMOTE% "md5sum '%REMOTE_PATH%/index.html' 2>/dev/null | cut -d' ' -f1"') do set REMOTE_HASH=%%i
if not "%LOCAL_HASH%"=="%REMOTE_HASH%" (
    echo [CHANGED] index.html
    scp dist/index.html %REMOTE%:%REMOTE_PATH%/index.html
) else (
    echo [OK] index.html
)

echo.
echo Checking products page...
for /f "tokens=*" %%i in ('certutil -hashfile "dist\products\index.html" MD5 ^| findstr /v ":" ^| findstr /v "CertUtil"') do set LOCAL_HASH=%%i
set LOCAL_HASH=%LOCAL_HASH: =%
for /f "tokens=*" %%i in ('ssh %REMOTE% "md5sum '%REMOTE_PATH%/products/index.html' 2>/dev/null | cut -d' ' -f1"') do set REMOTE_HASH=%%i
if not "%LOCAL_HASH%"=="%REMOTE_HASH%" (
    echo [CHANGED] products/index.html
    scp dist/products/index.html %REMOTE%:%REMOTE_PATH%/products/index.html
) else (
    echo [OK] products/index.html
)

echo.
echo Checking JS files...
for %%f in (dist\_astro\*.js) do (
    set "filename=%%~nxf"
    set "filepath=%%f"
    for /f "tokens=*" %%i in ('certutil -hashfile "%%f" MD5 ^| findstr /v ":" ^| findstr /v "CertUtil"') do set LOCAL_HASH=%%i
    set LOCAL_HASH=!LOCAL_HASH: =!
    for /f "tokens=*" %%i in ('ssh %REMOTE% "md5sum '%REMOTE_PATH%/_astro/!filename!' 2>/dev/null | cut -d' ' -f1"') do set REMOTE_HASH=%%i
    if not "!LOCAL_HASH!"=="!REMOTE_HASH!" (
        echo [CHANGED] _astro/!filename!
        scp "%%f" %REMOTE%:%REMOTE_PATH%/_astro/!filename!
    )
)

echo.
echo ========================================
echo  Deploy Complete!
echo ========================================
