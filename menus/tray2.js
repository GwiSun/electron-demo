const { app, BrowserWindow, Tray, Menu, nativeImage, dialog } = require('electron/main')
const path = require('node:path')

let mainWindow
let tray = null

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 700,
  })

  mainWindow.loadFile('tray2.html')

  // 监听窗口关闭事件
  mainWindow.on('close', (event) => {
    // 在 Windows/Linux 上，点击关闭按钮时最小化到托盘
    if (process.platform !== 'darwin') {
      if (!app.isQuiting) {
        event.preventDefault()
        mainWindow.hide()
        
        // 显示通知（如果支持）
        if (tray) {
          tray.displayBalloon({
            title: '应用已最小化到托盘',
            content: '点击托盘图标可以重新打开窗口'
          })
        }
      }
    }
  })

  // 监听窗口最小化事件
  mainWindow.on('minimize', (event) => {
    // 最小化时隐藏窗口（可选）
    // event.preventDefault()
    // mainWindow.hide()
  })
}

// 创建托盘图标
function createTray() {
  // 使用 base64 创建一个简单的图标
  const icon = nativeImage.createFromDataURL('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAACTSURBVHgBpZKBCYAgEEV/TeAIjuIIbdQIuUGt0CS1gW1iZ2jIVaTnhw+Cvs8/OYDJA4Y8kR3ZR2/kmazxJbpUEfQ/Dm/UG7wVwHkjlQdMFfDdJMFaACebnjJGyDWgcnZu1/lrCrl6NCoEHJBrDwEr5NrT6ko/UV8xdLAC2N49mlc5CylpYh8wCwqrvbBGLoKGvz8Bfq0QPWEUo/EAAAAASUVORK5CYII=')

  tray = new Tray(icon)
  tray.setToolTip('最小化到托盘示例')

  const contextMenu = Menu.buildFromTemplate([
    {
      label: '显示窗口',
      click: () => {
        if (mainWindow) {
          mainWindow.show()
          mainWindow.focus()
        }
      }
    },
    {
      label: '隐藏窗口',
      click: () => {
        if (mainWindow) {
          mainWindow.hide()
        }
      }
    },
    { type: 'separator' },
    {
      label: '退出应用',
      click: () => {
        app.isQuiting = true
        app.quit()
      }
    }
  ])

  tray.setContextMenu(contextMenu)

  // 双击托盘图标显示/隐藏窗口
  tray.on('double-click', () => {
    if (mainWindow) {
      if (mainWindow.isVisible()) {
        mainWindow.hide()
      } else {
        mainWindow.show()
        mainWindow.focus()
      }
    }
  })
}

app.whenReady().then(() => {
  createWindow()
  createTray()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  // 不退出应用，保持托盘图标活跃
  // 这样即使所有窗口关闭，应用仍然在运行
})

// 应用退出前清理
app.on('before-quit', () => {
  app.isQuiting = true
})

