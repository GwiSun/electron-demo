const { app, BrowserWindow, ipcMain } = require('electron/main')
const path = require('node:path')

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 560,
    height: 420,
    webPreferences: {
      contextIsolation: true,
      preload: path.join(__dirname, 'preload4.js')
    }
  })
  mainWindow.loadFile('index4.html')
}

app.whenReady().then(() => {
  // 回复流：渲染进程发一个 port 过来，主进程连续 postMessage 多次后 close
  ipcMain.on('give-me-a-stream', (event, msg) => {
    const [replyPort] = event.ports
    for (let i = 0; i < msg.count; i++) {
      replyPort.postMessage(msg.element)
    }
    replyPort.close()
  })
  createWindow()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
