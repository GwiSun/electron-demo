# Electron 效率进程（Utility Process）示例

## 📖 介绍

本项目演示了 Electron 中的**效率进程（Utility Process）**功能。效率进程是一种子进程，用于在主进程之外执行特定任务，不阻塞主进程，可处理 CPU 密集型任务、不受信任的服务或容易崩溃的组件。

**简单说：** 主进程管窗口和界面，把“重活”或“危险活”交给效率进程去做，主进程和窗口保持流畅、稳定。

## 📚 来源

本示例基于 Electron 官方文档：
- [效率进程教程](https://www.electronjs.org/zh/docs/latest/tutorial/utility-process)

---

## 🎯 效率进程是什么？

### 大白话解释

- **主进程** = 负责创建窗口、响应系统事件，必须保持不卡、不崩。
- **效率进程** = 独立子进程，可访问 Node.js API，专门干重活或容易崩的活。

**好处：**
- CPU 密集型任务放在效率进程 → 主进程不卡，窗口照常响应。
- 容易崩溃的组件放在效率进程 → 崩了只影响该进程，主应用可检测并重启。

### 与多线程（Worker）对比

| 特性       | 效率进程 (Utility Process)     | Web Worker / 多线程   |
|------------|--------------------------------|------------------------|
| 运行环境   | 独立进程，完整 Node.js         | 渲染进程内线程         |
| 通信方式   | process.send / postMessage     | postMessage            |
| 崩溃影响   | 仅该进程，主进程可重启         | 可能影响渲染进程       |
| 典型用途   | 重计算、不稳定/不受信任代码   | 渲染进程内耗时计算     |

### 实际应用场景

1. **CPU 密集型**：大量计算、数据处理、加解密、压缩。
2. **崩溃隔离**：第三方插件、不稳定的原生模块、实验性功能。
3. **安全隔离**：不受信任的脚本或服务放在独立进程。
4. **直接通信**：用 MessagePort 让渲染进程与效率进程直连，减少主进程转发。

---

## 🎯 案例说明

### 案例 1：基础示例（创建与通信）

**文件：** `main1.js` + `preload1.js` + `renderer1.js` + `index1.html` + `utility1.js`

**功能：**
- ✅ 创建效率进程并展示状态（启动中 / 运行中 / 已停止）
- ✅ 主进程与效率进程通过 `postMessage` 通信
- ✅ 渲染进程通过 IPC 发送消息、接收效率进程回复
- ✅ 支持“发送消息”“重启进程”

**特点：**
- 最简流程：主进程创建 `UtilityProcess`，加载 `utility1.js`，监听 `message` / `exit` / `spawn`。
- 效率进程里用 `process.on('message')` 和 `process.send()` 与主进程通信。

**使用方法：**
```bash
npm run start:1
```

**实现要点：**

1. **主进程创建效率进程**
   ```javascript
   const utilityProcess = new UtilityProcess({
     path: path.join(__dirname, 'utility1.js')
   })
   ```

2. **主进程与效率进程通信**
   ```javascript
   utilityProcess.on('message', (message) => {
     mainWindow.webContents.send('utility-message', message)
   })
   utilityProcess.postMessage({ type: 'greeting', data: '...' })
   ```

3. **效率进程收发消息**
   ```javascript
   process.on('message', (message) => { ... })
   process.send({ type: 'response', data: '...' })
   ```

**适用场景：**
- 理解效率进程的创建与基础通信。
- 作为后续“CPU 密集型”“崩溃隔离”“直接通信”案例的基础。

---

### 案例 2：CPU 密集型任务

**文件：** `main2.js` + `preload2.js` + `renderer2.js` + `index2.html` + `utility2.js`

**功能：**
- ✅ 在效率进程中执行斐波那契、质数查找、大数求和等 CPU 密集型任务
- ✅ 主进程与窗口不阻塞，任务进行时仍可操作
- ✅ 任务开始/完成有日志与进度展示

**特点：**
- 任务类型与参数由渲染进程选择并传入，主进程转发给效率进程。
- 效率进程只做计算，通过 `process.send` 回传结果。

**使用方法：**
```bash
npm run start:2
```

**实现要点：**

1. **渲染进程发起任务**
   ```javascript
   window.electronAPI.startTask({ taskId, taskType, value })
   ```

2. **主进程转发**
   ```javascript
   ipcMain.on('start-task', (event, taskData) => {
     utilityProcess.postMessage({ type: 'start-task', data: taskData })
   })
   ```

3. **效率进程执行并回传**
   ```javascript
   process.on('message', (message) => {
     if (message.type === 'start-task') {
       const result = performHeavyTask(message.data)
       process.send({ type: 'task-completed', result })
     }
   })
   ```

**适用场景：**
- 大量计算、数据处理、加解密等，避免主进程卡顿。

---

### 案例 3：崩溃隔离

**文件：** `main3.js` + `preload3.js` + `renderer3.js` + `index3.html` + `utility3.js`

**功能：**
- ✅ 演示效率进程内“模拟崩溃”（如抛出未捕获异常）
- ✅ 崩溃后主进程与窗口仍可正常使用
- ✅ 展示崩溃次数、事件日志，支持“重启进程”

**特点：**
- 效率进程收到 `trigger-crash` 后延迟抛出异常，模拟不稳定组件。
- 主进程监听 `exit`，根据退出码判断异常退出，并可通知渲染进程或自动重启。

**使用方法：**
```bash
npm run start:3
```

**实现要点：**

1. **主进程监听退出**
   ```javascript
   utilityProcess.on('exit', (code) => {
     mainWindow.webContents.send('utility-exit', code)
     if (code !== 0) {
       mainWindow.webContents.send('utility-crashed', code)
     }
     utilityProcess = null
   })
   ```

2. **崩溃后重启**
   ```javascript
   ipcMain.on('restart-utility', () => {
     utilityProcess.kill()
     utilityProcess = new UtilityProcess({ path: path.join(__dirname, 'utility3.js') })
     setupUtilityListeners(mainWindow)
   })
   ```

**适用场景：**
- 第三方插件、不稳定的原生模块、实验性功能，放在效率进程里跑，崩了不影响主应用。

---

### 案例 4：渲染进程与效率进程直接通信（MessagePort）

**文件：** `main4.js` + `preload4.js` + `renderer4.js` + `index4.html` + `utility4.js`

**功能：**
- ✅ 使用 `MessageChannelMain` 建立渲染进程与效率进程之间的直连通道
- ✅ 消息在渲染进程与效率进程间直接往来，无需主进程转发内容
- ✅ 输入框发送消息，效率进程回复并显示在日志中

**特点：**
- 主进程只负责创建 `MessageChannel`，把 `port1` 交给渲染进程、`port2` 交给效率进程，之后不参与消息内容转发。
- 渲染进程通过 preload 暴露的 API 使用 port 收发消息。

**使用方法：**
```bash
npm run start:4
```

**实现要点：**

1. **主进程创建通道并分发端口**
   ```javascript
   const { port1, port2 } = new MessageChannelMain()
   utilityProcess.on('spawn', () => {
     utilityProcess.postMessage({ port: port2 }, [port2])
     mainWindow.webContents.postMessage('main-port', null, [port1])
   })
   ```

2. **效率进程接收 port 并通信**
   ```javascript
   process.on('message', (message, transferList) => {
     if (message.port) {
       rendererPort = message.port
       rendererPort.on('message', (event) => {
         rendererPort.postMessage({ type: 'response', data: '...' })
       })
       rendererPort.start()
     }
   })
   ```

3. **渲染进程（preload）接收 port 并转发到页面**
   ```javascript
   ipcRenderer.on('main-port', (event) => {
     rendererPort = event.ports[0]
     rendererPort.on('message', (event) => {
       window.dispatchEvent(new CustomEvent('utility-message', { detail: event.data }))
     })
     rendererPort.start()
   })
   ```

**适用场景：**
- 渲染进程与效率进程需要高频或低延迟通信，且不想经主进程转发每条消息。

---

## 📊 功能对比表

| 案例 | 主要演示点           | 通信路径                     | 典型用途         |
|------|----------------------|------------------------------|------------------|
| 1    | 创建与基础通信       | 渲染 → 主进程 → 效率进程     | 入门、状态展示   |
| 2    | CPU 密集型任务       | 渲染 → 主进程 → 效率进程     | 重计算、不卡主进程 |
| 3    | 崩溃隔离与重启       | 渲染 → 主进程 → 效率进程     | 不稳定/第三方组件 |
| 4    | MessagePort 直接通信 | 渲染 ↔ port ↔ 效率进程      | 高频/直连通信    |

---

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 运行案例

**案例 1：基础示例**
```bash
npm run start:1
```

**案例 2：CPU 密集型任务**
```bash
npm run start:2
```

**案例 3：崩溃隔离**
```bash
npm run start:3
```

**案例 4：直接通信（MessagePort）**
```bash
npm run start:4
```

---

## 📝 代码结构

```
efficiency-process/
├── main1.js              # 案例 1 主进程
├── preload1.js           # 案例 1 预加载
├── renderer1.js          # 案例 1 渲染逻辑
├── index1.html           # 案例 1 页面
├── utility1.js           # 案例 1 效率进程脚本
├── main2.js              # 案例 2 主进程
├── preload2.js           # 案例 2 预加载
├── renderer2.js          # 案例 2 渲染逻辑
├── index2.html           # 案例 2 页面
├── utility2.js           # 案例 2 效率进程（CPU 密集型）
├── main3.js              # 案例 3 主进程
├── preload3.js           # 案例 3 预加载
├── renderer3.js          # 案例 3 渲染逻辑
├── index3.html           # 案例 3 页面
├── utility3.js           # 案例 3 效率进程（模拟崩溃）
├── main4.js              # 案例 4 主进程
├── preload4.js           # 案例 4 预加载
├── renderer4.js          # 案例 4 渲染逻辑
├── index4.html           # 案例 4 页面
├── utility4.js           # 案例 4 效率进程（MessagePort）
├── package.json          # 项目配置
└── readme.md             # 本文档
```

---

## 💡 最佳实践

1. **入口脚本**：`UtilityProcess` 的 `path` 指向的脚本会作为子进程入口，可自由使用 Node.js API（如 `require`、`process`）。
2. **生命周期**：监听 `spawn`、`exit`，在 `window-all-closed` 或应用退出前对效率进程执行 `kill()`，避免僵尸进程。
3. **崩溃恢复**：根据 `exit` 的 code 判断异常退出，必要时重建 `UtilityProcess` 并重新注册监听。
4. **直接通信**：需要渲染进程与效率进程高频通信时，优先考虑 MessagePort，减少主进程参与。

---

## 🔗 相关资源

- [Electron 官方文档 - 效率进程](https://www.electronjs.org/zh/docs/latest/tutorial/utility-process)
- [UtilityProcess API](https://www.electronjs.org/zh/docs/latest/api/utility-process)
- [MessageChannelMain](https://www.electronjs.org/zh/docs/latest/api/message-channel-main)

---

## ❓ 常见问题

**Q: 效率进程和 Web Worker 有什么区别？**  
A: 效率进程是独立进程，可用完整 Node.js；Worker 在渲染进程内，通常无 Node。效率进程崩溃不影响主进程，适合重计算和不可信/不稳定代码。

**Q: 效率进程崩溃后如何恢复？**  
A: 在主进程监听 `exit`，若 `code !== 0` 可视为异常退出，再 `new UtilityProcess(...)` 创建新进程并重新绑定监听即可。

**Q: 渲染进程如何与效率进程直接通信？**  
A: 使用 `MessageChannelMain` 创建 `port1`/`port2`，把 `port1` 通过 `webContents.postMessage` 传给渲染进程，把 `port2` 通过 `utilityProcess.postMessage(..., [port2])` 传给效率进程，双方通过 port 的 `postMessage`/`on('message')` 通信。

**Q: 效率进程里可以用 npm 包吗？**  
A: 可以，效率进程是标准 Node 环境，可以 `require()` 任意已安装的模块。
