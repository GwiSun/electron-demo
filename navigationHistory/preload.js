const { contextBridge, ipcRenderer } = require('electron/renderer')

// 安全地暴露导航历史 API 给渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  goBack: () => ipcRenderer.invoke('nav:back'),
  goForward: () => ipcRenderer.invoke('nav:forward'),
  canGoBack: () => ipcRenderer.invoke('nav:canGoBack'),
  canGoForward: () => ipcRenderer.invoke('nav:canGoForward'),
  loadURL: (url) => ipcRenderer.invoke('nav:loadURL', url),
  getCurrentURL: () => ipcRenderer.invoke('nav:getCurrentURL'),
  getHistory: () => ipcRenderer.invoke('nav:getHistory'),
  getActiveIndex: () => ipcRenderer.invoke('nav:getActiveIndex'),
  goToIndex: (index) => ipcRenderer.invoke('nav:goToIndex', index),
  goToOffset: (offset) => ipcRenderer.invoke('nav:goToOffset', offset),
  onNavigationUpdate: (callback) => {
    ipcRenderer.on('nav:updated', () => callback())
  }
})

