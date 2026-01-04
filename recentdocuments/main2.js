const { app, BrowserWindow, Menu, ipcMain } = require('electron/main')
const fs = require('node:fs')
const path = require('node:path')

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload2.js')
    }
  })

  mainWindow.loadFile('index2.html')

  // 处理来自渲染进程的请求
  ipcMain.handle('get-recent-documents', () => {
    return app.getRecentDocuments()
  })

  ipcMain.handle('add-recent-document', (event, filePath) => {
    app.addRecentDocument(filePath)
  })

  ipcMain.handle('clear-recent-documents', () => {
    app.clearRecentDocuments()
  })
}

// 创建测试文件
function createTestFiles() {
  const testFiles = [
    'document-1.md',
    'document-2.txt',
    'document-3.md'
  ]

  testFiles.forEach((fileName, index) => {
    const filePath = path.join(__dirname, fileName)
    fs.writeFileSync(filePath, `测试文档 ${index + 1}\n\n这是用于演示最近文件功能的测试文档。`)
  })

  console.log('测试文件已创建')
}

// 设置 macOS 菜单（包含最近文档）
function setupMenu() {
  if (process.platform === 'darwin') {
    const template = [
      {
        label: app.getName(),
        submenu: [
          { role: 'about' },
          { type: 'separator' },
          { role: 'services' },
          { type: 'separator' },
          { role: 'hide' },
          { role: 'hideOthers' },
          { role: 'unhide' },
          { type: 'separator' },
          { role: 'quit' }
        ]
      },
      {
        label: '文件',
        submenu: [
          {
            label: '打开最近',
            role: 'recentdocuments',
            submenu: [
              {
                label: '清除最近文档',
                role: 'clearrecentdocuments'
              }
            ]
          }
        ]
      }
    ]

    const menu = Menu.buildFromTemplate(template)
    Menu.setApplicationMenu(menu)
  }
}

app.whenReady().then(() => {
  createTestFiles()
  setupMenu()
  createWindow()

  // 监听 macOS 的 open-file 事件
  app.on('open-file', (event, filePath) => {
    event.preventDefault()
    console.log('打开文件:', filePath)
    // 可以在这里处理文件打开逻辑
  })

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

