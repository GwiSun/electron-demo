const { app, BrowserWindow, Notification, ipcMain } = require('electron/main')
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
  
  // 处理来自渲染进程的通知请求
  ipcMain.on('show-notification', (event, { title, body, options }) => {
    showNotification(title, body, options)
  })
}

// 显示通知的函数
function showNotification(title, body, options = {}) {
  const notification = new Notification({
    title: title,
    body: body,
    ...options
  })
  
  notification.show()
  
  // 监听通知点击事件
  notification.on('click', () => {
    console.log('通知被点击了:', title)
  })
  
  return notification
}

app.whenReady().then(() => {
  // 设置 AppUserModelID（Windows 需要）
  if (process.platform === 'win32') {
    app.setAppUserModelId(app.getName())
  }
  
  createWindow()
  
  // 应用启动后显示一个欢迎通知
  setTimeout(() => {
    showNotification(
      '欢迎使用通知示例',
      '这是从主进程发送的通知'
    )
  }, 1000)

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
