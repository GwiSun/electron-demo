const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  onThumbnailButtonClick: (callback) => {
    ipcRenderer.on('thumbnail-button-click', (event, action) => {
      callback(action)
    })
  }
})
