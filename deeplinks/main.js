const { app, BrowserWindow, dialog } = require('electron/main')
const path = require('node:path')

let mainWindow

// 协议名称
const PROTOCOL_NAME = 'electron-demo'

// 注册协议处理器
if (process.defaultApp) {
  // 开发环境
  if (process.argv.length >= 2) {
    app.setAsDefaultProtocolClient(PROTOCOL_NAME, process.execPath, [
      path.resolve(process.argv[1])
    ])
  }
} else {
  // 生产环境
  app.setAsDefaultProtocolClient(PROTOCOL_NAME)
}

// 处理深度链接的函数
function handleDeepLink(url) {
  console.log('收到深度链接:', url)
  
  if (!mainWindow) {
    return
  }

  // 解析 URL
  try {
    // 处理格式：electron-demo://action?param=value
    const urlObj = new URL(url)
    const action = urlObj.hostname || urlObj.pathname.replace('/', '') || 'open'
    const params = new URLSearchParams(urlObj.search)
    
    // 发送到渲染进程显示
    mainWindow.webContents.send('deep-link-received', {
      url,
      action,
      params: Object.fromEntries(params)
    })

    // 根据 action 执行相应操作
    switch (action) {
      case 'open':
        if (mainWindow.isMinimized()) mainWindow.restore()
        mainWindow.focus()
        break
      case 'page':
        const page = params.get('page')
        if (page) {
          console.log('打开页面:', page)
        }
        break
      case 'message':
        const message = params.get('message')
        if (message) {
          dialog.showMessageBox(mainWindow, {
            type: 'info',
            title: '深度链接消息',
            message: decodeURIComponent(message)
          })
        }
        break
      default:
        console.log('未知操作:', action)
    }
  } catch (error) {
    console.error('解析深度链接失败:', error)
  }
}

// 创建窗口
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  })

  mainWindow.loadFile('index.html')

  // 开发环境下打开开发者工具
  if (process.env.NODE_ENV === 'development') {
    mainWindow.webContents.openDevTools()
  }
}

// Windows/Linux 平台处理
const gotTheLock = app.requestSingleInstanceLock()

if (!gotTheLock) {
  // 如果已经有实例在运行，退出当前实例
  app.quit()
} else {
  // 处理第二个实例的启动（包含深度链接）
  app.on('second-instance', (event, commandLine, workingDirectory) => {
    // 用户正在尝试运行第二个实例，我们需要让焦点指向我们的窗口
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore()
      mainWindow.focus()
    }

    // 命令行是一个字符串数组，其中最后一个元素是深度链接的URL
    const url = commandLine.pop()
    if (url && url.startsWith(`${PROTOCOL_NAME}://`)) {
      handleDeepLink(url)
    } else {
      dialog.showMessageBox(mainWindow, {
        type: 'info',
        title: '欢迎回来',
        message: '应用已激活',
        detail: '应用已经在运行中'
      })
    }
  })

  // 创建主窗口，加载应用程序的其他部分，等等...
  app.whenReady().then(() => {
    createWindow()

    // Windows 平台：处理命令行参数（应用首次启动时）
    if (process.platform === 'win32') {
      const url = process.argv.find(arg => arg.startsWith(`${PROTOCOL_NAME}://`))
      if (url) {
        // 延迟处理，确保窗口已创建
        setTimeout(() => {
          handleDeepLink(url)
        }, 500)
      }
    }
  })

  // macOS 平台：处理 open-url 事件
  app.on('open-url', (event, url) => {
    event.preventDefault()
    if (mainWindow) {
      handleDeepLink(url)
    } else {
      // 如果窗口还没创建，先创建窗口，然后延迟处理链接
      createWindow()
      setTimeout(() => {
        handleDeepLink(url)
      }, 500)
    }
  })
}

// 在除 MacOS 的其他平台上，当所有窗口关闭后，退出当前应用
// 在 MacOS 上，应用及其菜单栏通常会保持活跃状态，
// 直到用户明确按下 Cmd + Q 退出应用
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})

