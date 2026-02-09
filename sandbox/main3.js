const { app, BrowserWindow, ipcMain } = require('electron/main')
const path = require('node:path')

// 案例 3：全局启用沙盒（app.enableSandbox）
// 注意：此 API 必须在应用的 ready 事件之前调用

// ⚠️ 重要：必须在 app.whenReady() 之前调用
app.enableSandbox()

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      // 即使这里设置 sandbox: false，也会被 app.enableSandbox() 覆盖
      sandbox: false,  // 这个设置会被 app.enableSandbox() 覆盖
      preload: path.join(__dirname, 'preload3.js'),
      contextIsolation: true
    }
  })

  mainWindow.loadFile('index3.html')
  
  // 开发时可以打开开发者工具查看沙盒状态
  // mainWindow.webContents.openDevTools()
}

// 处理获取沙盒状态请求
function handleGetSandboxStatus() {
  return {
    sandboxed: true,  // 即使设置了 sandbox: false，也会被强制为 true
    nodeIntegration: false,
    contextIsolation: true,
    message: '全局强制启用沙盒（app.enableSandbox()），即使设置了 sandbox: false 也会被覆盖'
  }
}

app.whenReady().then(() => {
  // 注册 IPC 处理器
  ipcMain.handle('get-sandbox-status', handleGetSandboxStatus)
  
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

