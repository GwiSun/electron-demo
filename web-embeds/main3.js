const { app, BrowserWindow, BrowserView, ipcMain } = require('electron/main')
const path = require('node:path')

let mainWindow = null
let webContentsView = null

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload3.js')
    }
  })

  mainWindow.loadFile('index3.html')

  // 创建 WebContentsView
  createWebContentsView()
}

function createWebContentsView() {
  // 创建 BrowserView（WebContentsView 的底层实现）
  webContentsView = new BrowserView({
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  })

  // 将 BrowserView 添加到主窗口
  mainWindow.setBrowserView(webContentsView)

  // 设置 BrowserView 的位置和大小（在控制面板下方）
  updateWebContentsViewBounds()

  // 监听窗口大小变化，调整 WebContentsView 大小
  mainWindow.on('resize', () => {
    updateWebContentsViewBounds()
  })

  // 加载初始页面
  webContentsView.webContents.loadURL('https://www.electronjs.org')

  // 监听导航事件
  webContentsView.webContents.on('did-start-loading', () => {
    mainWindow.webContents.send('webview-loading', true)
  })

  webContentsView.webContents.on('did-stop-loading', () => {
    mainWindow.webContents.send('webview-loading', false)
  })

  webContentsView.webContents.on('page-title-updated', (event, title) => {
    mainWindow.webContents.send('webview-title', title)
  })

  webContentsView.webContents.on('did-navigate', (event, url) => {
    mainWindow.webContents.send('webview-url', url)
  })
}

function updateWebContentsViewBounds() {
  if (!webContentsView || !mainWindow) return

  const [width, height] = mainWindow.getContentSize()
  const controlPanelHeight = 180 // 控制面板的高度

  webContentsView.setBounds({
    x: 0,
    y: controlPanelHeight,
    width: width,
    height: height - controlPanelHeight
  })
}

// IPC 处理
ipcMain.on('webview-load-url', (event, url) => {
  if (webContentsView) {
    webContentsView.webContents.loadURL(url)
  }
})

ipcMain.on('webview-go-back', () => {
  if (webContentsView && webContentsView.webContents.canGoBack()) {
    webContentsView.webContents.goBack()
  }
})

ipcMain.on('webview-go-forward', () => {
  if (webContentsView && webContentsView.webContents.canGoForward()) {
    webContentsView.webContents.goForward()
  }
})

ipcMain.on('webview-reload', () => {
  if (webContentsView) {
    webContentsView.webContents.reload()
  }
})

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
