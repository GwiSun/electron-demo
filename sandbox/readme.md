# Electron 进程沙盒化示例

## 📖 介绍

本项目演示 Electron 中**进程沙盒化（Sandbox）**的概念和配置方法。从 Electron 20 开始，渲染进程默认启用沙盒，这是 Chromium 的关键安全特性，通过限制对系统资源的访问来减少恶意代码可能造成的伤害。

**简单说：** 沙盒化的渲染进程就像被关在"笼子"里，只能使用 CPU 和内存，不能直接访问文件系统、网络等系统资源。需要通过 IPC 与主进程通信来执行需要权限的操作。

## 📚 来源

- [进程沙盒化 | Electron 官方文档](https://www.electronjs.org/zh/docs/latest/tutorial/sandbox)

---

## 🎯 沙盒是什么？

### 大白话

- **沙盒化**：渲染进程被限制在安全环境中，不能直接访问 Node.js API 和大部分系统资源。
- **默认行为**：Electron 20+ 默认启用沙盒，无需配置。
- **安全优势**：即使渲染进程被注入恶意代码，也无法直接操作文件系统、执行系统命令等危险操作。
- **通信方式**：沙盒化的渲染进程只能通过 IPC 与主进程通信，由主进程代为执行需要权限的操作。

### 关键概念

| 特性 | 说明 |
|------|------|
| **默认启用** | Electron 20+ 渲染进程默认沙盒化 |
| **Node.js 环境** | 沙盒化的渲染进程没有 Node.js 环境 |
| **Preload 脚本** | 仍可使用有限的 Node.js API（如 `electron`、`events`、`timers`、`url`） |
| **IPC 通信** | 必须通过 IPC 与主进程通信来执行需要权限的操作 |
| **禁用方式** | 设置 `sandbox: false` 或 `nodeIntegration: true` |

### 沙盒与 Node.js 集成

**重要：** 启用 Node.js 集成（`nodeIntegration: true`）会**自动禁用沙盒**。两者互斥。

---

## 🎯 案例说明

### 案例 1：默认沙盒（Electron 20+ 默认行为）

**文件：** `main1.js` + `preload1.js` + `renderer1.js` + `index1.html`

**功能：** 演示 Electron 20+ 的默认沙盒行为。渲染进程无法直接访问 Node.js API，必须通过 IPC 与主进程通信。

**特点：**
- 不设置 `sandbox` 选项，使用默认值（true）
- 渲染进程无法直接使用 `require('fs')` 等 Node.js API
- 通过 preload 脚本暴露安全的 API
- 通过 IPC 调用主进程的文件操作

**运行：**
```bash
npm run start:1
```

---

### 案例 2：禁用沙盒（sandbox: false）

**文件：** `main2.js` + `preload2.js` + `renderer2.js` + `index2.html`

**功能：** 演示如何为单个窗口禁用沙盒。**注意：这会带来安全风险，不推荐在生产环境使用。**

**特点：**
- 设置 `sandbox: false`
- 渲染进程仍然没有 Node.js 环境（除非同时设置 `nodeIntegration: true`）
- 主要用于演示和对比

**运行：**
```bash
npm run start:2
```

---

### 案例 3：全局启用沙盒（app.enableSandbox）

**文件：** `main3.js` + `preload3.js` + `renderer3.js` + `index3.html`

**功能：** 演示如何全局强制启用沙盒，覆盖所有窗口的 `sandbox: false` 设置。

**特点：**
- 在应用 `ready` 事件之前调用 `app.enableSandbox()`
- 所有窗口都会被强制沙盒化
- 即使某个窗口设置了 `sandbox: false`，也会被覆盖

**运行：**
```bash
npm run start:3
```

---

### 案例 4：沙盒环境下的 Preload 脚本演示

**文件：** `main4.js` + `preload4.js` + `renderer4.js` + `index4.html`

**功能：** 演示在沙盒环境下，preload 脚本可以使用的有限 Node.js API。

**特点：**
- 展示 preload 脚本中可用的模块：`electron`、`events`、`timers`、`url`
- 展示可用的全局对象：`Buffer`、`process`、`clearImmediate`、`setImmediate`
- 演示如何通过 `contextBridge` 安全地暴露 API
- 演示通过 IPC 与主进程通信

**运行：**
```bash
npm run start:4
```

---

## 📊 沙盒配置对比

| 配置方式 | 代码 | 说明 |
| :------ | :--- | :--- |
| **默认（推荐）** | 不设置 `sandbox` | Electron 20+ 默认启用 |
| **单个窗口禁用** | `sandbox: false` | 仅该窗口禁用沙盒 |
| **全局强制启用** | `app.enableSandbox()` | 所有窗口强制沙盒化 |
| **禁用（测试用）** | `--no-sandbox` CLI 标志 | 完全禁用，仅用于测试 |

---

## 🚀 快速开始

```bash
npm install
npm run start:1   # 默认沙盒
npm run start:2   # 禁用沙盒
npm run start:3   # 全局启用沙盒
npm run start:4   # Preload 脚本演示
```

---

## 📝 代码结构

```text
sandbox/
├── main1.js       # 案例 1 主进程（默认沙盒）
├── preload1.js
├── renderer1.js
├── index1.html
├── main2.js       # 案例 2 主进程（禁用沙盒）
├── preload2.js
├── renderer2.js
├── index2.html
├── main3.js       # 案例 3 主进程（全局启用）
├── preload3.js
├── renderer3.js
├── index3.html
├── main4.js       # 案例 4 主进程（Preload 演示）
├── preload4.js
├── renderer4.js
├── index4.html
├── package.json
└── readme.md
```

---

## 💡 重要注意事项

### 1. 沙盒与 Node.js 集成互斥

启用 Node.js 集成（`nodeIntegration: true`）会**自动禁用沙盒**：

```javascript
// ❌ 这样会禁用沙盒
webPreferences: {
  nodeIntegration: true  // 这会自动禁用沙盒
}

// ✅ 推荐：使用沙盒 + preload + contextBridge
webPreferences: {
  sandbox: true,  // 或默认（Electron 20+）
  preload: path.join(__dirname, 'preload.js'),
  contextIsolation: true
}
```

### 2. Preload 脚本中的可用 API

在沙盒环境下，preload 脚本可以使用：

**模块：**
- `electron`（部分模块：`contextBridge`、`ipcRenderer`、`crashReporter` 等）
- `events`
- `timers`
- `url`

**全局对象：**
- `Buffer`
- `process`
- `clearImmediate` / `setImmediate`

**不支持：**
- `fs`、`path`、`child_process` 等大部分 Node.js 模块
- 不能将 preload 脚本拆分成多个 CommonJS 模块（需要使用 webpack 等打包工具）

### 3. 安全最佳实践

1. **始终启用沙盒**：除非有特殊需求，否则不要禁用沙盒
2. **使用 contextBridge**：通过 `contextBridge.exposeInMainWorld` 暴露最小化的 API
3. **启用上下文隔离**：设置 `contextIsolation: true`（Electron 12+ 默认启用）
4. **验证输入**：主进程应该验证来自渲染进程的所有输入
5. **最小权限原则**：只暴露必要的 API，不要暴露整个 `ipcRenderer`

### 4. 渲染不可信内容

虽然 Electron 的沙盒提供了安全保护，但渲染不受信任的内容（如用户输入的 HTML）仍有风险。建议：

- 始终使用最新的 Electron 版本
- 启用所有安全特性（沙盒、上下文隔离等）
- 使用内容安全策略（CSP）
- 验证和清理所有用户输入

---

## 🔍 调试技巧

### 检查沙盒状态

在渲染进程中，可以通过以下方式检查：

```javascript
// 在 preload 脚本中
console.log('process.sandboxed:', process.sandboxed)  // true 表示已沙盒化
```

### 常见错误

1. **`require is not defined`**：渲染进程尝试使用 Node.js API，但沙盒环境下不可用
   - 解决：通过 preload 脚本和 IPC 与主进程通信

2. **`window.electronAPI is undefined`**：preload 脚本未正确加载
   - 解决：检查 `webPreferences.preload` 路径是否正确

3. **`contextBridge is not available`**：上下文隔离未启用
   - 解决：确保 `contextIsolation: true`（Electron 12+ 默认）

---

## 🔗 相关链接

- [进程沙盒化 | Electron](https://www.electronjs.org/zh/docs/latest/tutorial/sandbox)
- [进程模型](https://www.electronjs.org/zh/docs/latest/tutorial/process-model)
- [上下文隔离](https://www.electronjs.org/zh/docs/latest/tutorial/context-isolation)
- [进程间通信](https://www.electronjs.org/zh/docs/latest/tutorial/ipc)
- [Chromium 沙箱设计文档](https://chromium.googlesource.com/chromium/src/+/main/docs/design/sandbox.md)

