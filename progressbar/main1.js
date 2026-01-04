const { app, BrowserWindow } = require('electron/main')
const path = require('node:path')

let progressInterval

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  })

  win.loadFile('index1.html')

  // 模拟进度更新
  const INCREMENT = 0.03
  const INTERVAL_DELAY = 100 // 毫秒

  let progress = 0
  progressInterval = setInterval(() => {
    // 更新进度条（0-1 之间显示进度）
    win.setProgressBar(progress)

    // 递增或重置进度条
    if (progress < 2) {
      progress += INCREMENT
    } else {
      // 重置到小于 0，显示重置状态
      progress = -INCREMENT * 5
    }
  }, INTERVAL_DELAY)

  console.log('进度条已启动，查看任务栏（Windows）或 Dock（macOS）')
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

// 应用退出前清除定时器
app.on('before-quit', () => {
  if (progressInterval) {
    clearInterval(progressInterval)
  }
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

