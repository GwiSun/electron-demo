# Electron 键盘快捷键示例

## 📖 介绍

本项目演示了 Electron 中三种不同类型的键盘快捷键实现方式：

1. **局部快捷键**（Local Shortcuts）- 绑定到菜单项
2. **全局快捷键**（Global Shortcuts）- 系统级快捷键
3. **窗口内快捷键**（In-Window Shortcuts）- 自定义按键处理

## 📚 来源

本示例基于 Electron 官方文档：
- [键盘快捷键教程](https://www.electronjs.org/zh/docs/latest/tutorial/keyboard-shortcuts)

---

## 🎯 案例说明

### 案例 1：局部快捷键（Local Shortcuts）

**文件：** `main1.js` + `index1.html`

**特点：**
- ✅ 快捷键绑定到菜单项
- ✅ 菜单栏会显示快捷键提示
- ✅ 实现简单，系统自动处理
- ❌ 只在应用获得焦点时有效
- ❌ 必须创建菜单项

**实现方式：**
```javascript
// 创建菜单项并设置 accelerator
const submenu = Menu.buildFromTemplate([{
  label: 'Open a Dialog',
  click: () => dialog.showMessageBox({ message: 'Hello World!' }),
  accelerator: 'CommandOrControl+Alt+R'  // 快捷键
}])
Menu.setApplicationMenu(menu)
```

**快捷键：** `CommandOrControl+Alt+R` (macOS: ⌘⌥R, Windows/Linux: Ctrl+Alt+R)

**使用方法：**
1. 运行：`npm run start:1`（或 `npm start`）
2. 点击菜单栏 "Custom Menu" → "Open a Dialog"
3. 或直接按快捷键 `CommandOrControl+Alt+R`

**适用场景：**
- 标准应用功能（复制、粘贴、打开文件等）
- 需要菜单栏显示快捷键的应用
- 功能简单，不需要复杂逻辑

---

### 案例 2：全局快捷键（Global Shortcuts）

**文件：** `main2.js` + `index2.html`

**特点：**
- ✅ **系统级**：即使应用失去焦点也能工作
- ✅ 不需要菜单，完全自定义
- ✅ 适合后台服务、全局热键
- ⚠️ 需要手动注册和取消注册
- ⚠️ 可能与其他应用冲突

**实现方式：**
```javascript
// 注册全局快捷键
globalShortcut.register('CommandOrControl+Alt+R', () => {
  dialog.showMessageBox({ message: 'Hello World!' })
})

// 应用退出时取消注册
app.on('will-quit', () => {
  globalShortcut.unregisterAll()
})
```

**快捷键：** `CommandOrControl+Alt+R` (macOS: ⌘⌥R, Windows/Linux: Ctrl+Alt+R)

**使用方法：**
1. 运行：`npm run start:2`
2. 按快捷键 `CommandOrControl+Alt+R`（即使应用在后台也能触发）
3. 切换到其他应用测试，快捷键仍然有效

**适用场景：**
- 全局热键（截图、快速启动等）
- 后台服务快捷键
- 需要随时触发的功能

**注意事项：**
- 应用退出时会自动取消注册所有全局快捷键
- 如果快捷键已被占用，注册可能失败
- macOS 上 QWERTY 以外的键盘布局可能有 bug

---

### 案例 3：窗口内快捷键（In-Window Shortcuts）

**文件：** `main3.js` + `index3.html` + `renderer3.js`

**特点：**
- ✅ 完全自定义，不依赖菜单系统
- ✅ 可以处理复杂逻辑
- ✅ 可以阻止默认行为
- ❌ 只在窗口有焦点时有效
- ❌ 需要自己写代码处理

**实现方式：**

**方式 A：在主进程中拦截**
```javascript
// main3.js
mainWindow.webContents.on('before-input-event', (event, input) => {
  if (input.control && input.key.toLowerCase() === 'i') {
    console.log('Pressed Control+I')
    event.preventDefault()  // 阻止默认行为
  }
})
```

**方式 B：在渲染进程中监听**
```javascript
// renderer3.js
window.addEventListener('keyup', (event) => {
  document.getElementById('last-keypress').innerText = event.key
  console.log(`You pressed ${event.key}`)
}, true)  // true 表示优先捕获
```

**快捷键：** `Control+I`（主进程拦截）或任意按键（渲染进程监听）

**使用方法：**
1. 运行：`npm run start:3`
2. 在窗口中按任意键，会显示最后按下的键
3. 按 `Control+I` 会被主进程拦截并阻止默认行为

**适用场景：**
- 游戏控制
- 编辑器快捷键
- 自定义交互
- 需要阻止默认行为的功能

---

## 🚀 快速开始

### 运行指定案例

每个案例有独立启动脚本，无需修改 `package.json`：

| 案例 | 命令 | 说明 |
|------|------|------|
| 案例 1 局部快捷键 | `npm run start:1` | 菜单快捷键 |
| 案例 2 全局快捷键 | `npm run start:2` | 系统级热键 |
| 案例 3 窗口内快捷键 | `npm run start:3` | 自定义按键处理 |

默认 `npm start` 启动案例 1。

### 文件结构

```
keyboardshortcut/
├── main1.js          # 案例1：局部快捷键
├── index1.html       # 案例1的界面
├── main2.js          # 案例2：全局快捷键
├── index2.html       # 案例2的界面
├── main3.js          # 案例3：窗口内快捷键
├── index3.html       # 案例3的界面
├── renderer3.js      # 案例3的渲染进程脚本
├── package.json
└── readme.md
```

---

## 📊 三种类型对比

| 特性 | 局部快捷键 | 全局快捷键 | 窗口内快捷键 |
|------|----------|-----------|------------|
| **焦点要求** | 应用必须有焦点 | 不需要焦点 | 窗口必须有焦点 |
| **失去焦点时** | ❌ 不工作 | ✅ 仍然工作 | ❌ 不工作 |
| **是否需要菜单** | ✅ 必须 | ❌ 不需要 | ❌ 不需要 |
| **菜单栏显示** | ✅ 会显示 | ❌ 不显示 | ❌ 不显示 |
| **实现复杂度** | ✅ 简单 | ⚠️ 中等 | ⚠️ 需要写代码 |
| **灵活性** | ⚠️ 受菜单限制 | ✅ 完全自定义 | ✅ 完全自定义 |
| **系统集成** | ✅ 系统自动处理 | ⚠️ 需要注册/取消 | ⚠️ 自己处理 |
| **适用场景** | 标准应用功能 | 全局热键 | 游戏、编辑器 |

---

## 💡 选择建议

### 使用局部快捷键（案例1）当：
- ✅ 标准应用功能（复制、粘贴、打开文件等）
- ✅ 需要菜单栏显示快捷键
- ✅ 功能简单，不需要复杂逻辑
- ✅ 只在应用内使用

### 使用全局快捷键（案例2）当：
- ✅ 需要全局热键（截图、快速启动等）
- ✅ 后台服务快捷键
- ✅ 需要随时触发，即使应用在后台
- ✅ 不需要菜单

### 使用窗口内快捷键（案例3）当：
- ✅ 游戏控制
- ✅ 编辑器快捷键
- ✅ 需要大量自定义快捷键
- ✅ 需要阻止默认行为
- ✅ 不需要菜单

---

## 🔑 快捷键语法

### 修饰键
- `Command` 或 `Cmd` - macOS 的 ⌘ 键
- `Control` 或 `Ctrl` - Ctrl 键
- `CommandOrControl` 或 `CmdOrCtrl` - 跨平台（推荐）
- `Alt` - Alt 键（跨平台）
- `Shift` - Shift 键
- `Super` 或 `Meta` - Windows 键（⊞）

### 跨平台建议
- ✅ 使用 `CommandOrControl` 而不是单独用 `Command` 或 `Control`
- ✅ 使用 `Alt` 而不是 `Option`（`Option` 只在 macOS 有效）

### 常用示例
- `CommandOrControl+C` - 复制
- `CommandOrControl+V` - 粘贴
- `CommandOrControl+Z` - 撤销
- `CommandOrControl+Shift+Z` - 重做

---

## ⚠️ 注意事项

1. **局部快捷键**：即使菜单项被隐藏，快捷键可能仍然有效（macOS 默认行为）
2. **全局快捷键**：应用退出时必须取消注册，避免资源泄漏
3. **窗口内快捷键**：使用 `before-input-event` 时，第三个参数设为 `true` 可以优先捕获事件
4. **跨平台**：优先使用 `CommandOrControl` 保证跨平台兼容性

---

## 📝 总结

- **局部快捷键** = 菜单快捷键，简单但受限于菜单
- **全局快捷键** = 系统级，失去焦点也能用
- **窗口内快捷键** = 自定义处理，灵活但需要写代码

根据你的需求选择合适的类型！
