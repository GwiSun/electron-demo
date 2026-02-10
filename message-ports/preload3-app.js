const { contextBridge, ipcRenderer } = require('electron')

// 不能把 port 直接传给渲染进程（会丢 postMessage 等），在 preload 里持有 port 并暴露封装函数
let port = null
let messageCallback = null

ipcRenderer.on('provide-worker-channel', (event) => {
  port = event.ports[0]
  if (messageCallback) port.onmessage = (ev) => messageCallback(ev.data)
})

contextBridge.exposeInMainWorld('electronAPI', {
  requestWorkerChannel: () => ipcRenderer.send('request-worker-channel'),
  postMessage: (data) => {
    if (port) port.postMessage(data)
  },
  onMessage: (callback) => {
    messageCallback = callback
    if (port) port.onmessage = (ev) => callback(ev.data)
  }
})
