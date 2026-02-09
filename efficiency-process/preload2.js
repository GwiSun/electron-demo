const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  startTask: (taskData) => {
    ipcRenderer.send('start-task', taskData)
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
