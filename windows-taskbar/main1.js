const { app, BrowserWindow } = require('electron/main')
const path = require('node:path')

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  })

  mainWindow.loadFile('index1.html')

  // 设置用户任务（JumpList）
  // 这些任务会在右键点击任务栏图标时显示
  // 注意：只在 Windows 上有效
  if (process.platform === 'win32') {
    try {
      app.setUserTasks([
        {
          program: process.execPath,
          arguments: '--new-window',
          iconPath: process.execPath,
          iconIndex: 0,
          title: '新建窗口',
          description: '创建一个新窗口'
        },
        {
          program: process.execPath,
          arguments: '--help',
          iconPath: process.execPath,
          iconIndex: 0,
          title: '帮助',
          description: '显示帮助信息'
        },
        {
          program: process.execPath,
          arguments: '--settings',
          iconPath: process.execPath,
          iconIndex: 0,
          title: '设置',
          description: '打开设置窗口'
        }
      ])
      console.log('✅ 已设置用户任务（JumpList）')
      console.log('💡 右键点击任务栏图标可以看到这些任务')
      console.log('⚠️  注意：如果看不到任务，请尝试：')
      console.log('   1. 完全退出应用后重新启动')
      console.log('   2. 等待几秒钟让系统更新跳转列表')
      console.log('   3. 确保应用已固定在任务栏')
    } catch (error) {
      console.error('❌ 设置用户任务失败:', error.message)
    }
  } else {
    console.log('⚠️  JumpList 只在 Windows 上有效')
  }
}

app.whenReady().then(() => {
  // Windows 上需要设置 AppUserModelId 以确保 JumpList 正常工作
  if (process.platform === 'win32') {
    // 使用应用名称作为 AppUserModelId
    app.setAppUserModelId('com.electron.windows-taskbar')
    console.log('✅ 已设置 AppUserModelId (Windows)')
  }

  // 处理命令行参数（用于演示任务功能）
  const args = process.argv.slice(2)
  if (args.includes('--new-window')) {
    console.log('📝 执行任务: 新建窗口')
  } else if (args.includes('--help')) {
    console.log('📝 执行任务: 帮助')
  } else if (args.includes('--settings')) {
    console.log('📝 执行任务: 设置')
  }

  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  // 清除任务列表（可选）
  // app.setUserTasks([])
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
