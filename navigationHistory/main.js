const { app, BrowserWindow, BrowserView, ipcMain } = require('electron/main')
const path = require('node:path')

let browserView = null

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  })

  mainWindow.loadFile('index.html')

  // 创建 BrowserView 用于显示网页（嵌入在应用内）
  browserView = new BrowserView()
  mainWindow.setBrowserView(browserView)
  
  // 设置 BrowserView 的位置和大小（导航栏下方）
  const navBarHeight = 100
  browserView.setBounds({ 
    x: 0, 
    y: navBarHeight, 
    width: 1200, 
    height: 800 - navBarHeight 
  })
  
  // 自动调整大小
  browserView.setAutoResize({ 
    width: true, 
    height: true 
  })

  // 获取 BrowserView 的导航历史对象
  const navigationHistory = browserView.webContents.navigationHistory

  // 处理后退
  ipcMain.handle('nav:back', () => {
    if (navigationHistory.canGoBack()) {
      navigationHistory.goBack()
    }
  })

  // 处理前进
  ipcMain.handle('nav:forward', () => {
    if (navigationHistory.canGoForward()) {
      navigationHistory.goForward()
    }
  })

  // 检查是否可以后退
  ipcMain.handle('nav:canGoBack', () => {
    return navigationHistory.canGoBack()
  })

  // 检查是否可以前进
  ipcMain.handle('nav:canGoForward', () => {
    return navigationHistory.canGoForward()
  })

  // 加载 URL（在 BrowserView 中加载）
  ipcMain.handle('nav:loadURL', (_, url) => {
    return browserView.webContents.loadURL(url)
  })

  // 获取当前 URL
  ipcMain.handle('nav:getCurrentURL', () => {
    return browserView.webContents.getURL()
  })

  // 获取历史记录
  ipcMain.handle('nav:getHistory', () => {
    return navigationHistory.getAllEntries()
  })

  // 获取当前索引
  ipcMain.handle('nav:getActiveIndex', () => {
    return navigationHistory.getActiveIndex()
  })

  // 导航到指定索引
  ipcMain.handle('nav:goToIndex', (_, index) => {
    navigationHistory.goToIndex(index)
  })

  // 导航到指定偏移
  ipcMain.handle('nav:goToOffset', (_, offset) => {
    if (navigationHistory.canGoToOffset(offset)) {
      navigationHistory.goToOffset(offset)
    }
  })

  // 监听导航事件，通知渲染进程更新
  browserView.webContents.on('did-navigate', () => {
    mainWindow.webContents.send('nav:updated')
  })

  browserView.webContents.on('did-navigate-in-page', () => {
    mainWindow.webContents.send('nav:updated')
  })

  // 监听窗口大小变化，调整 BrowserView 大小
  mainWindow.on('resize', () => {
    const bounds = mainWindow.getBounds()
    browserView.setBounds({ 
      x: 0, 
      y: navBarHeight, 
      width: bounds.width, 
      height: bounds.height - navBarHeight 
    })
  })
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

