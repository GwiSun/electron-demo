# Electron 第一个应用示例

## 📖 介绍

这是 Electron 官方教程的"第一个应用"示例，展示了 Electron 应用的基础结构和核心概念。

**简单说：** 这是学习 Electron 的入门示例，展示了如何创建一个基本的 Electron 应用，包括主进程、渲染进程、预加载脚本和 IPC 通信。

## 📚 来源

本示例基于 Electron 官方文档：
- [第一个应用教程](https://www.electronjs.org/zh/docs/latest/tutorial/tutorial-first-app)

---

## 🎯 这个项目展示了什么？

### 核心概念

1. **主进程（Main Process）** - `main.js`
   - 创建和管理应用窗口
   - 处理应用生命周期事件
   - 处理 IPC 通信

2. **渲染进程（Renderer Process）** - `renderer.js`
   - 运行在窗口中的网页内容
   - 使用 Web API 和 DOM

3. **预加载脚本（Preload Script）** - `preload.js`
   - 在主进程和渲染进程之间建立桥梁
   - 使用 `contextBridge` 安全地暴露 API

4. **IPC 通信（Inter-Process Communication）**
   - 主进程和渲染进程之间的通信机制
   - 示例：ping/pong 通信

---

## 📁 项目结构

```
tutorial-first-app/
├── main.js              # 主进程文件
├── preload.js           # 预加载脚本
├── renderer.js          # 渲染进程脚本
├── index.html           # 应用界面
├── package.json         # 项目配置
├── forge.config.js      # Electron Forge 配置
└── readme.md           # 本文档
```

---

## 🔍 代码解析

### main.js - 主进程

**功能：**
- 创建应用窗口
- 处理应用生命周期事件
- 处理 IPC 通信

**关键代码：**

```javascript
// 创建窗口
const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')  // 加载预加载脚本
    }
  })
  win.loadFile('index.html')
}

// 应用准备好后创建窗口
app.whenReady().then(() => {
  ipcMain.handle('ping', () => 'pong')  // 注册 IPC 处理器
  createWindow()
  
  // macOS: 点击 Dock 图标时，如果没有窗口则创建新窗口
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

// 所有窗口关闭时的处理
app.on('window-all-closed', () => {
  // Windows/Linux: 关闭所有窗口后退出应用
  // macOS: 关闭窗口后应用继续运行（在 Dock 中）
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
```

**要点说明：**

1. **`app.whenReady()`** - 等待 Electron 应用初始化完成
2. **`ipcMain.handle('ping', ...)`** - 注册 IPC 处理器，响应来自渲染进程的请求
3. **`app.on('activate')`** - macOS 特有事件，点击 Dock 图标时触发
4. **`app.on('window-all-closed')`** - 所有窗口关闭时触发
5. **平台差异处理** - macOS 和其他平台的行为不同

---

### preload.js - 预加载脚本

**功能：**
- 在主进程和渲染进程之间建立安全桥梁
- 使用 `contextBridge` 暴露安全的 API

**关键代码：**

```javascript
const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('versions', {
  node: () => process.versions.node,
  chrome: () => process.versions.chrome,
  electron: () => process.versions.electron,
  ping: () => ipcRenderer.invoke('ping')
})
```

**要点说明：**

1. **`contextBridge`** - 安全地在主进程和渲染进程之间传递数据
2. **`exposeInMainWorld`** - 将 API 暴露到 `window` 对象上
3. **`ipcRenderer.invoke('ping')`** - 调用主进程的 IPC 处理器
4. **安全性** - 使用 `contextBridge` 而不是直接暴露 Node.js API

---

### renderer.js - 渲染进程

**功能：**
- 在渲染进程中运行
- 使用预加载脚本暴露的 API
- 更新 DOM

**关键代码：**

```javascript
// 显示版本信息
const information = document.getElementById('info')
information.innerText = `本应用正在使用 Chrome (v${versions.chrome()}), Node.js (v${versions.node()}), 和 Electron (v${versions.electron()})`

// IPC 通信示例
const func = async () => {
  const response = await window.versions.ping()
  console.log(response) // 打印 'pong'
}
func()
```

**要点说明：**

1. **访问暴露的 API** - 通过 `window.versions` 访问预加载脚本暴露的 API
2. **异步 IPC 调用** - 使用 `async/await` 处理 IPC 通信
3. **DOM 操作** - 在渲染进程中正常使用 DOM API

---

### index.html - 应用界面

**功能：**
- 定义应用的用户界面
- 包含内容安全策略（CSP）

**关键代码：**

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'">
```

**要点说明：**

1. **CSP（Content Security Policy）** - 安全策略，限制可以加载的资源
2. **`script-src 'self'`** - 只允许加载同源的脚本

---

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 运行应用

```bash
npm start
```

### 打包应用

```bash
# 打包（不创建安装程序）
npm run package

# 创建安装程序
npm run make
```

---

## 💡 核心概念解释

### 1. 主进程 vs 渲染进程

**主进程（Main Process）：**
- 只有一个主进程
- 负责创建和管理窗口
- 可以访问 Node.js API
- 文件：`main.js`

**渲染进程（Renderer Process）：**
- 每个窗口有一个渲染进程
- 运行网页内容
- 不能直接访问 Node.js API（安全考虑）
- 文件：`renderer.js`

### 2. 预加载脚本的作用

**为什么需要预加载脚本？**
- 渲染进程不能直接访问 Node.js API（安全考虑）
- 预加载脚本可以访问 Node.js API
- 通过 `contextBridge` 安全地暴露必要的 API 给渲染进程

**工作流程：**
```
主进程 → 预加载脚本 → 渲染进程
```

### 3. IPC 通信

**IPC（Inter-Process Communication）** 是主进程和渲染进程之间的通信机制。

**示例流程：**
1. 渲染进程调用 `window.versions.ping()`
2. 预加载脚本通过 `ipcRenderer.invoke('ping')` 发送请求
3. 主进程通过 `ipcMain.handle('ping', ...)` 处理请求
4. 返回结果给渲染进程

---

## 🎓 学习要点

1. **应用生命周期**
   - `app.whenReady()` - 应用准备就绪
   - `app.on('activate')` - macOS Dock 点击
   - `app.on('window-all-closed')` - 所有窗口关闭

2. **窗口创建**
   - `new BrowserWindow()` - 创建窗口
   - `win.loadFile()` - 加载 HTML 文件

3. **安全性**
   - 使用 `contextBridge` 而不是直接暴露 Node.js API
   - 使用 CSP 限制资源加载
   - 启用上下文隔离（`contextIsolation: true`）

4. **平台差异**
   - macOS 和其他平台的窗口关闭行为不同
   - 需要根据平台调整应用行为

---

## 📊 功能清单

- ✅ 创建基本窗口
- ✅ 加载 HTML 文件
- ✅ 使用预加载脚本
- ✅ 上下文隔离
- ✅ IPC 通信（ping/pong）
- ✅ 显示版本信息
- ✅ 处理应用生命周期
- ✅ 跨平台支持（Windows、macOS、Linux）

---

## 🔗 相关资源

- [Electron 官方文档 - 第一个应用](https://www.electronjs.org/zh/docs/latest/tutorial/tutorial-first-app)
- [Electron 官方文档 - 进程模型](https://www.electronjs.org/zh/docs/latest/tutorial/process-model)
- [Electron 官方文档 - 上下文隔离](https://www.electronjs.org/zh/docs/latest/tutorial/context-isolation)

---

## ❓ 常见问题

### Q: 为什么需要预加载脚本？

**A:** 为了安全。渲染进程不能直接访问 Node.js API，预加载脚本作为桥梁，可以安全地暴露必要的 API。

### Q: `contextBridge` 是什么？

**A:** `contextBridge` 是 Electron 提供的安全 API，用于在主进程和渲染进程之间传递数据，避免直接暴露 Node.js API。

### Q: 为什么 macOS 关闭窗口后应用不退出？

**A:** 这是 macOS 的用户体验习惯。关闭窗口后应用仍在 Dock 中运行，用户可以通过点击 Dock 图标重新打开窗口。

### Q: IPC 通信是同步还是异步？

**A:** 本示例使用的是异步通信（`ipcRenderer.invoke()` 和 `ipcMain.handle()`）。也可以使用同步通信（`ipcRenderer.sendSync()` 和 `ipcMain.on()`），但不推荐。

### Q: 如何添加更多功能？

**A:** 
1. 在主进程中添加功能（如文件操作、系统 API）
2. 在预加载脚本中暴露 API
3. 在渲染进程中使用暴露的 API

---

## 📄 许可证

ISC
