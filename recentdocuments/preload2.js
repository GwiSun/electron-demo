const { contextBridge, ipcRenderer } = require('electron/renderer')

// 安全地暴露最近文档 API 给渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  getRecentDocuments: () => ipcRenderer.invoke('get-recent-documents'),
  addRecentDocument: (filePath) => ipcRenderer.invoke('add-recent-document', filePath),
  clearRecentDocuments: () => ipcRenderer.invoke('clear-recent-documents')
})

