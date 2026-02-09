const { contextBridge, ipcRenderer } = require('electron')

// 在沙盒环境下，preload 脚本可以使用有限的 Node.js API
// 这里我们使用 electron 模块的 contextBridge 和 ipcRenderer

contextBridge.exposeInMainWorld('electronAPI', {
    // 读取文件（通过 IPC 调用主进程）
    readFile: (filePath) => ipcRenderer.invoke('read-file', filePath),

    // 获取沙盒状态
    getSandboxStatus: () => ipcRenderer.invoke('get-sandbox-status'),

    // 演示可用的全局对象
    getProcessInfo: () => {
        // 在沙盒环境下，process 对象仍然可用
        return {
            platform: process.platform,
            versions: process.versions,
            sandboxed: process.sandboxed  // 检查是否沙盒化
        }
    }
})

