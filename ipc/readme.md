# Electron 进程间通信（IPC）示例

## 📖 介绍

本项目演示 Electron 中**进程间通信（IPC）**的几种基本模式。主进程和渲染进程职责不同，很多能力（如调用原生 API、由菜单驱动页面更新）只能通过 IPC 完成。

**简单说：** 渲染进程管页面，主进程管窗口和系统；两边通过“通道”发消息，这就是 IPC。

## 📚 来源

- [进程间通信 | Electron 官方文档](https://www.electronjs.org/zh/docs/latest/tutorial/ipc)

---

## 🎯 IPC 是什么？

### 大白话

- **主进程**：一个，负责创建窗口、系统菜单、原生对话框等。
- **渲染进程**：每个窗口一个，只跑页面里的 JS，不能直接碰 Node/Electron。
- **通道**：你起的名字（如 `set-title`、`dialog:openFile`），两边约好同一个名字就能收发消息。**任意命名、双向**。

### 三种常用模式

| 方向 | 用法 | 典型场景 |
|------|------|----------|
| 渲染 → 主（单向） | `ipcRenderer.send` + `ipcMain.on` | 点按钮改窗口标题、触发主进程逻辑 |
| 渲染 → 主（双向） | `ipcRenderer.invoke` + `ipcMain.handle` | 打开文件对话框并拿回路径、调主进程拿结果 |
| 主 → 渲染 | `webContents.send` + `ipcRenderer.on` | 菜单/托盘点击后通知页面更新 |

### 安全与预加载

渲染进程默认不能访问 Node/Electron。用 **preload + contextBridge** 只暴露少量安全 API（如 `setTitle`、`openFile`），不要直接暴露整个 `ipcRenderer`。

---

## 🎯 案例说明

### 案例 1：渲染进程 → 主进程（单向）

**文件：** `main1.js` + `preload1.js` + `renderer1.js` + `index1.html`

**功能：** 输入框输入文字，点「设置标题」后，窗口标题被改成输入内容。渲染进程只发消息，不等待主进程回复。

**通道：** `set-title`

**用法：**
- 主进程：`ipcMain.on('set-title', (event, title) => { ... })`
- 预加载：`ipcRenderer.send('set-title', title)` 封装成 `window.electronAPI.setTitle(title)`
- 渲染：点按钮时调用 `window.electronAPI.setTitle(titleInput.value)`

**运行：**
```bash
npm run start:1
```

---

### 案例 2：渲染进程 → 主进程（双向）

**文件：** `main2.js` + `preload2.js` + `renderer2.js` + `index2.html`

**功能：** 点「打开文件」弹出系统文件选择框，主进程返回选中路径，页面显示该路径。

**通道：** `dialog:openFile`

**用法：**
- 主进程：`ipcMain.handle('dialog:openFile', async () => { ... return path })`
- 预加载：`openFile: () => ipcRenderer.invoke('dialog:openFile')`
- 渲染：`const path = await window.electronAPI.openFile()`，用返回值更新 UI

**说明：** 双向推荐用 `invoke` + `handle`，主进程返回值会变成 Promise 的结果，比用 `send` + `event.reply` 更清晰。

**运行：**
```bash
npm run start:2
```

---

### 案例 3：主进程 → 渲染进程

**文件：** `main3.js` + `preload3.js` + `renderer3.js` + `index3.html`

**功能：** 应用菜单里有「+1」「-1」，点后主进程向当前窗口发消息，页面上的数字加减；页面把当前值通过另一通道发回主进程（主进程可打日志等）。

**通道：**  
- 主→渲染：`update-counter`（主进程发 1 或 -1）  
- 渲染→主：`counter-value`（渲染进程把当前计数值发回）

**用法：**
- 主进程：`mainWindow.webContents.send('update-counter', 1)`（在菜单 click 里）；`ipcMain.on('counter-value', (e, value) => ...)` 收渲染进程回传。
- 预加载：暴露 `onUpdateCounter(callback)`（内部 `ipcRenderer.on('update-counter', ...)`）和 `counterValue(value)`（内部 `ipcRenderer.send('counter-value', value)`）。
- 渲染：`window.electronAPI.onUpdateCounter((value) => { 更新 DOM；window.electronAPI.counterValue(newValue) })`

**说明：** 主进程要发给「哪个窗口」必须通过对应的 `webContents`，所以是 `mainWindow.webContents.send(...)`。

**运行：**
```bash
npm run start:3
```

---

## 📊 模式对比

| 案例 | 方向 | 主进程 API | 渲染/预加载 API | 是否等回复 |
|------|------|------------|-----------------|------------|
| 1 | 渲染→主 | `ipcMain.on` | `ipcRenderer.send` | 否 |
| 2 | 渲染→主 | `ipcMain.handle` | `ipcRenderer.invoke` | 是（Promise） |
| 3 | 主→渲染 | `webContents.send` | `ipcRenderer.on` | 可选（再 send 回去） |

---

## 🚀 快速开始

```bash
npm install
npm run start:1   # 单向：设置标题
npm run start:2   # 双向：打开文件
npm run start:3   # 主→渲染：菜单计数
```

---

## 📝 代码结构

```
ipc/
├── main1.js       # 案例 1 主进程
├── preload1.js
├── renderer1.js
├── index1.html
├── main2.js       # 案例 2 主进程
├── preload2.js
├── renderer2.js
├── index2.html
├── main3.js       # 案例 3 主进程
├── preload3.js
├── renderer3.js
├── index3.html
├── package.json
└── readme.md
```

---

## 💡 注意点

1. **通道名**：随便起，两边一致即可；用前缀如 `dialog:` 方便区分用途。
2. **双向优先 invoke/handle**：需要“发过去并拿结果”时用 `invoke` + `handle`，少用 send + reply。
3. **主→渲染**：必须持有目标窗口的 `webContents`，用 `webContents.send(channel, ...args)`。
4. **预加载别漏**：`BrowserWindow` 的 `webPreferences.preload` 要指向对应 preload，否则 `window.electronAPI` 不存在。
5. **序列化**：IPC 用结构化克隆传对象，不能传 DOM、部分 Node/Electron 原生对象（如 `BrowserWindow`）。

---

## 🔗 相关链接

- [进程间通信 | Electron](https://www.electronjs.org/zh/docs/latest/tutorial/ipc)
- [进程模型](https://www.electronjs.org/zh/docs/latest/tutorial/process-model)
- [上下文隔离](https://www.electronjs.org/zh/docs/latest/tutorial/context-isolation)
