const { app, BrowserWindow, utilityProcess: forkUtilityProcess } = require('electron/main')
const path = require('node:path')

let utilityProcess = null

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload1.js')
    }
  })

  mainWindow.loadFile('index1.html')

  // 等页面加载完成后再创建效率进程，避免渲染进程错过消息
  mainWindow.webContents.once('did-finish-load', () => {
    utilityProcess = forkUtilityProcess.fork(path.join(__dirname, 'utility1.js'))
    utilityProcess.on('message', (message) => {
      console.log('收到效率进程消息:', message)
      mainWindow.webContents.send('utility-message', message)
    })
    utilityProcess.on('exit', (code) => {
      console.log('效率进程已退出，退出码:', code)
      mainWindow.webContents.send('utility-exit', code)
      utilityProcess = null
    })
    utilityProcess.on('spawn', () => {
      console.log('✅ 效率进程已启动')
      mainWindow.webContents.send('utility-spawn')
    })
  })

  // 处理来自渲染进程的请求
  const { ipcMain } = require('electron/main')
  ipcMain.on('send-to-utility', (event, data) => {
    if (utilityProcess && !utilityProcess.killed) {
      utilityProcess.postMessage(data)
    }
  })

  ipcMain.on('restart-utility', () => {
    if (utilityProcess && !utilityProcess.killed) {
      utilityProcess.kill()
    }
    utilityProcess = forkUtilityProcess.fork(path.join(__dirname, 'utility1.js'))
    setupUtilityListeners(mainWindow)
  })
}

function setupUtilityListeners(mainWindow) {
  utilityProcess.on('message', (message) => {
    mainWindow.webContents.send('utility-message', message)
  })

  utilityProcess.on('exit', (code) => {
    mainWindow.webContents.send('utility-exit', code)
    utilityProcess = null
  })

  utilityProcess.on('spawn', () => {
    mainWindow.webContents.send('utility-spawn')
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
  if (utilityProcess && !utilityProcess.killed) {
    utilityProcess.kill()
  }
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
