const { app, BrowserWindow, ipcMain } = require('electron/main')
const path = require('node:path')

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload4.js')
    }
  })

  mainWindow.loadFile('index4.html')

  // 当窗口获得焦点时停止闪烁
  mainWindow.once('focus', () => {
    mainWindow.flashFrame(false)
    console.log('✅ 窗口获得焦点，停止闪烁')
  })

  // 处理来自渲染进程的闪烁请求
  ipcMain.on('flash-frame', (event, shouldFlash) => {
    mainWindow.flashFrame(shouldFlash)
    if (shouldFlash) {
      console.log('✅ 开始闪烁任务栏按钮')
    } else {
      console.log('✅ 停止闪烁任务栏按钮')
    }
  })

  console.log('✅ 闪烁框功能已启用')
  console.log('💡 点击"开始闪烁"按钮可以看到任务栏按钮闪烁')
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
