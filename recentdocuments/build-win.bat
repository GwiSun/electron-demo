@echo off
REM Windows 打包脚本 - 使用国内镜像
echo 正在设置 Electron 镜像源...
set ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/
set ELECTRON_BUILDER_CACHE=./.electron-cache

echo 开始打包 Windows 版本...
call npm run build:win

pause

