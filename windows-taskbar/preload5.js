const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  onThumbnailButtonClick: (callback) => {
    ipcRenderer.on('thumbnail-button-click', (event, action) => {
      callback(action)
    })
  },
  setOverlay: (status, description) => {
    ipcRenderer.send('set-overlay', status, description)
  },
  clearOverlay: () => {
    ipcRenderer.send('clear-overlay')
  },
  flashFrame: (shouldFlash) => {
    ipcRenderer.send('flash-frame', shouldFlash)
  }
})
