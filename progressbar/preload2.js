const { contextBridge, ipcRenderer } = require('electron/renderer')

// 安全地暴露进度条 API 给渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  setProgress: (progress) => {
    ipcRenderer.send('set-progress', progress)
  },
  clearProgress: () => {
    ipcRenderer.send('clear-progress')
  }
})

