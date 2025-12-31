const { app, BrowserWindow, ipcMain, nativeImage } = require('electron/main')
const path = require('node:path')
const fs = require('node:fs')

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1000,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  })

  mainWindow.loadFile('index.html')
}

// 创建测试文件供拖放使用
function createTestFiles() {
  const testDir = __dirname
  
  // 创建测试文件 1
  const file1Path = path.join(testDir, 'test-file-1.txt')
  if (!fs.existsSync(file1Path)) {
    fs.writeFileSync(file1Path, '这是测试文件 1\n\n你可以把我拖到桌面或文件夹中！')
  }

  // 创建测试文件 2
  const file2Path = path.join(testDir, 'test-file-2.txt')
  if (!fs.existsSync(file2Path)) {
    fs.writeFileSync(file2Path, '这是测试文件 2\n\n拖放功能演示！')
  }

  // 创建测试文件 3（Markdown）
  const file3Path = path.join(testDir, 'test-document.md')
  if (!fs.existsSync(file3Path)) {
    fs.writeFileSync(file3Path, '# 测试文档\n\n这是一个 Markdown 文件。\n\n你可以把我拖到任何地方！')
  }

  console.log('测试文件已创建')
}

app.whenReady().then(() => {
  createTestFiles()
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

// 创建一个简单的拖放图标（16x16 像素的简单图标）
function createDragIcon() {
  // 使用 base64 创建一个简单的文件图标
  const iconData = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAACTSURBVHgBpZKBCYAgEEV/TeAIjuIIbdQIuUGt0CS1gW1iZ2jIVaTnhw+Cvs8/OYDJA4Y8kR3ZR2/kmazxJbpUEfQ/Dm/UG7wVwHkjlQdMFfDdJMFaACebnjJGyDWgcnZu1/lrCrl6NCoEHJBrDwEr5NrT6ko/UV8xdLAC2N49mlc5CylpYh8wCwqrvbBGLoKGvz8Bfq0QPWEUo/EAAAAASUVORK5CYII='
  return nativeImage.createFromDataURL(iconData)
}

// 处理拖放开始事件
ipcMain.on('ondragstart', (event, fileName) => {
  const filePath = path.join(__dirname, fileName)
  
  // 检查文件是否存在
  if (!fs.existsSync(filePath)) {
    console.error('文件不存在:', filePath)
    return
  }

  // 创建拖放图标
  const dragIcon = createDragIcon()

  // 启动拖放操作（Windows 平台需要 icon 参数）
  event.sender.startDrag({
    file: filePath,
    icon: dragIcon  // 提供图标（Windows 平台必需）
  })
  
  console.log('开始拖放文件:', filePath)
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

