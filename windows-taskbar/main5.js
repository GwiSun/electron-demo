const { app, BrowserWindow, nativeImage, ipcMain } = require('electron/main')
const path = require('node:path')

// 创建占位图标（简单的 16x16 图标）
function createPlaceholderIcon() {
  const iconData = 'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAACTSURBVHgBpZKBCYAgEEV/TeAIjuIIbdQIuUGt0CS1gW1iZ2jIVaTnhw+Cvs8/OYDJA4Y8kR3ZR2/kmazxJbpUEfQ/Dm/UG7wVwHkjlQdMFfDdJMFaACebnjJGyDWgcnZu1/lrCrl6NCoEHJBrDwEr5NrT6ko/UV8xdLAC2N49mlc5CylpYh8wCwqrvbBGLoKGvz8Bfq0QPWEUo/EAAAAASUVORK5CYII='
  return nativeImage.createFromDataURL(`data:image/png;base64,${iconData}`)
}

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload5.js')
    }
  })

  mainWindow.loadFile('index5.html')

  // 1. 设置用户任务（JumpList）- 只在 Windows 上
  if (process.platform === 'win32') {
    app.setUserTasks([
      {
        program: process.execPath,
        arguments: '--new-window',
        iconPath: process.execPath,
        iconIndex: 0,
        title: '新建窗口',
        description: '创建一个新窗口'
      },
      {
        program: process.execPath,
        arguments: '--settings',
        iconPath: process.execPath,
        iconIndex: 0,
        title: '设置',
        description: '打开设置窗口'
      }
    ])
  }

  // 2. 设置缩略图工具栏按钮 - 只在 Windows 上
  if (process.platform === 'win32') {
    const iconPath = process.execPath
    let thumbarIcon
    
    try {
      thumbarIcon = nativeImage.createFromPath(iconPath)
      if (thumbarIcon.isEmpty()) {
        thumbarIcon = createPlaceholderIcon()
      }
    } catch (error) {
      thumbarIcon = createPlaceholderIcon()
    }
    
    mainWindow.setThumbarButtons([
      {
        tooltip: '播放',
        icon: thumbarIcon,
        click() {
          mainWindow.webContents.send('thumbnail-button-click', 'play')
        }
      },
      {
        tooltip: '暂停',
        icon: thumbarIcon,
        click() {
          mainWindow.webContents.send('thumbnail-button-click', 'pause')
        }
      }
    ])
  }

  // 3. 设置初始叠加图标（使用与案例3相同的逻辑）
  function createOverlayIcon(status) {
    const fs = require('node:fs')
    const statusIconPath = path.join(__dirname, `overlay-icon-${status}.png`)
    const defaultIconPath = path.join(__dirname, 'overlay-icon.png')
    
    if (fs.existsSync(statusIconPath)) {
      const icon = nativeImage.createFromPath(statusIconPath)
      if (!icon.isEmpty()) {
        return icon.resize({ width: 16, height: 16 })
      }
    }
    
    if (fs.existsSync(defaultIconPath)) {
      const icon = nativeImage.createFromPath(defaultIconPath)
      if (!icon.isEmpty()) {
        return icon.resize({ width: 16, height: 16 })
      }
    }
    
    return nativeImage.createFromPath(process.execPath)
  }

  if (process.platform === 'win32') {
    mainWindow.setOverlayIcon(createOverlayIcon('online'), '在线状态')
  }

  // 4. 当窗口获得焦点时停止闪烁
  mainWindow.once('focus', () => {
    if (process.platform === 'win32') {
      mainWindow.flashFrame(false)
    }
  })

  // IPC 处理
  ipcMain.on('set-overlay', (event, status, description) => {
    if (process.platform === 'win32') {
      mainWindow.setOverlayIcon(createOverlayIcon(status), description || '状态指示')
    }
  })

  ipcMain.on('clear-overlay', () => {
    if (process.platform === 'win32') {
      mainWindow.setOverlayIcon(null, '')
    }
  })

  ipcMain.on('flash-frame', (event, shouldFlash) => {
    if (process.platform === 'win32') {
      mainWindow.flashFrame(shouldFlash)
    }
  })
}

app.whenReady().then(() => {
  if (process.platform === 'win32') {
    app.setAppUserModelId('com.electron.windows-taskbar-complete')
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
