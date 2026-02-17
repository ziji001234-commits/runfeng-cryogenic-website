@echo off
REM 完整部署脚本 - 同步所有文件到服务器
REM 使用方法: deploy.bat

echo ==========================================
echo 开始部署 Runfeng Cryogenic 网站
echo ==========================================

set SERVER=root@45.114.124.25
set REMOTE_PATH=/var/www/runfeng/app
set LOCAL_PATH=dist

REM 检查 dist 目录是否存在
if not exist "%LOCAL_PATH%" (
    echo 错误: dist 目录不存在，请先运行 npm run build
    exit /b 1
)

echo.
echo 1. 同步 HTML 文件...
scp %LOCAL_PATH%/*.html %SERVER%:%REMOTE_PATH%/

echo.
echo 2. 同步 _astro 目录 (CSS/JS)...
scp -r %LOCAL_PATH%/_astro/* %SERVER%:%REMOTE_PATH%/_astro/

echo.
echo 3. 同步 images 目录...
if exist "%LOCAL_PATH%\images" (
    scp -r %LOCAL_PATH%/images/* %SERVER%:%REMOTE_PATH%/images/
) else (
    echo   (images 目录为空或不存在)
)

echo.
echo 4. 同步其他静态资源...
if exist "%LOCAL_PATH%\fonts" (
    scp -r %LOCAL_PATH%/fonts/* %SERVER%:%REMOTE_PATH%/fonts/
)
if exist "%LOCAL_PATH%\icons" (
    scp -r %LOCAL_PATH%/icons/* %SERVER%:%REMOTE_PATH%/icons/
)

echo.
echo 5. 设置文件权限...
ssh %SERVER% "chown -R www-data:www-data %REMOTE_PATH%"

echo.
echo ==========================================
echo 部署完成!
echo 网站地址: http://45.114.124.25/
echo ==========================================
