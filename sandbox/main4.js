const { app, BrowserWindow, ipcMain } = require('electron/main')
const path = require('node:path')

// 案例 4：沙盒环境下的 Preload 脚本演示
// 展示在沙盒环境下，preload 脚本可以使用的有限 Node.js API

function createWindow() {
    const mainWindow = new BrowserWindow({
        width: 900,
        height: 700,
        webPreferences: {
            // 使用默认沙盒（true）
            preload: path.join(__dirname, 'preload4.js'),
            contextIsolation: true
        }
    })

    mainWindow.loadFile('index4.html')

    // 开发时可以打开开发者工具查看
    // mainWindow.webContents.openDevTools()
}

// 处理获取可用模块列表请求
function handleGetAvailableModules() {
    return {
        available: [
            'electron (部分模块)',
            'events',
            'timers',
            'url'
        ],
        unavailable: [
            'fs',
            'path',
            'child_process',
            'os',
            'crypto',
            'http',
            'https',
            '... 等其他大部分 Node.js 模块'
        ],
        globalObjects: [
            'Buffer',
            'process',
            'clearImmediate',
            'setImmediate'
        ]
    }
}

// 处理测试 IPC 通信
function handleTestIPC(event, message) {
    return {
        success: true,
        received: message,
        timestamp: new Date().toISOString(),
        reply: `主进程收到消息：${message}`
    }
}

app.whenReady().then(() => {
    // 注册 IPC 处理器
    ipcMain.handle('get-available-modules', handleGetAvailableModules)
    ipcMain.handle('test-ipc', handleTestIPC)

    createWindow()

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow()
    })
})

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
})

