const { app, BrowserWindow } = require('electron')

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      // Electron 9+ 默认启用拼写检查器，但为了兼容性，这里显式启用
      spellcheck: true,
      nodeIntegration: false,
      contextIsolation: true
    }
  })

  // 设置拼写检查器使用的语言（美式英语）
  // 默认情况下，拼写检查器会使用与操作系统区域匹配的语言
  win.webContents.session.setSpellCheckerLanguages(['en-US'])

  win.loadFile('index1.html')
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

