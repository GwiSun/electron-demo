const { contextBridge, ipcRenderer } = require('electron')

// 在 preload 里创建 MessageChannel 并发送 port1，避免从渲染进程传 port 导致 "Invalid value for transfer"
const channel = new MessageChannel()
const port1 = channel.port1
const port2 = channel.port2
ipcRenderer.postMessage('port', null, [port1])

// contextBridge 不能直接暴露 MessagePort（会丢 postMessage 等原生方法），改为暴露封装函数
contextBridge.exposeInMainWorld('electronAPI', {
  postMessage: (data) => port2.postMessage(data),
  onMessage: (callback) => {
    port2.onmessage = (e) => callback(e.data)
  }
})
