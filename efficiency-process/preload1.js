const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  sendToUtility: (data) => {
    ipcRenderer.send('send-to-utility', data)
  },
  restartUtility: () => {
    ipcRenderer.send('restart-utility')
  },
  onUtilityMessage: (callback) => {
    ipcRenderer.on('utility-message', (event, message) => {
      callback(message)
    })
  },
  onUtilityExit: (callback) => {
    ipcRenderer.on('utility-exit', (event, code) => {
      callback(code)
    })
  },
  onUtilitySpawn: (callback) => {
    ipcRenderer.on('utility-spawn', () => {
      callback()
    })
  }
})
