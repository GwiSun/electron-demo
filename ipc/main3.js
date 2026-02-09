const { app, BrowserWindow, Menu, ipcMain } = require('electron/main')
const path = require('node:path')

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 500,
    height: 380,
    webPreferences: {
      preload: path.join(__dirname, 'preload3.js')
    }
  })

  const menu = Menu.buildFromTemplate([
    {
      label: app.name,
      submenu: [
        { label: '+1', click: () => mainWindow.webContents.send('update-counter', 1) },
        { label: '-1', click: () => mainWindow.webContents.send('update-counter', -1) }
      ]
    }
  ])
  Menu.setApplicationMenu(menu)

  mainWindow.loadFile('index3.html')

  ipcMain.on('counter-value', (_event, value) => {
    console.log('当前计数:', value)
  })
}

app.whenReady().then(() => {
  createWindow()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
