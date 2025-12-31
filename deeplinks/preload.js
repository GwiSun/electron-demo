const { contextBridge, ipcRenderer } = require('electron/renderer')

// 安全地暴露 IPC 通信给渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  onDeepLink: (callback) => {
    ipcRenderer.on('deep-link-received', (event, data) => callback(data))
  }
})

