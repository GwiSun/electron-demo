const { app, BrowserWindow } = require('electron/main')
const fs = require('node:fs')
const path = require('node:path')

// 禁用硬件加速（使用软件输出设备模式）
app.disableHardwareAcceleration()

let screenshotCount = 0
const maxScreenshots = 5

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      offscreen: true  // 启用离屏渲染
    }
  })

  // 加载本地 HTML 文件
  win.loadFile('test.html')

  // 监听 paint 事件，定期保存截图
  win.webContents.on('paint', (event, dirty, image) => {
    screenshotCount++
    
    if (screenshotCount <= maxScreenshots) {
      const outputPath = path.join(__dirname, `screenshot-${screenshotCount}.png`)
      fs.writeFileSync(outputPath, image.toPNG())
      console.log(`截图 ${screenshotCount} 已保存到: ${outputPath}`)
      
      if (screenshotCount >= maxScreenshots) {
        console.log('所有截图已完成')
        setTimeout(() => {
          app.quit()
        }, 1000)
      }
    }
  })

  // 设置帧率
  win.webContents.setFrameRate(30)

  console.log('开始离屏渲染，将保存多个截图...')
}

app.whenReady().then(() => {
  createWindow()
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

