const { app, BrowserWindow, Tray, Menu, nativeImage, dialog } = require('electron/main')
const path = require('node:path')

let mainWindow
let tray = null
let isQuitting = false

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 700,
  })

  mainWindow.loadFile('tray3.html')

  // 监听窗口关闭事件
  mainWindow.on('close', (event) => {
    if (!isQuitting) {
      event.preventDefault()
      mainWindow.hide()
    }
  })
}

// 创建托盘图标
function createTray() {
  // 使用 base64 创建一个简单的图标
  const icon = nativeImage.createFromDataURL('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAACTSURBVHgBpZKBCYAgEEV/TeAIjuIIbdQIuUGt0CS1gW1iZ2jIVaTnhw+Cvs8/OYDJA4Y8kR3ZR2/kmazxJbpUEfQ/Dm/UG7wVwHkjlQdMFfDdJMFaACebnjJGyDWgcnZu1/lrCrl6NCoEHJBrDwEr5NrT6ko/UV8xdLAC2N49mlc5CylpYh8wCwqrvbBGLoKGvz8Bfq0QPWEUo/EAAAAASUVORK5CYII=')

  tray = new Tray(icon)
  tray.setToolTip('高级托盘菜单示例')

  // 更新托盘菜单
  function updateMenu() {
    const contextMenu = Menu.buildFromTemplate([
      {
        label: '显示窗口',
        enabled: !mainWindow || !mainWindow.isVisible(),
        click: () => {
          if (mainWindow) {
            mainWindow.show()
            mainWindow.focus()
            updateMenu() // 更新菜单状态
          }
        }
      },
      {
        label: '隐藏窗口',
        enabled: mainWindow && mainWindow.isVisible(),
        click: () => {
          if (mainWindow) {
            mainWindow.hide()
            updateMenu() // 更新菜单状态
          }
        }
      },
      { type: 'separator' },
      {
        label: '新建窗口',
        click: () => {
          createWindow()
          updateMenu()
        }
      },
      {
        label: '关于',
        click: () => {
          dialog.showMessageBox(mainWindow, {
            type: 'info',
            title: '关于',
            message: '高级托盘菜单示例',
            detail: '这是一个演示托盘菜单功能的示例应用。'
          })
        }
      },
      { type: 'separator' },
      {
        label: '设置',
        submenu: [
          {
            label: '选项 1',
            type: 'checkbox',
            checked: true,
            click: (item) => {
              console.log('选项 1:', item.checked)
            }
          },
          {
            label: '选项 2',
            type: 'checkbox',
            checked: false,
            click: (item) => {
              console.log('选项 2:', item.checked)
            }
          }
        ]
      },
      { type: 'separator' },
      {
        label: '退出',
        click: () => {
          isQuitting = true
          app.quit()
        }
      }
    ])

    tray.setContextMenu(contextMenu)
  }

  // 初始创建菜单
  updateMenu()

  // 点击托盘图标
  tray.on('click', () => {
    if (mainWindow) {
      if (mainWindow.isVisible()) {
        mainWindow.hide()
      } else {
        mainWindow.show()
        mainWindow.focus()
      }
      updateMenu() // 更新菜单状态
    }
  })

  // 右键点击托盘图标（显示菜单）
  tray.on('right-click', () => {
    tray.popUpContextMenu()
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
})

app.on('before-quit', () => {
  isQuitting = true
})

