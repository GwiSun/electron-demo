const { app, BrowserWindow, Menu } = require('electron/main')
const path = require('node:path')

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 700,
  })

  // 创建上下文菜单
  const contextMenu = Menu.buildFromTemplate([
    { role: 'copy', label: '复制' },
    { role: 'cut', label: '剪切' },
    { role: 'paste', label: '粘贴' },
    { type: 'separator' },
    { role: 'selectAll', label: '全选' }
  ])

  // 在主进程中监听 context-menu 事件
  win.webContents.on('context-menu', (_event, params) => {
    // 只在可编辑元素上显示菜单
    if (params.isEditable) {
      contextMenu.popup()
    }
  })

  win.loadFile('context1.html')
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

