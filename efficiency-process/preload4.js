const { contextBridge, ipcRenderer } = require('electron')

let rendererPort = null

// 监听主进程发送的消息端口
ipcRenderer.on('main-port', (event) => {
  // 接收消息端口
  rendererPort = event.ports[0]
  
  rendererPort.on('message', (event) => {
    // 将消息转发到渲染进程
    window.dispatchEvent(new CustomEvent('utility-message', { detail: event.data }))
  })
  
  rendererPort.start()
  
  console.log('✅ 渲染进程收到消息端口')
})

contextBridge.exposeInMainWorld('electronAPI', {
  sendToUtility: (data) => {
    if (rendererPort) {
      rendererPort.postMessage(data)
    }
  },
  onUtilityMessage: (callback) => {
    window.addEventListener('utility-message', (event) => {
      callback(event.detail)
    })
  },
  onUtilityExit: (callback) => {
    ipcRenderer.on('utility-exit', (event, code) => {
      callback(code)
    })
  }
})
