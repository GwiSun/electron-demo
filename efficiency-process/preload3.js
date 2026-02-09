const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  triggerCrash: () => {
    ipcRenderer.send('trigger-crash')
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
  onUtilityCrashed: (callback) => {
    ipcRenderer.on('utility-crashed', (event, code) => {
      callback(code)
    })
  },
  onUtilitySpawn: (callback) => {
    ipcRenderer.on('utility-spawn', () => {
      callback()
    })
  }
})
