const { app, BrowserWindow, ipcMain, Menu } = require('electron/main')
const path = require('node:path')

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, 'preload-context.js')
    }
  })

  win.loadFile('context2.html')

  // 创建上下文菜单
  const contextMenu = Menu.buildFromTemplate([
    { role: 'copy', label: '复制' },
    { role: 'cut', label: '剪切' },
    { role: 'paste', label: '粘贴' },
    { type: 'separator' },
    { role: 'selectAll', label: '全选' }
  ])

  // 监听来自渲染进程的上下文菜单请求
  ipcMain.on('show-context-menu', (event) => {
    contextMenu.popup({
      window: BrowserWindow.fromWebContents(event.sender)
    })
  })
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit()
})

