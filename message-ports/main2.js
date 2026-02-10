const { app, BrowserWindow, MessageChannelMain } = require('electron/main')
const path = require('node:path')

app.whenReady().then(async () => {
  const mainWindow = new BrowserWindow({
    width: 520,
    height: 400,
    show: false,
    webPreferences: {
      contextIsolation: true,
      preload: path.join(__dirname, 'preload2.js')
    }
  })
  mainWindow.loadFile('index2a.html')

  const secondaryWindow = new BrowserWindow({
    width: 520,
    height: 400,
    show: false,
    webPreferences: {
      contextIsolation: true,
      preload: path.join(__dirname, 'preload2.js')
    }
  })
  secondaryWindow.loadFile('index2b.html')

  const { port1, port2 } = new MessageChannelMain()

  mainWindow.once('ready-to-show', () => {
    mainWindow.show()
    mainWindow.webContents.postMessage('port', null, [port1])
  })
  secondaryWindow.once('ready-to-show', () => {
    secondaryWindow.show()
    secondaryWindow.webContents.postMessage('port', null, [port2])
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
