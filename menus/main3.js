const { app, BrowserWindow, Menu } = require('electron/main')
const path = require('node:path')

let mainWindow

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 700,
  })

  mainWindow.loadFile('index3.html')

  // Windows/Linux: 为特定窗口设置菜单
  if (process.platform !== 'darwin') {
    const windowMenu = Menu.buildFromTemplate([
      {
        label: '自定义菜单',
        submenu: [
          {
            label: '窗口操作',
            submenu: [
              {
                label: '最小化',
                click: () => {
                  mainWindow.minimize()
                }
              },
              {
                label: '最大化',
                click: () => {
                  if (mainWindow.isMaximized()) {
                    mainWindow.unmaximize()
                  } else {
                    mainWindow.maximize()
                  }
                }
              },
              {
                label: '关闭',
                click: () => {
                  mainWindow.close()
                }
              }
            ]
          },
          { type: 'separator' },
          {
            label: '复制',
            role: 'copy'
          },
          {
            label: '粘贴',
            role: 'paste'
          }
        ]
      }
    ])
    
    // 为这个窗口设置菜单
    mainWindow.setMenu(windowMenu)
  }
}

app.whenReady().then(() => {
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

