const { app, BrowserWindow, nativeImage, ipcMain } = require('electron/main')
const path = require('node:path')

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload3.js')
    }
  })

  mainWindow.loadFile('index3.html')

  // 创建叠加图标（根据状态使用不同的图标文件）
  function createOverlayIcon(status) {
    const fs = require('node:fs')
    const statusIconPath = path.join(__dirname, `overlay-icon-${status}.png`)
    const defaultIconPath = path.join(__dirname, 'overlay-icon.png')
    
    // 优先使用状态特定的图标文件
    if (fs.existsSync(statusIconPath)) {
      const icon = nativeImage.createFromPath(statusIconPath)
      if (!icon.isEmpty()) {
        return icon.resize({ width: 16, height: 16 })
      }
    }
    
    // 使用默认图标
    if (fs.existsSync(defaultIconPath)) {
      const icon = nativeImage.createFromPath(defaultIconPath)
      if (!icon.isEmpty()) {
        return icon.resize({ width: 16, height: 16 })
      }
    }
    
    // 备用方案：使用应用图标
    return nativeImage.createFromPath(process.execPath)
  }

  // 设置初始叠加图标（只在 Windows 上）
  if (process.platform === 'win32') {
    mainWindow.setOverlayIcon(createOverlayIcon('online'), '在线状态')
  }

  // 处理来自渲染进程的叠加图标更新请求
  ipcMain.on('set-overlay', (event, status, description) => {
    if (process.platform === 'win32') {
      mainWindow.setOverlayIcon(createOverlayIcon(status), description || '状态指示')
    }
  })

  // 处理清除叠加图标请求
  ipcMain.on('clear-overlay', () => {
    if (process.platform === 'win32') {
      mainWindow.setOverlayIcon(null, '')
    }
  })
}

app.whenReady().then(() => {
  if (process.platform === 'win32') {
    app.setAppUserModelId('com.electron.windows-taskbar-overlay')
  }

  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
