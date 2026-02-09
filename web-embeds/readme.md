# Electron Web 嵌入示例

## 📖 介绍

本项目演示了 Electron 中在 `BrowserWindow` 里集成第三方 web 内容的三种方式：`<iframe>`、`<webview>` 和 `WebContentsView`。

**简单说：** 就像在网页中嵌入其他网页一样，Electron 提供了多种方式来在你的应用中显示外部网页内容。

## 📚 来源

本示例基于 Electron 官方文档：
- [Web 嵌入教程](https://www.electronjs.org/zh/docs/latest/tutorial/web-embeds)

---

## 🎯 Web 嵌入是什么？

### 大白话解释

想象一下：

- **网页中的 iframe** = 在一个网页里嵌入另一个网页
- **Electron Web 嵌入** = 在 Electron 应用中嵌入外部网页内容

**就像：**
- 你在看一个网页，这个网页里有一个小窗口显示另一个网站的内容
- 或者你的应用需要显示一些在线内容（比如帮助文档、在线地图等）

**在 Electron 中：**
- 可以在应用中嵌入外部网页
- 可以控制嵌入内容的加载、导航等行为
- 可以监听嵌入内容的各种事件
- 可以限制嵌入内容的功能（安全考虑）

### 三种嵌入方式对比

| 方式 | 特点 | 适用场景 | 推荐度 |
|------|------|----------|--------|
| **Iframe** | 简单、标准、安全 | 简单的网页嵌入 | ⭐⭐⭐⭐⭐ |
| **WebView** | 功能强大但不稳定 | 需要更多控制（不推荐） | ⭐⭐ |
| **WebContentsView** | 最大控制权 | 复杂布局、精确控制 | ⭐⭐⭐⭐ |

### 实际应用场景

1. **帮助文档** - 在应用中嵌入在线帮助文档
2. **在线地图** - 嵌入地图服务（如百度地图、高德地图）
3. **第三方服务** - 嵌入第三方服务（如支付页面、登录页面）
4. **内容展示** - 在应用中展示外部网页内容
5. **浏览器功能** - 实现类似浏览器的多标签页功能

---

## 🎯 案例说明

### 案例 1：Iframe 嵌入

**文件：** `main1.js` + `index1.html`

**功能：**
- ✅ 使用标准的 `<iframe>` 标签嵌入外部网页
- ✅ 使用 `sandbox` 属性限制功能，提高安全性
- ✅ 展示多个 iframe 示例

**特点：**
- 最简单的方式
- 行为与普通浏览器中的 iframe 一致
- 可以通过 CSP（Content Security Policy）控制权限
- 使用 `sandbox` 属性可以限制功能

**使用方法：**
```bash
npm run start:1
```

**实现要点：**

1. **基本用法**
   ```html
   <iframe 
     src="https://www.electronjs.org" 
     sandbox="allow-same-origin allow-scripts allow-forms allow-popups">
   </iframe>
   ```

2. **Sandbox 属性说明**
   - `allow-same-origin` - 允许同源访问
   - `allow-scripts` - 允许执行脚本
   - `allow-forms` - 允许表单提交
   - `allow-popups` - 允许弹出窗口

3. **CSP 配置**
   ```html
   <meta http-equiv="Content-Security-Policy" 
         content="default-src 'self'; frame-src https://www.electronjs.org https://www.baidu.com;">
   ```

**适用场景：**
- 简单的网页嵌入
- 不需要太多控制的情况
- 安全性要求较高的场景

---

### 案例 2：WebView 嵌入

**文件：** `main2.js` + `preload2.js` + `index2.html`

**功能：**
- ✅ 使用 `<webview>` 标签嵌入外部网页
- ✅ 提供导航控制（前进/后退/刷新）
- ✅ 监听加载状态和标题变化
- ✅ 动态加载 URL

**特点：**
- 自定义元素，仅在 Electron 内工作
- 以 "进程外 iframe" 实现
- 所有通信都是异步使用 IPC 进行
- 提供类似 `webContents` 的方法和事件

**⚠️ 重要提示：**
Electron 官方**不推荐使用 WebView**，因为该标签正在经历重大的架构变化，可能影响应用的稳定性。建议使用 `iframe` 或 `WebContentsView` 作为替代方案。

**使用方法：**
```bash
npm run start:2
```

**实现要点：**

1. **启用 WebView**
   ```javascript
   // main.js
   webPreferences: {
     webviewTag: true  // 必须启用
   }
   ```

2. **基本用法**
   ```html
   <webview 
     id="webview"
     src="https://www.electronjs.org"
     allowpopups>
   </webview>
   ```

3. **监听事件**
   ```javascript
   webview.addEventListener('did-start-loading', () => {
     console.log('开始加载')
   })

   webview.addEventListener('did-stop-loading', () => {
     console.log('加载完成')
   })

   webview.addEventListener('page-title-updated', (event) => {
     console.log('标题:', event.title)
   })
   ```

4. **控制方法**
   ```javascript
   webview.loadURL('https://example.com')  // 加载 URL
   webview.goBack()                        // 后退
   webview.goForward()                     // 前进
   webview.reload()                        // 刷新
   ```

**适用场景：**
- 需要更多控制但不想使用 WebContentsView 的情况
- ⚠️ 注意：官方不推荐，建议使用替代方案

---

### 案例 3：WebContentsView 嵌入

**文件：** `main3.js` + `preload3.js` + `renderer3.js` + `index3.html`

**功能：**
- ✅ 使用 `BrowserView`（WebContentsView 的底层实现）嵌入外部网页
- ✅ 由主进程完全控制位置和大小
- ✅ 提供导航控制（前进/后退/刷新）
- ✅ 实时显示加载状态、标题和 URL
- ✅ 自动调整大小以适应窗口

**特点：**
- 不是 DOM 的一部分
- 由主进程创建、控制、定位和调整大小
- 提供最大的控制能力
- 可以实现复杂的布局（多个页面叠加）
- 需要主进程和渲染进程协调

**使用方法：**
```bash
npm run start:3
```

**实现要点：**

1. **创建 BrowserView**
   ```javascript
   // main.js
   const { BrowserView } = require('electron')
   
   const webContentsView = new BrowserView({
     webPreferences: {
       nodeIntegration: false,
       contextIsolation: true
     }
   })
   ```

2. **添加到窗口并设置位置**
   ```javascript
   mainWindow.setBrowserView(webContentsView)
   
   webContentsView.setBounds({
     x: 0,
     y: 120,        // 控制面板高度
     width: 1200,
     height: 680    // 窗口高度 - 控制面板高度
   })
   ```

3. **监听窗口大小变化**
   ```javascript
   mainWindow.on('resize', () => {
     const [width, height] = mainWindow.getContentSize()
     webContentsView.setBounds({
       x: 0,
       y: 120,
       width: width,
       height: height - 120
     })
   })
   ```

4. **加载 URL**
   ```javascript
   webContentsView.webContents.loadURL('https://www.electronjs.org')
   ```

5. **监听事件**
   ```javascript
   webContentsView.webContents.on('did-start-loading', () => {
     mainWindow.webContents.send('webview-loading', true)
   })

   webContentsView.webContents.on('page-title-updated', (event, title) => {
     mainWindow.webContents.send('webview-title', title)
   })
   ```

6. **IPC 通信**
   ```javascript
   // main.js
   ipcMain.on('webview-load-url', (event, url) => {
     webContentsView.webContents.loadURL(url)
   })

   // preload.js
   contextBridge.exposeInMainWorld('electronAPI', {
     loadURL: (url) => {
       ipcRenderer.send('webview-load-url', url)
     }
   })
   ```

**适用场景：**
- 需要精确控制位置和大小的场景
- 需要多个页面叠加的复杂布局
- 需要最大控制能力的场景
- 类似浏览器的多标签页功能

---

## 📊 三种方式对比

| 特性 | Iframe | WebView | WebContentsView |
|------|--------|---------|-----------------|
| **实现方式** | DOM 元素 | 自定义元素（进程外 iframe） | 主进程对象（BrowserView） |
| **控制能力** | 基础 | 中等 | 最大 |
| **性能** | 好 | 稍慢 | 好 |
| **安全性** | 高（sandbox） | 中等 | 高 |
| **稳定性** | 高 | ⚠️ 低（架构变化） | 高 |
| **推荐度** | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐ |
| **适用场景** | 简单嵌入 | 需要更多控制（不推荐） | 复杂布局、精确控制 |

---

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 运行案例

**案例 1：Iframe**
```bash
npm run start:1
```

**案例 2：WebView**
```bash
npm run start:2
```

**案例 3：WebContentsView**
```bash
npm run start:3
```

---

## 💡 选择建议

### 什么时候用 Iframe？

- ✅ 简单的网页嵌入
- ✅ 不需要太多控制
- ✅ 安全性要求高
- ✅ 希望代码简单

**推荐：** 大多数情况下优先使用 iframe

### 什么时候用 WebView？

- ⚠️ 需要更多控制但不想用 WebContentsView
- ⚠️ **注意：官方不推荐，建议使用替代方案**

### 什么时候用 WebContentsView？

- ✅ 需要精确控制位置和大小
- ✅ 需要多个页面叠加
- ✅ 需要实现类似浏览器的功能
- ✅ 需要最大的控制能力

**推荐：** 复杂场景使用 WebContentsView

---

## 🔒 安全注意事项

1. **使用 Sandbox**
   - Iframe 使用 `sandbox` 属性限制功能
   - 只允许必要的权限

2. **CSP 配置**
   - 配置 Content Security Policy
   - 限制可以加载的外部资源

3. **验证 URL**
   - 验证要加载的 URL
   - 防止加载恶意网站

4. **隔离内容**
   - 使用 `contextIsolation: true`
   - 使用 `nodeIntegration: false`

---

## 📝 代码结构

```
web-embeds/
├── main1.js              # Iframe 案例主进程
├── index1.html           # Iframe 案例界面
├── main2.js              # WebView 案例主进程
├── preload2.js           # WebView 案例预加载脚本
├── index2.html           # WebView 案例界面
├── main3.js              # WebContentsView 案例主进程
├── preload3.js           # WebContentsView 案例预加载脚本
├── renderer3.js          # WebContentsView 案例渲染进程脚本
├── index3.html           # WebContentsView 案例界面
├── package.json          # 项目配置
└── readme.md             # 本文档
```

---

## 🎓 学习要点

1. **Iframe 是最简单的方式**
   - 使用标准的 HTML 标签
   - 行为与浏览器一致
   - 通过 sandbox 提高安全性

2. **WebView 不推荐使用**
   - 官方不推荐
   - 架构变化可能影响稳定性
   - 建议使用替代方案

3. **WebContentsView 提供最大控制**
   - 由主进程完全控制
   - 可以实现复杂布局
   - 需要主进程和渲染进程协调

4. **安全第一**
   - 使用 sandbox 限制功能
   - 配置 CSP 策略
   - 验证要加载的内容

---

## 🔗 相关资源

- [Electron 官方文档 - Web 嵌入](https://www.electronjs.org/zh/docs/latest/tutorial/web-embeds)
- [MDN - Iframe](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/iframe)
- [Content Security Policy](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/CSP)

---

## ❓ 常见问题

### Q: 应该选择哪种方式？

**A:** 大多数情况下使用 **Iframe**。如果需要精确控制位置和大小，使用 **WebContentsView**。**不推荐使用 WebView**。

### Q: WebView 为什么不被推荐？

**A:** WebView 正在经历重大的架构变化，可能影响应用的稳定性。Electron 官方建议使用 iframe 或 WebContentsView 作为替代方案。

### Q: WebContentsView 和 BrowserView 是什么关系？

**A:** WebContentsView 是 Electron 中的概念，在实现上使用 `BrowserView` 类。`BrowserView` 是 WebContentsView 的底层实现。

### Q: 如何限制嵌入内容的功能？

**A:** 
- Iframe：使用 `sandbox` 属性
- WebView：通过 `webPreferences` 配置
- WebContentsView：通过 `webPreferences` 配置

### Q: 可以嵌入本地文件吗？

**A:** 可以，使用 `file://` 协议或 `loadFile()` 方法。

---

## 📄 许可证

ISC
