const { contextBridge, ipcRenderer } = require('electron/renderer')

// 安全地暴露通知 API 给渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  showNotification: (title, body, options) => {
    ipcRenderer.send('show-notification', { title, body, options })
  }
})

