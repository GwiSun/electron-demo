const { contextBridge, ipcRenderer } = require('electron')

// 即使禁用了沙盒，仍然推荐使用 contextBridge 来安全地暴露 API

contextBridge.exposeInMainWorld('electronAPI', {
    // 获取沙盒状态
    getSandboxStatus: () => ipcRenderer.invoke('get-sandbox-status'),

    // 获取进程信息
    getProcessInfo: () => {
        return {
            platform: process.platform,
            versions: process.versions,
            sandboxed: process.sandboxed  // 检查是否沙盒化
        }
    }
})

