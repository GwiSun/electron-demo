const { app, BrowserWindow, net } = require('electron/main')
const path = require('node:path')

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

  // 在主进程中检测在线/离线状态
  function checkOnlineStatus() {
    // 方法1：使用 net.isOnline()
    const isOnline1 = net.isOnline()
    console.log('方法1 - net.isOnline():', isOnline1)

    // 方法2：使用 net.online 属性
    const isOnline2 = net.online
    console.log('方法2 - net.online:', isOnline2)

    // 发送状态到渲染进程
    mainWindow.webContents.send('online-status-changed', {
      isOnline: isOnline1,
      method: 'main-process'
    })
  }

  // 定期检查在线状态
  setInterval(checkOnlineStatus, 3000)

  // 初始检查
  checkOnlineStatus()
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

