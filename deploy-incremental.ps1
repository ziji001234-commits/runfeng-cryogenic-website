param(
    [switch]$All
)

$localDist = "dist"
$remoteHost = "root@45.114.124.25"
$remotePath = "/var/www/runfeng/app"

$coreExtensions = @("*.html", "*.js", "*.css", "*.xml", "*.json")

if ($All) {
    Write-Host "Uploading all files..." -ForegroundColor Cyan
    & scp -r dist/* root@45.114.124.25:/var/www/runfeng/app/
    exit
}

Write-Host "Scanning for changed core files..." -ForegroundColor Cyan

$localFiles = @()
foreach ($ext in $coreExtensions) {
    $localFiles += Get-ChildItem -Path $localDist -Recurse -Filter $ext -File
}

$changedCount = 0
foreach ($file in $localFiles) {
    $relativePath = $file.FullName.Substring((Get-Item $localDist).FullName.Length + 1)
    $relativePath = $relativePath -replace '\\', '/'
    
    $localHash = (Get-FileHash -Path $file.FullName -Algorithm MD5).Hash.ToLower()
    
    $remoteHash = ssh $remoteHost "md5sum '$remotePath/$relativePath' 2>/dev/null | cut -d' ' -f1" 2>$null
    
    if ($remoteHash -ne $localHash) {
        Write-Host "  Changed: $relativePath" -ForegroundColor Yellow
        $remoteDir = Split-Path -Path "$remotePath/$relativePath" -Parent
        ssh $remoteHost "mkdir -p '$remoteDir'" 2>$null
        scp $file.FullName "${remoteHost}:${remotePath}/${relativePath}"
        $changedCount++
    }
}

if ($changedCount -eq 0) {
    Write-Host "`nNo changes detected in core files." -ForegroundColor Green
} else {
    Write-Host "`nUploaded $changedCount changed files." -ForegroundColor Green
}
