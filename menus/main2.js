const { app, BrowserWindow, Menu, shell } = require('electron/main')
const path = require('node:path')

let mainWindow

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 700,
  })

  mainWindow.loadFile('index2.html')
}

// 使用标准操作系统菜单角色（更简单）
const template = [
  // macOS 需要应用菜单
  ...(process.platform === 'darwin'
    ? [{ role: 'appMenu' }]
    : []),
  { role: 'fileMenu' },    // 文件菜单（包含新建、打开、保存等）
  { role: 'editMenu' },   // 编辑菜单（包含撤销、复制、粘贴等）
  { role: 'viewMenu' },   // 查看菜单（包含重新加载、缩放等）
  { role: 'windowMenu' }, // 窗口菜单（包含最小化、关闭等）
  // 帮助菜单（可以自定义）
  {
    role: 'help',
    submenu: [
      {
        label: '学习更多',
        click: async () => {
          await shell.openExternal('https://www.electronjs.org')
        }
      }
    ]
  }
]

const menu = Menu.buildFromTemplate(template)
Menu.setApplicationMenu(menu)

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

