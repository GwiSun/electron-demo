# Windows PowerShell 打包脚本 - 使用国内镜像
Write-Host "正在设置 Electron 镜像源..." -ForegroundColor Green
$env:ELECTRON_MIRROR = "https://npmmirror.com/mirrors/electron/"
$env:ELECTRON_BUILDER_CACHE = "./.electron-cache"

Write-Host "开始打包 Windows 版本..." -ForegroundColor Green
npm run build:win

