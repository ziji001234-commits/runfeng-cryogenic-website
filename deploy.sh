#!/bin/bash
# 完整部署脚本 - 同步所有文件到服务器
# 使用方法: ./deploy.sh

set -e

echo "=========================================="
echo "开始部署 Runfeng Cryogenic 网站"
echo "=========================================="

# 服务器配置
SERVER="root@45.114.124.25"
REMOTE_PATH="/var/www/runfeng/app"
LOCAL_PATH="./dist"

# 检查 dist 目录是否存在
if [ ! -d "$LOCAL_PATH" ]; then
    echo "错误: dist 目录不存在，请先运行 npm run build"
    exit 1
fi

echo ""
echo "1. 同步 HTML 文件..."
rsync -avz --delete "$LOCAL_PATH/"*.html "$SERVER:$REMOTE_PATH/"

echo ""
echo "2. 同步 _astro 目录 (CSS/JS)..."
rsync -avz --delete "$LOCAL_PATH/_astro/" "$SERVER:$REMOTE_PATH/_astro/"

echo ""
echo "3. 同步 images 目录..."
rsync -avz --delete "$LOCAL_PATH/images/" "$SERVER:$REMOTE_PATH/images/" 2>/dev/null || echo "  (images 目录为空或不存在)"

echo ""
echo "4. 同步其他静态资源..."
# 同步其他可能存在的目录
for dir in fonts icons; do
    if [ -d "$LOCAL_PATH/$dir" ]; then
        rsync -avz --delete "$LOCAL_PATH/$dir/" "$SERVER:$REMOTE_PATH/$dir/"
    fi
done

echo ""
echo "5. 设置文件权限..."
ssh "$SERVER" "chown -R www-data:www-data $REMOTE_PATH"

echo ""
echo "=========================================="
echo "部署完成!"
echo "网站地址: http://45.114.124.25/"
echo "=========================================="
