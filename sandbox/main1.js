const { app, BrowserWindow, ipcMain } = require('electron/main')
const path = require('node:path')
const fs = require('node:fs/promises')

// 案例 1：默认沙盒（Electron 20+ 默认行为）
// 不设置 sandbox 选项，使用默认值（true）

function createWindow() {
    const mainWindow = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            // 不设置 sandbox，使用默认值（Electron 20+ 默认为 true）
            preload: path.join(__dirname, 'preload1.js'),
            contextIsolation: true  // 上下文隔离（Electron 12+ 默认启用）
        }
    })

    mainWindow.loadFile('index1.html')

    // 开发时可以打开开发者工具查看沙盒状态
    // mainWindow.webContents.openDevTools()
}

// 处理文件读取请求（渲染进程通过 IPC 调用）
async function handleReadFile(event, filePath) {
    try {
        const content = await fs.readFile(filePath, 'utf-8')
        return { success: true, content }
    } catch (error) {
        return { success: false, error: error.message }
    }
}

// 处理获取沙盒状态请求
function handleGetSandboxStatus() {
    return {
        sandboxed: true,
        nodeIntegration: false,
        contextIsolation: true,
        message: '这是默认沙盒模式（Electron 20+ 默认行为）'
    }
}

app.whenReady().then(() => {
    // 注册 IPC 处理器
    ipcMain.handle('read-file', handleReadFile)
    ipcMain.handle('get-sandbox-status', handleGetSandboxStatus)

    createWindow()

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow()
    })
})

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
})

