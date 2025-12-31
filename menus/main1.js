const { app, BrowserWindow, Menu, shell } = require('electron/main')
const path = require('node:path')

let mainWindow

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 700,
  })

  mainWindow.loadFile('index1.html')
}

// 创建自定义菜单
const template = [
  // macOS 需要应用菜单
  ...(process.platform === 'darwin'
    ? [{
        label: app.getName(), // 应用名称
        submenu: [
          { role: 'about', label: `关于 ${app.getName()}` },
          { type: 'separator' },
          { role: 'services' },
          { type: 'separator' },
          { role: 'hide' },
          { role: 'hideOthers' },
          { role: 'unhide' },
          { type: 'separator' },
          { role: 'quit' }
        ]
      }]
    : []),
  // 文件菜单
  {
    label: '文件',
    submenu: [
      {
        label: '新建',
        accelerator: 'CommandOrControl+N',
        click: () => {
          console.log('新建文件')
        }
      },
      {
        label: '打开',
        accelerator: 'CommandOrControl+O',
        click: () => {
          console.log('打开文件')
        }
      },
      { type: 'separator' },
      {
        label: '保存',
        accelerator: 'CommandOrControl+S',
        click: () => {
          console.log('保存文件')
        }
      },
      { type: 'separator' },
      process.platform === 'darwin' ? { role: 'close' } : { role: 'quit' }
    ]
  },
  // 编辑菜单
  {
    label: '编辑',
    submenu: [
      { role: 'undo', label: '撤销' },
      { role: 'redo', label: '重做' },
      { type: 'separator' },
      { role: 'cut', label: '剪切' },
      { role: 'copy', label: '复制' },
      { role: 'paste', label: '粘贴' },
      { type: 'separator' },
      { role: 'selectAll', label: '全选' }
    ]
  },
  // 查看菜单
  {
    label: '查看',
    submenu: [
      { role: 'reload', label: '重新加载' },
      { role: 'forceReload', label: '强制重新加载' },
      { role: 'toggleDevTools', label: '切换开发者工具' },
      { type: 'separator' },
      { role: 'resetZoom', label: '重置缩放' },
      { role: 'zoomIn', label: '放大' },
      { role: 'zoomOut', label: '缩小' },
      { type: 'separator' },
      { role: 'togglefullscreen', label: '切换全屏' }
    ]
  },
  // 窗口菜单
  {
    label: '窗口',
    submenu: [
      { role: 'minimize', label: '最小化' },
      { role: 'zoom', label: '缩放' },
      ...(process.platform === 'darwin'
        ? [
            { type: 'separator' },
            { role: 'front', label: '前置所有窗口' }
          ]
        : [
            { type: 'separator' },
            { role: 'close', label: '关闭' }
          ])
    ]
  },
  // 帮助菜单
  {
    role: 'help',
    submenu: [
      {
        label: '学习更多',
        click: async () => {
          await shell.openExternal('https://www.electronjs.org')
        }
      },
      {
        label: '关于 Electron',
        click: async () => {
          await shell.openExternal('https://www.electronjs.org')
        }
      }
    ]
  }
]

const menu = Menu.buildFromTemplate(template)
Menu.setApplicationMenu(menu)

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

