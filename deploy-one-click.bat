@echo off
REM 一键部署脚本 - 构建并部署到服务器
REM 使用方法: 双击运行 deploy-one-click.bat

echo ==========================================
echo  Runfeng Cryogenic 一键部署
echo ==========================================

set SERVER=root@45.114.124.25
set REMOTE_PATH=/var/www/runfeng/app

echo.
echo [1/4] 安装依赖...
call npm install

echo.
echo [2/4] 构建项目...
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo 构建失败！
    pause
    exit /b 1
)

echo.
echo [3/4] 上传文件到服务器...

echo   - 上传 HTML 文件...
scp dist/*.html %SERVER%:%REMOTE_PATH%/

echo   - 上传 CSS/JS 文件...
scp -r dist/_astro/* %SERVER%:%REMOTE_PATH%/_astro/

echo   - 上传图片文件...
scp -r dist/images/* %SERVER%:%REMOTE_PATH%/images/ 2>nul

echo.
echo [4/4] 设置文件权限...
ssh %SERVER% "chown -R www-data:www-data %REMOTE_PATH%"

echo.
echo ==========================================
echo  部署完成！
echo  网站地址: http://45.114.124.25/
echo ==========================================
echo.
pause
