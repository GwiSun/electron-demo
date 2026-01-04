const { contextBridge, ipcRenderer } = require('electron/renderer')

// 安全地暴露 API 给渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  onOnlineStatusChanged: (callback) => {
    ipcRenderer.on('online-status-changed', (event, data) => callback(data))
  }
})

