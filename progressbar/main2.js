const { app, BrowserWindow, ipcMain } = require('electron/main')
const path = require('node:path')

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload2.js')
    }
  })

  mainWindow.loadFile('index2.html')

  // 处理来自渲染进程的进度更新请求
  ipcMain.on('set-progress', (event, progress) => {
    mainWindow.setProgressBar(progress)
  })

  // 处理清除进度条请求
  ipcMain.on('clear-progress', () => {
    mainWindow.setProgressBar(-1)
  })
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

