const { app, BrowserWindow, Menu } = require('electron/main')
const path = require('node:path')

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 700,
  })

  // 创建不同类型的上下文菜单
  const textMenu = Menu.buildFromTemplate([
    { role: 'copy', label: '复制' },
    { role: 'cut', label: '剪切' },
    { role: 'paste', label: '粘贴' },
    { type: 'separator' },
    { role: 'selectAll', label: '全选' }
  ])

  const linkMenu = Menu.buildFromTemplate([
    {
      label: '在新标签页中打开',
      click: () => {
        console.log('在新标签页中打开链接')
      }
    },
    {
      label: '复制链接地址',
      click: () => {
        console.log('复制链接地址')
      }
    },
    { type: 'separator' },
    { role: 'copy', label: '复制' }
  ])

  const imageMenu = Menu.buildFromTemplate([
    {
      label: '复制图片',
      click: () => {
        console.log('复制图片')
      }
    },
    {
      label: '保存图片',
      click: () => {
        console.log('保存图片')
      }
    },
    { type: 'separator' },
    {
      label: '在新标签页中打开图片',
      click: () => {
        console.log('在新标签页中打开图片')
      }
    }
  ])

  const defaultMenu = Menu.buildFromTemplate([
    { role: 'copy', label: '复制' },
    { role: 'paste', label: '粘贴' },
    { type: 'separator' },
    { role: 'selectAll', label: '全选' }
  ])

  // 在主进程中监听 context-menu 事件
  win.webContents.on('context-menu', (_event, params) => {
    // 根据不同的元素类型显示不同的菜单
    if (params.isEditable) {
      // 可编辑元素（输入框、文本域等）
      textMenu.popup()
    } else if (params.linkURL) {
      // 链接
      linkMenu.popup()
    } else if (params.hasImageContents) {
      // 图片
      imageMenu.popup()
    } else {
      // 默认菜单
      defaultMenu.popup()
    }
  })

  win.loadFile('context3.html')
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit()
})

