const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  setOverlay: (status, description) => {
    ipcRenderer.send('set-overlay', status, description)
  },
  clearOverlay: () => {
    ipcRenderer.send('clear-overlay')
  }
})
