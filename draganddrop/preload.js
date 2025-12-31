const { contextBridge, ipcRenderer } = require('electron/renderer')

// 安全地暴露拖放 API 给渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  startDrag: (fileName) => {
    ipcRenderer.send('ondragstart', fileName)
  }
})


