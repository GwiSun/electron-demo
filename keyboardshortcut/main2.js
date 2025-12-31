const { app, BrowserWindow, dialog, globalShortcut } = require('electron/main')
const path = require('node:path')

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
  })

  mainWindow.loadFile('index2.html')
}

app.whenReady().then(() => {
  createWindow()

  // 注册全局快捷键
  const ret = globalShortcut.register('CommandOrControl+Alt+R', () => {
    dialog.showMessageBox({ 
      type: 'info',
      title: '全局快捷键',
      message: 'Hello World!',
      detail: '这个快捷键即使在应用失去焦点时也能工作！'
    })
  })

  if (!ret) {
    console.log('全局快捷键注册失败')
  } else {
    console.log('全局快捷键注册成功: CommandOrControl+Alt+R')
  }

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// 应用退出时取消注册所有全局快捷键
app.on('will-quit', () => {
  globalShortcut.unregisterAll()
  console.log('已取消注册所有全局快捷键')
})

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit()
})