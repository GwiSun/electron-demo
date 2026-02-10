# Electron 消息端口（Message Ports）示例

## 📖 介绍

本项目演示 Electron 中的**消息端口（Message Ports）**用法。MessagePort 是 Web 标准能力，可在不同上下文之间传递消息；Electron 在主进程里用 **MessagePortMain** 和 **MessageChannelMain** 与之对应，并规定**只有 `postMessage` 能传输 MessagePort**，`send` / `invoke` 不行。

**简单说：** 像“管道”两端，一端在 A、一端在 B，建立后 A/B 可直接收发消息，无需主进程逐条转发。

> 若对概念还不熟，可先看 **[理解 Message Ports（大白话）](./理解MessagePorts-大白话.md)**，再回来看案例和 API。

## 📚 来源

- [Electron 中的消息端口 | 官方文档](https://www.electronjs.org/zh/docs/latest/tutorial/message-ports)

---

## 🎯 Message Ports 是什么？

### 大白话

- **MessageChannel**：成对创建两个端口（port1、port2），发到 port1 的在 port2 收到，反之亦然。
- **主进程**：没有 Blink，所以用 **MessageChannelMain**、**MessagePortMain**，API 是 Node 风格（`.on('message', ...)`、`.start()`）。
- **传输**：只能通过 **ipcRenderer.postMessage** / **webContents.postMessage** 的第三个参数（transfer list）传 port，不能通过 `ipcMain.on` + `send`/`invoke` 传。

### 和普通 IPC 的区别

| 能力         | 普通 IPC (send/invoke)     | Message Ports (postMessage + port)   |
|--------------|----------------------------|--------------------------------------|
| 传 MessagePort | 不能                       | 可以（仅 postMessage）               |
| 渲染↔渲染直连 | 必须经主进程转发           | 主进程建 channel 后两端直连          |
| 流式回复     | 只能一次请求一次回复       | 可多次 postMessage 再 close          |

### 扩展：close 事件

Electron 在 MessagePort 上增加了 **close** 事件：通道另一端关闭或端口被回收时触发。渲染进程用 `port.onclose` 或 `port.addEventListener('close', ...)`，主进程用 `port.on('close', ...)`。

---

## 🎯 案例说明

### 案例 1：渲染进程把 Port 发给主进程

**文件：** `main1.js`、`preload1.js`、`index1.html`、`renderer1.js`

**功能：** 渲染进程创建 `MessageChannel`，把 port1 通过 `ipcRenderer.postMessage('port', null, [port1])` 发给主进程；主进程用 `event.ports[0]` 拿到 **MessagePortMain**，`port.on('message', ...)` 收消息、`port.postMessage(...)` 回复，最后 `port.start()`。

**要点：**
- 只有 **postMessage** 能传 port，send/invoke 不行。
- 主进程里是 **MessagePortMain**，用 `.on('message', (e) => e.data)`、`.start()`。

**运行：**
```bash
npm run start:1
```

---

### 案例 2：两个渲染进程通过主进程建立通道

**文件：** `main2.js`、`preload2.js`、`index2a.html`、`index2b.html`、`renderer2a.js`、`renderer2b.js`

**功能：** 主进程创建 **MessageChannelMain**，在 `ready-to-show` 后把 port1 发给窗口 A、port2 发给窗口 B；两窗口通过 preload 收到 port 后，用 `port.postMessage` / `port.onmessage` 直接通信，主进程不再参与。

**要点：**
- 主进程用 `new MessageChannelMain()` 得到 `port1`、`port2`。
- 用 `webContents.postMessage('port', null, [port1])` 把端口发给对应窗口。
- 预加载里 `ipcRenderer.on('port', (event) => event.ports[0])`，再通过 contextBridge 把 port 交给页面。

**运行：**
```bash
npm run start:2
```

---

### 案例 3：主窗口与 Worker 窗口直连

**文件：** `main3.js`、`preload3-app.js`、`preload3-worker.js`、`index3.html`、`worker3.html`、`renderer3.js`、`renderer3-worker.js`

**功能：** Worker 是一个隐藏的 BrowserWindow。主窗口通过 IPC 向主进程请求“worker 通道”；主进程建立 **MessageChannelMain**，一端发给 Worker 窗口（`new-client`），一端发回主窗口（`provide-worker-channel`）。之后主窗口和 Worker 直接通过 port 通信，主进程不转发消息内容。

**要点：**
- 主进程监听 `request-worker-channel`，创建 channel，`port1` 给 worker、`port2` 给 `event.sender`（主窗口）。
- Worker 用 `ipcRenderer.on('new-client', ...)` 收 port，主窗口用 `ipcRenderer.on('provide-worker-channel', ...)` 收 port。

**运行：**
```bash
npm run start:3
```

---

### 案例 4：回复流（一次请求，多次数据 + close）

**文件：** `main4.js`、`preload4.js`、`index4.html`、`renderer4.js`

**功能：** 渲染进程创建 MessageChannel，把 port2 和参数（如 `{ element, count }`）通过 `postMessage('give-me-a-stream', msg, [port2])` 发给主进程。主进程按 `count` 次 `replyPort.postMessage(element)`，最后 `replyPort.close()`。渲染进程在 port1 上多次收数据，并在 `port1.onclose` 得知流结束。

**要点：**
- 普通 IPC 只有“发一条 / 回一条”或 invoke 一次回一次；用 port 可以实现“一条请求、多条回复、再关闭”。
- 主进程发完后 **replyPort.close()**，渲染进程会触发 **close** 事件。

**运行：**
```bash
npm run start:4
```

---

## 📊 案例对比

| 案例 | 作用               | 主进程角色           | 典型 API                         |
|------|--------------------|----------------------|----------------------------------|
| 1    | 渲染↔主进程 port   | 收 port，收发消息    | ipcMain.on + event.ports[0]      |
| 2    | 渲染↔渲染直连      | 建 channel，发两端   | MessageChannelMain + postMessage  |
| 3    | 主窗口↔Worker 直连 | 建 channel，发两端   | ipcMain.on + 两个 webContents.postMessage |
| 4    | 流式回复           | 收 port，多次发再 close | postMessage 多次 + replyPort.close() |

---

## 🚀 快速开始

```bash
npm install
npm run start:1   # 渲染→主进程 port
npm run start:2   # 两渲染进程直连
npm run start:3   # 主窗口↔Worker
npm run start:4   # 回复流
```

---

## 📝 代码结构

```
message-ports/
├── main1.js           # 案例 1 主进程
├── preload1.js
├── index1.html
├── renderer1.js
├── main2.js           # 案例 2 主进程（双窗口）
├── preload2.js
├── index2a.html / index2b.html
├── renderer2a.js / renderer2b.js
├── main3.js           # 案例 3 主进程（Worker 窗口）
├── preload3-app.js / preload3-worker.js
├── index3.html / worker3.html
├── renderer3.js / renderer3-worker.js
├── main4.js           # 案例 4 主进程（流式回复）
├── preload4.js
├── index4.html
├── renderer4.js
├── package.json
└── readme.md
```

---

## 💡 注意点

1. **传 port 只能用 postMessage**：`ipcRenderer.postMessage(channel, message, [port])`、`webContents.postMessage(channel, message, [port])`，第三个参数是 transfer list。
2. **主进程用 MessagePortMain**：`.on('message', (e) => e.data)`、`.start()` 后再收消息。
3. **close 事件**：一端 close 或端口被回收时，另一端可监听 close 做清理或“流结束”判断。
4. **上下文隔离**：本示例在开启 contextIsolation 的前提下，通过 preload 用 contextBridge 暴露 port 或封装好的 API，不直接暴露整个 ipcRenderer。

---

## 🔗 相关链接

- [Electron 中的消息端口](https://www.electronjs.org/zh/docs/latest/tutorial/message-ports)
- [进程间通信 (IPC)](https://www.electronjs.org/zh/docs/latest/tutorial/ipc)
- [Channel Messaging API (MDN)](https://developer.mozilla.org/zh-CN/docs/Web/API/Channel_Messaging_API)
