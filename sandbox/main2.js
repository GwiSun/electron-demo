const { app, BrowserWindow, ipcMain } = require('electron/main')
const path = require('node:path')

// 案例 2：禁用沙盒（sandbox: false）
// ⚠️ 注意：这会带来安全风险，不推荐在生产环境使用

function createWindow() {
    const mainWindow = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            sandbox: false,  // 禁用沙盒
            preload: path.join(__dirname, 'preload2.js'),
            contextIsolation: true
        }
    })

    mainWindow.loadFile('index2.html')

    // 开发时可以打开开发者工具查看沙盒状态
    // mainWindow.webContents.openDevTools()
}

// 处理获取沙盒状态请求
function handleGetSandboxStatus() {
    return {
        sandboxed: false,
        nodeIntegration: false,
        contextIsolation: true,
        message: '沙盒已禁用（sandbox: false），但 Node.js 集成仍为 false'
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

