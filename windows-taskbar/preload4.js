const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  flashFrame: (shouldFlash) => {
    ipcRenderer.send('flash-frame', shouldFlash)
  }
})
