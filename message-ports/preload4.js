const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  sendStreamPort: (channel, message, port) => ipcRenderer.postMessage(channel, message, [port])
})
