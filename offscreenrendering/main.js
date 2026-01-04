const { app, BrowserWindow } = require('electron/main')
const fs = require('node:fs')
const path = require('node:path')

// 禁用硬件加速（使用软件输出设备模式，性能更好）
app.disableHardwareAcceleration()

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      offscreen: true  // 启用离屏渲染
    }
  })

  // 加载网页
  win.loadURL('https://www.electronjs.org')

  // 监听 paint 事件，获取渲染结果
  win.webContents.on('paint', (event, dirty, image) => {
    // 保存为 PNG 图片
    const outputPath = path.join(__dirname, 'screenshot.png')
    fs.writeFileSync(outputPath, image.toPNG())
    console.log(`✅ 截图已成功保存到: ${outputPath}`)
    console.log(`📁 文件路径: ${path.resolve(outputPath)}`)
    
    // 保存一次后退出
    setTimeout(() => {
      app.quit()
    }, 1000)
  })

  // 设置帧率
  win.webContents.setFrameRate(60)

  console.log('🚀 开始离屏渲染...')
  console.log('⏳ 等待页面加载完成...')
}

app.whenReady().then(() => {
  createWindow()
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

