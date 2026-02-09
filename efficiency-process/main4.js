const { app, BrowserWindow, utilityProcess: forkUtilityProcess, MessageChannelMain } = require('electron/main')
const path = require('node:path')

let utilityProcess = null
let mainPort = null

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1000,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload4.js')
    }
  })

  mainWindow.loadFile('index4.html')

  // 等页面加载完成后再创建效率进程，避免渲染进程错过消息
  mainWindow.webContents.once('did-finish-load', () => {
    utilityProcess = forkUtilityProcess.fork(path.join(__dirname, 'utility4.js'))

    // 创建消息通道
    const { port1, port2 } = new MessageChannelMain()
    mainPort = port1
    mainPort.on('message', (event) => {
      console.log('主进程收到消息:', event.data)
      mainWindow.webContents.send('utility-message', event.data)
    })
    mainPort.start()

    utilityProcess.on('spawn', () => {
      console.log('✅ 效率进程已启动，发送消息端口')
      utilityProcess.postMessage({ port: port2 }, [port2])
      mainWindow.webContents.postMessage('main-port', null, [port1])
    })

    utilityProcess.on('exit', (code) => {
      console.log('效率进程已退出，退出码:', code)
      mainWindow.webContents.send('utility-exit', code)
      utilityProcess = null
      mainPort = null
    })
  })
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (utilityProcess && !utilityProcess.killed) {
    utilityProcess.kill()
  }
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
