const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  // 加载 URL
  loadURL: (url) => {
    ipcRenderer.send('webview-load-url', url)
  },

  // 后退
  goBack: () => {
    ipcRenderer.send('webview-go-back')
  },

  // 前进
  goForward: () => {
    ipcRenderer.send('webview-go-forward')
  },

  // 刷新
  reload: () => {
    ipcRenderer.send('webview-reload')
  },

  // 监听加载状态
  onLoading: (callback) => {
    ipcRenderer.on('webview-loading', (event, isLoading) => {
      callback(isLoading)
    })
  },

  // 监听标题变化
  onTitle: (callback) => {
    ipcRenderer.on('webview-title', (event, title) => {
      callback(title)
    })
  },

  // 监听 URL 变化
  onURL: (callback) => {
    ipcRenderer.on('webview-url', (event, url) => {
      callback(url)
    })
  }
})
