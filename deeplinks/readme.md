# Electron 深度链接（Deep Links）示例

## 📖 介绍

这是一个完整的 Electron 深度链接功能示例。深度链接允许其他应用（如浏览器、邮件客户端等）通过特殊链接来启动或激活你的 Electron 应用。

**简单说：** 就像给应用一个"专属电话号码"，其他应用可以"拨打"这个号码来启动你的应用。

## 📚 来源

本示例基于 Electron 官方文档：

- [深度链接 (Deep Links) 教程](https://www.electronjs.org/zh/docs/latest/tutorial/launch-app-from-url-in-another-app)

---

## 🎯 功能说明

### 这个功能是干什么的？

让其他应用（比如浏览器）通过一个特殊链接来启动或激活你的 Electron 应用。

### 实际应用场景

1. **邮箱验证链接** - 用户点击邮件中的链接，应用自动启动并完成验证
2. **分享功能** - 用户在网页上点击"用我的应用打开"，应用启动并加载内容
3. **单点登录（SSO）** - 用户在网页上点击"用应用登录"，应用自动完成登录
4. **笔记应用** - 点击链接自动打开指定的笔记

---

## 📁 项目结构

```text
deeplinks/
├── main.js          # 主进程文件（协议注册、事件处理）
├── preload.js       # 预加载脚本（安全地暴露 API）
├── index.html       # 界面文件（显示接收到的链接）
├── package.json     # 项目配置
└── readme.md        # 本文档
```

---

## 📝 文件说明

### 1. main.js - 主进程

**核心功能：**

#### 协议注册

```javascript
const PROTOCOL_NAME = 'electron-demo'

// 开发环境
if (process.defaultApp) {
  if (process.argv.length >= 2) {
    app.setAsDefaultProtocolClient(PROTOCOL_NAME, process.execPath, [
      path.resolve(process.argv[1])
    ])
  }
} else {
  // 生产环境
  app.setAsDefaultProtocolClient(PROTOCOL_NAME)
}
```

#### 深度链接处理函数

```javascript
function handleDeepLink(url) {
  // 解析 URL：electron-demo://action?param=value
  const urlObj = new URL(url)
  const action = urlObj.hostname || urlObj.pathname.replace('/', '') || 'open'
  const params = new URLSearchParams(urlObj.search)
  
  // 发送到渲染进程显示
  mainWindow.webContents.send('deep-link-received', {
    url,
    action,
    params: Object.fromEntries(params)
  })
  
  // 根据 action 执行相应操作
  switch (action) {
    case 'open':      // 打开/激活应用
    case 'page':      // 打开指定页面
    case 'message':   // 显示消息对话框
    // ...
  }
}
```

#### 跨平台事件处理

**Windows/Linux：**

```javascript
app.on('second-instance', (event, commandLine) => {
  const url = commandLine.pop()
  if (url && url.startsWith(`${PROTOCOL_NAME}://`)) {
    handleDeepLink(url)
  }
})
```

**macOS：**

```javascript
app.on('open-url', (event, url) => {
  event.preventDefault()
  handleDeepLink(url)
})
```

### 2. preload.js - 预加载脚本

安全地暴露 IPC 通信 API 给渲染进程：

```javascript
contextBridge.exposeInMainWorld('electronAPI', {
  onDeepLink: (callback) => {
    ipcRenderer.on('deep-link-received', (event, data) => callback(data))
  }
})
```

### 3. index.html - 界面文件

**主要功能：**

- 显示接收到的深度链接信息
- 提供测试链接按钮
- 实时显示链接的 action 和参数

**关键代码：**

```javascript
// 监听来自主进程的深度链接消息
window.electronAPI.onDeepLink((data) => {
  // 显示完整链接
  linkDisplay.textContent = data.url
  
  // 显示 Action
  actionDisplay.innerHTML = `<strong>Action:</strong> ${data.action}`
  
  // 显示参数
  // ...
})
```

---

## 🧪 测试链接

界面中提供了以下测试链接，点击后会在浏览器中打开，然后触发应用：

1. **electron-demo://open**
   - 功能：打开/激活应用
   - 无参数

2. **electron-demo://page?page=home**
   - 功能：打开指定页面
   - 参数：`page=home`

3. **electron-demo://message?message=Hello%20World!**
   - 功能：显示消息对话框
   - 参数：`message=Hello World!`

4. **electron-demo://user?id=123&name=张三**
   - 功能：传递用户信息
   - 参数：`id=123`, `name=张三`

---

## 🚀 使用方法

### 1. 安装依赖

```bash
npm install
```

### 2. 运行应用

```bash
npm start
```

### 3. 测试深度链接

1. 应用启动后，在界面中点击测试链接
2. 浏览器会提示是否打开应用
3. 选择"打开"或"允许"
4. 应用会接收并显示链接信息

### 4. 查看效果

- 应用界面会显示接收到的完整 URL
- 显示解析出的 action
- 显示所有参数（如果有）

---

## ⚙️ 工作原理

### 完整流程

```text
用户点击链接（浏览器中）
    ↓
系统识别协议：electron-demo://
    ↓
系统启动应用（如果未运行）或激活应用（如果已运行）
    ↓
主进程接收链接
    ↓
解析 URL（action 和参数）
    ↓
发送到渲染进程显示
    ↓
根据 action 执行相应操作
```

### 关键步骤

1. **协议注册** - 告诉系统 `electron-demo://` 协议归这个应用处理
2. **单实例锁定** - 确保只有一个应用实例运行（Windows/Linux）
3. **事件监听** - 监听 `second-instance`（Windows/Linux）或 `open-url`（macOS）
4. **链接解析** - 使用 `URL` 和 `URLSearchParams` 解析链接
5. **IPC 通信** - 通过 IPC 将链接信息发送到渲染进程

---

## 🔧 代码详解

### 协议注册逻辑

```javascript
// 开发环境和生产环境需要不同的处理方式
if (process.defaultApp) {
  // 开发环境：需要指定可执行文件路径
  app.setAsDefaultProtocolClient(PROTOCOL_NAME, process.execPath, [
    path.resolve(process.argv[1])
  ])
} else {
  // 生产环境：直接注册
  app.setAsDefaultProtocolClient(PROTOCOL_NAME)
}
```

### URL 解析

```javascript
// 处理格式：electron-demo://action?param=value
const urlObj = new URL(url)
const action = urlObj.hostname || urlObj.pathname.replace('/', '') || 'open'
const params = new URLSearchParams(urlObj.search)
```

### 跨平台差异

| 平台 | 事件 | 说明 |
|------|------|------|
| Windows/Linux | `second-instance` | 应用已运行时触发 |
| macOS | `open-url` | 应用启动或激活时触发 |
| Windows | `process.argv` | 首次启动时从命令行参数获取 |

---

## ⚠️ 注意事项

### 1. 打包后才能完全工作（macOS/Linux）

- 在开发环境中，这个功能可能不会完全工作
- 需要打包应用后才能真正注册协议
- **Windows 在开发环境中可以测试**

### 2. 协议名称规范

- 协议名应该是小写字母和数字
- 不能包含特殊字符
- 本示例使用：`electron-demo`

### 3. 安全性

- 验证链接来源
- 对参数进行验证和清理
- 防止恶意链接攻击

### 4. 单实例处理

- Windows/Linux 使用 `requestSingleInstanceLock()` 确保单实例
- 如果已有实例运行，新实例会退出，链接会传递给已有实例

---

## 💡 开发建议

### 1. 设计 URL 结构

```text
electron-demo://action?param1=value1&param2=value2
```

### 2. 统一处理入口

所有深度链接都通过 `handleDeepLink()` 函数处理，便于维护。

### 3. 错误处理

代码中已经包含了 try-catch 错误处理，确保解析失败时不会崩溃。

### 4. 测试

- 在不同平台测试
- 测试应用已运行和未运行的情况
- 测试各种参数组合

---

## 📋 支持的 Action

| Action | 功能 | 参数 | 说明 |
|--------|------|------|------|
| `open` | 打开/激活应用 | 无 | 如果窗口最小化则恢复，然后聚焦 |
| `page` | 打开指定页面 | `page` | 需要 page 参数，在控制台输出 |
| `message` | 显示消息 | `message` | 需要 message 参数，显示对话框 |
| 其他 | 记录日志 | 任意 | 所有 action 都会被记录和显示 |

---

## 🎓 总结

这个示例展示了：

1. ✅ **协议注册** - 如何注册自定义协议
2. ✅ **跨平台处理** - Windows/Linux 和 macOS 的不同处理方式
3. ✅ **链接解析** - 如何解析 URL 的 action 和参数
4. ✅ **IPC 通信** - 主进程和渲染进程的通信
5. ✅ **界面展示** - 实时显示接收到的链接信息

这是一个完整的、可直接运行的深度链接示例，适合学习和参考！

---

## 🔗 相关资源

- [Electron 官方文档 - 深度链接](https://www.electronjs.org/zh/docs/latest/tutorial/launch-app-from-url-in-another-app)
- [Electron API - app.setAsDefaultProtocolClient](https://www.electronjs.org/zh/docs/latest/api/app#appsetasdefaultprotocolclientprotocol-path-args)
- [Electron API - app.requestSingleInstanceLock](https://www.electronjs.org/zh/docs/latest/api/app#apprequestsingleinstancelock)
