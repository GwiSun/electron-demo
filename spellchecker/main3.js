const { app, BrowserWindow } = require('electron')

function createWindow() {
    const win = new BrowserWindow({
        width: 1000,
        height: 700,
        webPreferences: {
            spellcheck: true,
            nodeIntegration: false,
            contextIsolation: true
        }
    })

    // 设置多语言拼写检查（美式英语和法语）
    // 可以同时检查多种语言
    win.webContents.session.setSpellCheckerLanguages(['en-US', 'fr'])

    // 获取所有可用的拼写检查语言
    const availableLanguages = win.webContents.session.availableSpellCheckerLanguages
    console.log('可用的拼写检查语言：', availableLanguages)

    win.loadFile('index3.html')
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

