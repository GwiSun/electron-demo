const { app, BrowserWindow, Tray, Menu, nativeImage } = require('electron/main')
const path = require('node:path')

let mainWindow
let tray = null

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 700,
  })

  mainWindow.loadFile('tray1.html')
}

// 创建托盘图标
function createTray() {
  // 使用 base64 创建一个简单的图标（16x16 红色圆形）
  const icon = nativeImage.createFromDataURL('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAACTSURBVHgBpZKBCYAgEEV/TeAIjuIIbdQIuUGt0CS1gW1iZ2jIVaTnhw+Cvs8/OYDJA4Y8kR3ZR2/kmazxJbpUEfQ/Dm/UG7wVwHkjlQdMFfDdJMFaACebnjJGyDWgcnZu1/lrCrl6NCoEHJBrDwEr5NrT6ko/UV8xdLAC2N49mlc5CylpYh8wCwqrvbBGLoKGvz8Bfq0QPWEUo/EAAAAASUVORK5CYII=')

  // 创建托盘对象
  tray = new Tray(icon)

  // 设置托盘提示文本
  tray.setToolTip('这是一个托盘图标示例')

  // 创建上下文菜单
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
      label: '关于',
      click: () => {
        console.log('关于应用')
      }
    },
    { type: 'separator' },
    {
      label: '退出',
      role: 'quit'
    }
  ])

  // 设置托盘菜单
  tray.setContextMenu(contextMenu)

  // 点击托盘图标时显示/隐藏窗口（可选）
  tray.on('click', () => {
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

