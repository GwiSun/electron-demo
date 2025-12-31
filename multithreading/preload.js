const { contextBridge } = require('electron/renderer')

// 预加载脚本，可以在这里暴露安全的 API
contextBridge.exposeInMainWorld('electronAPI', {
  // 如果需要，可以在这里添加 API
})

