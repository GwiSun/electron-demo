const { contextBridge } = require('electron')

// WebView 示例不需要暴露太多 API，因为 webview 标签有自己的 API
contextBridge.exposeInMainWorld('electronAPI', {
  // 可以在这里添加一些辅助函数
  log: (message) => {
    console.log('[Preload]', message)
  }
})
