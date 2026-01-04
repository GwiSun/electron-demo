const { app, BrowserWindow } = require('electron/main')
const fs = require('node:fs')
const path = require('node:path')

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
  
  return win
}

// 创建测试文件并添加到最近文档
function setupRecentDocuments() {
  const testFiles = [
    'recently-used-1.md',
    'recently-used-2.md',
    'recently-used-3.txt'
  ]

  testFiles.forEach((fileName, index) => {
    const filePath = path.resolve(__dirname, fileName)  // 使用 resolve 确保绝对路径
    
    // 创建测试文件
    fs.writeFile(filePath, `这是测试文件 ${index + 1}\n\n用于演示最近文件功能。`, (err) => {
      if (err) {
        console.error('创建文件失败:', err)
        return
      }
      
      // 添加到最近文档
      app.addRecentDocument(filePath)
      console.log(`✅ 已添加最近文档: ${fileName}`)
      console.log(`   文件路径: ${filePath}`)
    })
  })
  
  // 延迟一下，确保文件都已创建
  setTimeout(() => {
    const recentDocs = app.getRecentDocuments()
    console.log('\n📋 当前最近文档列表:')
    if (recentDocs && recentDocs.length > 0) {
      recentDocs.forEach((doc, index) => {
        console.log(`   ${index + 1}. ${doc}`)
      })
    } else {
      console.log('   (列表为空)')
    }
    console.log('\n💡 提示：')
    console.log('   - Windows: 右键点击任务栏图标查看跳转列表')
    console.log('   - macOS: 右键点击 Dock 图标查看最近文档')
    console.log('   - 如果看不到，可能需要等待几秒钟让系统更新')
  }, 1000)
}

app.whenReady().then(() => {
  // Windows 上需要设置 AppUserModelID
  if (process.platform === 'win32') {
    app.setAppUserModelId(app.getName())
    console.log('✅ 已设置 AppUserModelID (Windows)')
  }
  
  setupRecentDocuments()
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  // 清除最近文档列表
  app.clearRecentDocuments()
  console.log('已清除最近文档列表')
  
  if (process.platform !== 'darwin') {
    app.quit()
  }
})


