const { app, BrowserWindow, ipcMain } = require('electron/main')
const path = require('node:path')

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 560,
    height: 420,
    webPreferences: {
      contextIsolation: true,
      preload: path.join(__dirname, 'preload1.js')
    }
  })
  mainWindow.loadFile('index1.html')
}

app.whenReady().then(() => {
  // 渲染进程通过 postMessage 把 MessagePort 发过来（只有 postMessage 能传 port）
  ipcMain.on('port', (event) => {
    const port = event.ports[0]
    // 主进程里变成 MessagePortMain，用 Node 风格 .on('message', ...)
    port.on('message', (e) => {
      console.log('主进程收到:', e.data)
      port.postMessage({ received: true, echo: e.data })
    })
    port.start()
  })
  createWindow()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
