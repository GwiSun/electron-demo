const { contextBridge, ipcRenderer } = require('electron')

// 在 preload 里创建 MessageChannel 并发送 port2，避免从渲染进程传 port 导致 "Invalid value for transfer"
contextBridge.exposeInMainWorld('electronAPI', {
  requestStream: (payload, onData, onClose) => {
    const { port1, port2 } = new MessageChannel()
    port1.onmessage = (e) => onData(e.data)
    port1.onclose = () => onClose && onClose()
    port1.start()
    ipcRenderer.postMessage('give-me-a-stream', payload, [port2])
  }
})
