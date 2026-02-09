const { app, BrowserWindow, Menu, MenuItem } = require('electron')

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

    // 设置拼写检查器使用的语言（美式英语）
    win.webContents.session.setSpellCheckerLanguages(['en-US'])

    // 监听右键菜单事件，显示拼写建议
    win.webContents.on('context-menu', (event, params) => {
        const menu = new Menu()

        // 如果有拼写建议，添加到菜单中
        if (params.dictionarySuggestions && params.dictionarySuggestions.length > 0) {
            // 添加每个拼写建议
            for (const suggestion of params.dictionarySuggestions) {
                menu.append(new MenuItem({
                    label: suggestion,
                    click: () => {
                        // 用建议的单词替换拼写错误的单词
                        win.webContents.replaceMisspelling(suggestion)
                    }
                }))
            }

            // 添加分隔线
            menu.append(new MenuItem({ type: 'separator' }))
        }

        // 如果有拼写错误的单词，允许添加到字典
        if (params.misspelledWord) {
            menu.append(new MenuItem({
                label: '添加到字典',
                click: () => {
                    // 将单词添加到用户字典
                    win.webContents.session.addWordToSpellCheckerDictionary(params.misspelledWord)
                    console.log(`已将 "${params.misspelledWord}" 添加到字典`)
                }
            }))
        }

        // 如果没有拼写建议，显示标准编辑菜单
        if ((!params.dictionarySuggestions || params.dictionarySuggestions.length === 0) && !params.misspelledWord) {
            menu.append(new MenuItem({ role: 'copy', label: '复制' }))
            menu.append(new MenuItem({ role: 'cut', label: '剪切' }))
            menu.append(new MenuItem({ role: 'paste', label: '粘贴' }))
        }

        // 显示菜单
        menu.popup()
    })

    win.loadFile('index2.html')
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

