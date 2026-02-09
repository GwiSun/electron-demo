const { app, BrowserWindow, nativeImage } = require('electron/main')
const path = require('node:path')

// 创建占位图标（简单的 16x16 图标）
function createPlaceholderIcon() {
  // 创建一个简单的 16x16 像素的图标
  // 使用 base64 编码的 PNG 数据
  const iconData = 'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAACTSURBVHgBpZKBCYAgEEV/TeAIjuIIbdQIuUGt0CS1gW1iZ2jIVaTnhw+Cvs8/OYDJA4Y8kR3ZR2/kmazxJbpUEfQ/Dm/UG7wVwHkjlQdMFfDdJMFaACebnjJGyDWgcnZu1/lrCrl6NCoEHJBrDwEr5NrT6ko/UV8xdLAC2N49mlc5CylpYh8wCwqrvbBGLoKGvz8Bfq0QPWEUo/EAAAAASUVORK5CYII='
  return nativeImage.createFromDataURL(`data:image/png;base64,${iconData}`)
}

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload2.js')
    }
  })

  mainWindow.loadFile('index2.html')

  // 设置缩略图工具栏按钮
  // 注意：Windows 最多支持 7 个按钮
  // 注意：实际应用中应该使用真实的图标文件
  // 这里使用应用图标作为占位符
  const iconPath = process.execPath
  
  // 创建图标（使用 nativeImage）
  // 注意：setThumbarButtons 需要 NativeImage 对象，不是文件路径
  let thumbarIcon
  try {
    // 尝试从应用图标创建
    thumbarIcon = nativeImage.createFromPath(iconPath)
    // 如果图标为空，创建一个简单的占位图标
    if (thumbarIcon.isEmpty()) {
      thumbarIcon = createPlaceholderIcon()
    }
  } catch (error) {
    console.warn('无法加载图标，使用占位图标:', error.message)
    thumbarIcon = createPlaceholderIcon()
  }
  
  mainWindow.setThumbarButtons([
    {
      tooltip: '播放',
      icon: thumbarIcon,
      click() {
        console.log('播放按钮被点击')
        mainWindow.webContents.send('thumbnail-button-click', 'play')
      }
    },
    {
      tooltip: '暂停',
      icon: thumbarIcon,
      flags: ['dismissonclick'],
      click() {
        console.log('暂停按钮被点击')
        mainWindow.webContents.send('thumbnail-button-click', 'pause')
      }
    },
    {
      tooltip: '停止',
      icon: thumbarIcon,
      click() {
        console.log('停止按钮被点击')
        mainWindow.webContents.send('thumbnail-button-click', 'stop')
      }
    }
  ])

  console.log('✅ 已设置缩略图工具栏按钮')
  console.log('💡 将鼠标悬停在任务栏图标上可以看到这些按钮')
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
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
