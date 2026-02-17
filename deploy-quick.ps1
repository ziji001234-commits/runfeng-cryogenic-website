$REMOTE_HOST = "root@45.114.124.25"
$REMOTE_PATH = "/var/www/runfeng/app"
$DIST_PATH = "dist"

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Incremental Deploy Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$coreFiles = @(
    "index.html",
    "products/index.html",
    "_astro/ProductsSection.d9hvsoQA.js"
)

$uploaded = 0
$skipped = 0

foreach ($file in $coreFiles) {
    $localPath = Join-Path $DIST_PATH $file
    $remoteFilePath = "$REMOTE_PATH/$file"
    
    if (Test-Path $localPath) {
        Write-Host "  Uploading: $file" -NoNewline
        
        $remoteDir = Split-Path $remoteFilePath -Parent
        ssh $REMOTE_HOST "mkdir -p '$remoteDir'" 2>$null
        
        $result = scp $localPath "${REMOTE_HOST}:${remoteFilePath}" 2>&1
        if ($LASTEXITCODE -eq 0) {
            Write-Host " [OK]" -ForegroundColor Green
            $uploaded++
        } else {
            Write-Host " [FAILED]" -ForegroundColor Red
        }
    } else {
        Write-Host "  Not found: $file" -ForegroundColor Yellow
        $skipped++
    }
}

Write-Host ""
Write-Host "Uploaded: $uploaded files" -ForegroundColor Green
Write-Host ""
