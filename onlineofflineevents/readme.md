# Electron 在线/离线事件探测示例

## 📖 介绍

本项目演示了 Electron 中的在线/离线事件探测功能。可以检测应用的网络连接状态，判断是在线还是离线。

**简单说：** 就像手机上的网络状态指示器一样，可以检测你的应用是否连接到网络。

## 📚 来源

本示例基于 Electron 官方文档：
- [在线/离线事件探测教程](https://www.electronjs.org/zh/docs/latest/tutorial/online-offline-events)

---

## 🎯 在线/离线事件探测是什么？

### 大白话解释

想象一下：
- **手机网络指示器** = 显示手机是否连接到网络
- **Electron 在线/离线检测** = 检测应用是否连接到网络

**就像：**
- 你的手机显示 WiFi 或移动网络图标
- 断开网络时，图标会变化
- 应用可以检测到这个变化

**在 Electron 中：**
- 可以检测网络连接状态
- 可以在主进程或渲染进程中检测
- 可以监听在线/离线事件
- 根据状态调整应用行为

### 实际应用场景

1. **网络状态显示** - 显示连接状态指示器
2. **离线模式** - 网络断开时切换到离线模式
3. **数据同步** - 在线时同步数据，离线时缓存
4. **错误处理** - 网络断开时显示友好提示

---

## 🎯 案例说明

### 案例 1：主进程检测（main1.js）

**文件：** `main1.js` + `preload1.js` + `index1.html`

**特点：**
- ✅ 在主进程中使用 `net.isOnline()` 或 `net.online`
- ✅ 定期检查状态（每3秒）
- ✅ 通过 IPC 发送状态到渲染进程
- ✅ 更可靠的状态检测

**实现方式：**

**主进程（main1.js）：**
```javascript
const { net } = require('electron')

// 方法1：使用 net.isOnline()
const isOnline1 = net.isOnline()

// 方法2：使用 net.online 属性
const isOnline2 = net.online

// 发送状态到渲染进程
mainWindow.webContents.send('online-status-changed', {
  isOnline: isOnline1
})
```

**使用方法：**
1. 运行：`npm run start:1` 或修改 `package.json` 中的 `"main": "main1.js"`
2. 查看界面上的状态指示器
3. 尝试断开网络连接，观察状态变化
4. 查看控制台可以看到主进程的日志输出

**适用场景：**
- 需要从主进程检测状态
- 需要定期检查状态
- 需要更可靠的状态检测

---

### 案例 2：渲染进程检测（main2.js）

**文件：** `main2.js` + `index2.html`

**特点：**
- ✅ 使用标准的 HTML5 API
- ✅ 使用 `navigator.onLine` 属性
- ✅ 监听 `online` 和 `offline` 事件
- ✅ 不需要 IPC 通信
- ✅ 实时响应状态变化

**实现方式：**

**渲染进程（index2.html）：**
```javascript
// 检查当前状态
const isOnline = navigator.onLine

// 监听 online 事件
window.addEventListener('online', () => {
  console.log('网络已连接')
  updateStatus()
})

// 监听 offline 事件
window.addEventListener('offline', () => {
  console.log('网络已断开')
  updateStatus()
})
```

**使用方法：**
1. 运行：`npm run start:2` 或修改 `package.json` 中的 `"main": "main2.js"`
2. 查看界面上的状态指示器
3. 尝试断开网络连接，观察状态变化
4. 状态会实时更新

**适用场景：**
- 在页面中直接检测状态
- 使用标准 Web API
- 需要实时响应状态变化

---

## 🚀 快速开始

### 运行指定案例

1. **案例 1（主进程检测）**
   ```bash
   npm run start:1
   ```
   或修改 `package.json` 中的 `"main": "main1.js"`，然后运行 `npm start`

2. **案例 2（渲染进程检测）**
   ```bash
   npm run start:2
   ```
   或修改 `package.json` 中的 `"main": "main2.js"`

### 文件结构

```
onlineofflineevents/
├── main1.js              # 案例1：主进程检测
├── preload1.js           # 案例1的预加载脚本
├── index1.html           # 案例1的界面
├── main2.js              # 案例2：渲染进程检测
├── index2.html           # 案例2的界面
├── package.json
└── readme.md
```

---

## 🔑 关键知识点

### 1. 主进程检测

**使用 net.isOnline()：**
```javascript
const { net } = require('electron')

const isOnline = net.isOnline()
console.log('在线状态:', isOnline)
```

**使用 net.online 属性：**
```javascript
const { net } = require('electron')

console.log('在线状态:', net.online)
```

**注意：**
- `net` 模块只能在 `app.ready` 事件后使用
- `net.isOnline()` 和 `net.online` 返回相同的值
- 与 `navigator.onLine` 有相同的可靠性特征

### 2. 渲染进程检测

**检查当前状态：**
```javascript
const isOnline = navigator.onLine
```

**监听在线事件：**
```javascript
window.addEventListener('online', () => {
  console.log('网络已连接')
})
```

**监听离线事件：**
```javascript
window.addEventListener('offline', () => {
  console.log('网络已断开')
})
```

### 3. 状态返回值

- `false`：所有网络请求都失败（例如，断开网络）
- `true`：其他情况都返回 true

**⚠️ 重要提示：**
- `true` 值不一定意味着可以访问互联网
- 可能只是网络接口已连接，但无法访问互联网
- 例如：连接到路由器但没有互联网连接

---

## ⚠️ 注意事项

### 1. 误报问题

**问题：**
- `navigator.onLine` 和 `net.online` 返回 `true` 不一定意味着可以访问互联网
- 可能只是网络接口已连接

**解决方案：**
- 如果需要确定是否可以访问互联网，应该进行额外的检查(实际测试中，网线拔掉了，还显示在线，不准确)
- 例如：尝试访问一个已知的服务器

### 2. 虚拟化软件

**问题：**
- 虚拟化软件中的虚拟以太网适配器可能总是显示为"已连接"
- 即使没有实际的互联网连接

**解决方案：**
- 进行实际的网络请求测试
- 不要仅依赖 `navigator.onLine` 或 `net.online`

### 3. 主进程限制

**注意：**
- `net` 模块只能在 `app.ready` 事件后使用
- 在 `app.ready` 之前调用会出错

---

## 💡 使用建议

### 何时使用主进程检测

✅ **适合使用主进程检测：**
- 需要从主进程检测状态
- 需要定期检查状态
- 需要更可靠的状态检测
- 需要跨窗口共享状态

### 何时使用渲染进程检测

✅ **适合使用渲染进程检测：**
- 在页面中直接检测状态
- 使用标准 Web API
- 需要实时响应状态变化
- 不需要主进程参与

### 最佳实践

1. **结合使用** - 可以同时使用两种方式
2. **实际测试** - 不要仅依赖状态值，进行实际的网络请求测试
3. **用户提示** - 网络断开时给用户友好的提示
4. **离线模式** - 实现离线模式，缓存数据

---

## 📊 对比

| 特性 | 主进程检测 | 渲染进程检测 |
|------|----------|------------|
| **API** | `net.isOnline()` / `net.online` | `navigator.onLine` |
| **位置** | 主进程 | 渲染进程 |
| **IPC** | 需要 IPC 通信 | 不需要 |
| **实时性** | 需要定期检查 | 事件驱动，实时 |
| **可靠性** | 相同 | 相同 |
| **适用场景** | 主进程需要状态 | 页面内检测 |

---

## 📝 总结

在线/离线事件探测功能让你可以：

1. ✅ **检测网络状态** - 判断应用是否在线
2. ✅ **实时响应** - 监听在线/离线事件
3. ✅ **灵活实现** - 可以在主进程或渲染进程中检测
4. ✅ **用户友好** - 根据状态调整应用行为

**简单记忆：**
- 主进程检测 = 使用 `net.isOnline()` 或 `net.online`
- 渲染进程检测 = 使用 `navigator.onLine` 和事件
- 两种方式都能检测状态，选择适合的即可
- ⚠️ 注意：`true` 值不一定意味着可以访问互联网,实际不准确，把网线拔掉了还是true

这是一个非常实用的功能，特别适合需要网络状态的应用！

---

## 🔗 相关资源

- [Electron 官方文档 - 在线/离线事件探测](https://www.electronjs.org/zh/docs/latest/tutorial/online-offline-events)
- [Electron API - net](https://www.electronjs.org/zh/docs/latest/api/net)
- [MDN - navigator.onLine](https://developer.mozilla.org/zh-CN/docs/Web/API/Navigator/onLine)

