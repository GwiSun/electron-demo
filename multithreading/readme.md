# Electron 多线程示例

## 📖 介绍

本项目演示了 Electron 中的多线程（Web Workers）功能。通过 Web Workers，可以在后台线程中执行 JavaScript 代码，不会阻塞主线程，让应用保持流畅。

**简单说：** 就像雇了一个助手，让他在后台干活，你（主线程）可以继续做其他事情，不会卡住。

## 📚 来源

本示例基于 Electron 官方文档：
- [多线程教程](https://www.electronjs.org/zh/docs/latest/tutorial/multithreading)

---

## 🎯 多线程是什么？

### 大白话解释

想象一下：
- **主线程** = 你（主程序），负责显示界面、响应用户操作
- **Worker 线程** = 助手（后台线程），负责执行耗时任务

**问题：** 如果让主线程执行耗时任务（比如计算1亿次循环），界面会卡住，用户点击按钮没反应。

**解决：** 把耗时任务交给 Worker 线程，主线程继续工作，界面保持流畅。

### 实际应用场景

1. **大量计算** - 数据处理、图像处理、科学计算
2. **文件操作** - 读取大文件、批量处理文件
3. **网络请求** - 后台下载、数据同步
4. **定时任务** - 定期更新、轮询数据

---

## 🎯 案例说明

### 案例 1：耗时计算 Worker（worker1.js）

**文件：** `main.js` + `index.html` + `worker1.js` + `renderer.js`

**特点：**
- ✅ 在后台执行耗时计算
- ✅ 不阻塞主线程，界面保持流畅
- ✅ 计算完成后返回结果
- ✅ 可以随时取消计算

**实现方式：**

**主进程配置（main.js）：**
```javascript
const mainWindow = new BrowserWindow({
  webPreferences: {
    nodeIntegrationInWorker: true  // 启用 Worker 中的 Node.js 支持
  }
})
```

**创建 Worker（renderer.js）：**
```javascript
const worker = new Worker('worker1.js')

// 发送任务
worker.postMessage({
  type: 'calculate',
  data: 100000000  // 迭代次数
})

// 接收结果
worker.onmessage = (event) => {
  const { type, data } = event.data
  if (type === 'result') {
    console.log('计算结果:', data)
  }
}
```

**Worker 脚本（worker1.js）：**
```javascript
self.onmessage = function(event) {
  const { type, data } = event.data
  
  if (type === 'calculate') {
    // 执行耗时计算
    const result = performHeavyCalculation(data)
    
    // 发送结果回主线程
    self.postMessage({
      type: 'result',
      data: result
    })
  }
}
```

**使用方法：**
1. 运行：`npm start`
2. 在"案例 1"中输入迭代次数
3. 点击"开始计算"
4. 观察：界面不会卡住，可以继续操作
5. 计算完成后显示结果

**适用场景：**
- 大量数据处理
- 复杂计算任务
- 需要保持界面流畅的场景

---

### 案例 2：使用 Node.js API 的 Worker（worker2.js）

**文件：** `main.js` + `index.html` + `worker2.js` + `renderer.js`

**特点：**
- ✅ 在 Worker 中使用 Node.js API（如 `fs`、`path`）
- ✅ 可以读取文件、列出目录
- ✅ 文件操作在后台进行，不阻塞界面
- ⚠️ 需要设置 `nodeIntegrationInWorker: true`

**实现方式：**

**Worker 脚本（worker2.js）：**
```javascript
const fs = require('fs')
const path = require('path')

self.onmessage = function(event) {
  const { type, data } = event.data
  
  if (type === 'readFile') {
    // 在 Worker 中读取文件
    const content = fs.readFileSync(data.path, 'utf-8')
    self.postMessage({
      type: 'fileContent',
      data: { path: data.path, content }
    })
  }
}
```

**使用方法：**
1. 运行：`npm start`
2. 点击"读取当前目录文件"或"列出当前目录"
3. 文件操作在后台进行，界面不会卡住
4. 操作完成后显示结果

**适用场景：**
- 读取大文件
- 批量处理文件
- 文件系统操作

**注意事项：**
- 需要设置 `nodeIntegrationInWorker: true`
- 不能使用 Electron 的内置模块（如 `BrowserWindow`）
- 原生 Node.js 模块可能有线程安全问题

---

### 案例 3：定时任务 Worker（worker3.js）

**文件：** `main.js` + `index.html` + `worker3.js` + `renderer.js`

**特点：**
- ✅ 在后台运行定时任务
- ✅ 定期发送状态更新
- ✅ 可以启动和停止定时器
- ✅ 不占用主线程资源

**实现方式：**

**Worker 脚本（worker3.js）：**
```javascript
let intervalId = null
let counter = 0

self.onmessage = function(event) {
  const { type, data } = event.data
  
  if (type === 'startTimer') {
    intervalId = setInterval(() => {
      counter++
      // 定期发送状态更新
      self.postMessage({
        type: 'timerUpdate',
        data: { counter, timestamp: new Date().toLocaleTimeString() }
      })
    }, data.interval)
  } else if (type === 'stopTimer') {
    clearInterval(intervalId)
  }
}
```

**使用方法：**
1. 运行：`npm start`
2. 设置定时器间隔（毫秒）
3. 点击"启动定时器"
4. 观察：定时器在后台运行，定期更新状态
5. 点击"停止定时器"可以停止

**适用场景：**
- 定期数据更新
- 轮询服务器
- 定时任务
- 状态监控

---

## 🚀 快速开始

### 运行应用

```bash
npm start
```

### 文件结构

```
multithreading/
├── main.js              # 主进程文件（配置 nodeIntegrationInWorker）
├── preload.js           # 预加载脚本
├── index.html           # 界面文件
├── renderer.js          # 渲染进程脚本（创建和管理 Worker）
├── worker1.js           # Worker 1：耗时计算
├── worker2.js           # Worker 2：Node.js API
├── worker3.js           # Worker 3：定时任务
├── package.json
└── readme.md
```

---

## 🔑 关键知识点

### 1. 启用 Node.js 支持

在 `main.js` 中配置：

```javascript
const mainWindow = new BrowserWindow({
  webPreferences: {
    nodeIntegrationInWorker: true  // 启用 Worker 中的 Node.js 支持
  }
})
```

**注意：**
- `nodeIntegrationInWorker` 可以独立于 `nodeIntegration` 使用
- 但 `sandbox` 必须不能设置为 `true`
- 不适用于 SharedWorkers 或 Service Workers

### 2. 创建 Worker

```javascript
const worker = new Worker('worker.js')
```

### 3. 主线程和 Worker 通信

**主线程发送消息到 Worker：**
```javascript
worker.postMessage({
  type: 'task',
  data: { ... }
})
```

**Worker 接收消息：**
```javascript
self.onmessage = function(event) {
  const { type, data } = event.data
  // 处理消息
}
```

**Worker 发送消息到主线程：**
```javascript
self.postMessage({
  type: 'result',
  data: { ... }
})
```

**主线程接收消息：**
```javascript
worker.onmessage = (event) => {
  const { type, data } = event.data
  // 处理结果
}
```

### 4. 终止 Worker

```javascript
worker.terminate()  // 立即终止 Worker
```

### 5. 错误处理

```javascript
worker.onerror = (error) => {
  console.error('Worker 错误:', error)
}
```

---

## ⚠️ 注意事项

### 1. 可用的 API

- ✅ **支持**：Node.js 的所有内置模块（`fs`、`path`、`crypto` 等）
- ✅ **支持**：`asar` 档案通过 Node.js API 读取
- ❌ **不支持**：Electron 的内置模块（如 `BrowserWindow`、`app` 等）

### 2. 原生 Node.js 模块

**⚠️ 重要警告：**

- 大多数原生 Node.js 模块是在假设单线程环境的情况下编写的
- 在 Web Workers 中使用可能导致崩溃和内存损坏
- 即使模块考虑了线程安全，`process.dlopen` 函数也没有考虑线程安全

**安全做法：**

```javascript
// 在 Worker 启动后阻止加载原生模块
process.dlopen = () => {
  throw new Error('Load native module is not safe')
}
const worker = new Worker('script.js')
```

### 3. 内存管理

- Worker 会占用内存，使用完后记得 `terminate()`
- 避免创建过多的 Worker
- 及时清理不需要的 Worker

### 4. 数据传递

- 主线程和 Worker 之间通过消息传递数据
- 数据会被序列化（使用结构化克隆算法）
- 不能直接传递函数、DOM 元素等

---

## 💡 使用建议

### 何时使用 Worker

✅ **适合使用 Worker：**
- 耗时计算（大量循环、数据处理）
- 文件操作（读取大文件、批量处理）
- 网络请求（后台下载、数据同步）
- 定时任务（定期更新、轮询）

❌ **不适合使用 Worker：**
- 简单的操作（不需要 Worker）
- 需要访问 DOM 的操作（Worker 没有 DOM）
- 需要 Electron API 的操作（Worker 不支持）

### 最佳实践

1. **合理使用** - 不要过度使用 Worker，简单任务不需要
2. **及时清理** - 使用完后记得终止 Worker
3. **错误处理** - 始终监听 Worker 的错误事件
4. **避免原生模块** - 尽量不要在 Worker 中使用原生 Node.js 模块

---

## 📊 优势对比

| 特性 | 主线程执行 | Worker 线程执行 |
|------|----------|---------------|
| **界面响应** | ❌ 可能卡顿 | ✅ 保持流畅 |
| **性能** | ⚠️ 受主线程限制 | ✅ 独立线程 |
| **Node.js API** | ✅ 完全支持 | ✅ 支持（需配置） |
| **Electron API** | ✅ 完全支持 | ❌ 不支持 |
| **DOM 访问** | ✅ 可以访问 | ❌ 不能访问 |
| **适用场景** | 简单操作 | 耗时任务 |

---

## 📝 总结

多线程（Web Workers）功能让你可以：

1. ✅ **在后台执行任务** - 不阻塞主线程
2. ✅ **保持界面流畅** - 用户体验更好
3. ✅ **使用 Node.js API** - 在 Worker 中可以使用文件系统等
4. ✅ **提高性能** - 充分利用多核 CPU

**简单记忆：**
- 主线程 = 前台，负责界面
- Worker 线程 = 后台，负责耗时任务
- 两者通过消息传递通信

根据你的需求合理使用 Worker，让应用更流畅！

---

## 🔗 相关资源

- [Electron 官方文档 - 多线程](https://www.electronjs.org/zh/docs/latest/tutorial/multithreading)
- [MDN - Web Workers API](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API)
- [Electron API - BrowserWindow](https://www.electronjs.org/zh/docs/latest/api/browser-window)

