const { app, BrowserWindow, ipcMain, MessageChannelMain } = require('electron/main')
const path = require('node:path')

let workerWindow = null

app.whenReady().then(async () => {
  workerWindow = new BrowserWindow({
    show: false,
    webPreferences: {
      contextIsolation: true,
      preload: path.join(__dirname, 'preload3-worker.js')
    }
  })
  await workerWindow.loadFile('worker3.html')

  const mainWindow = new BrowserWindow({
    width: 520,
    height: 420,
    webPreferences: {
      contextIsolation: true,
      preload: path.join(__dirname, 'preload3-app.js')
    }
  })
  mainWindow.loadFile('index3.html')

  // 主窗口请求 worker 通道时，建立 MessageChannel，一端给 worker，一端给主窗口
  ipcMain.on('request-worker-channel', (event) => {
    const { port1, port2 } = new MessageChannelMain()
    workerWindow.webContents.postMessage('new-client', null, [port1])
    event.sender.postMessage('provide-worker-channel', null, [port2])
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
