const { app, BrowserWindow } = require('electron/main')
const fs = require('node:fs')
const path = require('node:path')

// 不禁用硬件加速（使用 GPU 加速模式）
// app.disableHardwareAcceleration()  // 注释掉，使用 GPU 加速

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      offscreen: true,
      // useSharedTexture: false  // 使用 CPU 共享内存位图模式（默认）
      // useSharedTexture: true   // 使用 GPU 共享纹理模式（需要原生模块）
    }
  })

  // 加载网页
  win.loadURL('https://www.github.com')

  // 监听 paint 事件
  win.webContents.on('paint', (event, dirty, image) => {
    const outputPath = path.join(__dirname, 'screenshot-gpu.png')
    fs.writeFileSync(outputPath, image.toPNG())
    console.log(`GPU 加速模式截图已保存到: ${outputPath}`)
    
    setTimeout(() => {
      app.quit()
    }, 1000)
  })

  // 设置帧率（GPU 模式最大 240）
  win.webContents.setFrameRate(60)

  console.log('使用 GPU 加速模式进行离屏渲染...')
}

app.whenReady().then(() => {
  createWindow()
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

