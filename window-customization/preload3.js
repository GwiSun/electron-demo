const { contextBridge } = require('electron')

// 窗口交互示例不需要暴露太多 API
contextBridge.exposeInMainWorld('electronAPI', {
  // 可以在这里添加一些辅助函数
})
