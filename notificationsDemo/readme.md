# Electron 通知示例

## 📖 介绍

本项目演示了 Electron 中的通知（Notifications）功能。通知允许应用向用户显示系统级别的通知消息。

**简单说：** 就像手机上的推送通知一样，可以在系统通知区域显示消息，提醒用户重要信息。

## 📚 来源

本示例基于 Electron 官方文档：
- [通知（Notifications）教程](https://www.electronjs.org/zh/docs/latest/tutorial/notifications)

---

## 🎯 通知是什么？

### 大白话解释

想象一下：
- **手机推送通知** = 应用在后台时，系统会显示通知提醒你
- **Electron 通知** = 应用可以向系统发送通知，显示在系统通知区域

**就像：**
- 你收到新邮件时，系统会显示通知
- 下载完成时，系统会显示通知
- 任务完成时，系统会显示通知

**在 Electron 中：**
- 可以在主进程中显示通知
- 也可以在渲染进程中显示通知
- 通知会出现在系统通知区域
- 用户可以点击通知进行交互

### 实际应用场景

1. **消息提醒** - 新消息、新邮件通知
2. **任务完成** - 下载完成、处理完成
3. **系统状态** - 连接状态、错误提示
4. **定时提醒** - 定时任务、提醒事项

### 和 Element UI 这种“页面里的通知”有啥区别？（大白话）

如果你用 Element UI、Ant Design 等 UI 框架，里面也有“通知/Message”组件，那种和本示例里的 **Electron 系统通知** 是两码事：

| | Element UI 通知（页面内） | Electron 通知（本示例） |
|---|--------------------------|--------------------------|
| **长什么样** | 就是你窗口里的一小块 UI，跟着你的页面样式走 | 系统弹出的通知，和微信、QQ、邮件那种一样，出现在**系统通知区域**（Windows 右下角/通知中心、macOS 右上角等） |
| **在哪显示** | 只在你**当前这个应用窗口里** | 在**操作系统**的通知栏里，和别的应用的通知混在一起 |
| **窗口关了 / 最小化** | 看不见了，因为那就是你页面的一部分 | **照样能弹出来**，用户切到别的软件、甚至你窗口最小化，通知还是会出现在系统角落 |
| **典型用途** | 表单提交成功、校验错误、操作反馈——**用户正盯着你界面时**的即时提示 | 下载完成、有人@你、定时提醒——**用户可能没在看你窗口时**也要让他知道 |

**一句话：**  
- **Element UI 通知** = 你应用“内部”的提示条，只在窗口内有效。  
- **Electron 通知** = 让**系统**帮你弹一条，和系统其它应用一个待遇，窗口在不在前面都能提醒用户。

所以：做“操作成功/失败”这种界面反馈，用 UI 框架的组件就行；要做“用户可能已经切走了，但还要提醒他”的通知，就要用本示例里这种 Electron/系统通知。

---

## 🎯 案例说明

### 案例 1：主进程通知（main1.js）

**文件：** `main1.js` + `preload1.js` + `index1.html`

**特点：**
- ✅ 使用 Electron 的 Notification 模块
- ✅ 在主进程中创建和显示
- ✅ 需要调用 `show()` 方法才会显示
- ✅ 可以监听点击事件
- ✅ 通过 IPC 从渲染进程触发

**实现方式：**

**主进程（main1.js）：**
```javascript
const { Notification } = require('electron')

function showNotification(title, body) {
  const notification = new Notification({
    title: title,
    body: body
  })
  
  notification.show()
  
  notification.on('click', () => {
    console.log('通知被点击了')
  })
}
```

**渲染进程（通过 IPC）：**
```javascript
// preload1.js
contextBridge.exposeInMainWorld('electronAPI', {
  showNotification: (title, body) => {
    ipcRenderer.send('show-notification', { title, body })
  }
})
```

**使用方法：**
1. 运行：`npm run start:1` 或修改 `package.json` 中的 `"main": "main1.js"`
2. 应用启动后会显示一个欢迎通知
3. 点击界面上的按钮可以显示不同类型的通知
4. 查看控制台可以看到通知点击的日志

**适用场景：**
- 需要从主进程发送通知
- 需要更多控制权
- 需要跨进程通信

---

### 案例 2：渲染进程通知（main2.js）

**文件：** `main2.js` + `index2.html`

**特点：**
- ✅ 使用标准的 Web Notifications API
- ✅ 直接在渲染进程中使用
- ✅ 不需要 IPC 通信
- ✅ 可以监听点击事件
- ✅ 需要用户授权通知权限

**实现方式：**

**渲染进程（index2.html）：**
```javascript
// 请求通知权限
Notification.requestPermission().then(permission => {
  console.log('通知权限:', permission)
})

// 显示通知
const notification = new Notification('标题', {
  body: '通知内容'
})

// 监听点击事件
notification.onclick = () => {
  console.log('通知被点击了')
}
```

**使用方法：**
1. 运行：`npm run start:2` 或修改 `package.json` 中的 `"main": "main2.js"`
2. 首次使用需要允许通知权限
3. 点击界面上的按钮可以显示不同类型的通知
4. 点击通知后，输出区域会显示相应的消息

**适用场景：**
- 在页面中直接显示通知
- 不需要主进程参与
- 使用标准 Web API

---

## 🚀 快速开始

### 运行指定案例

1. **案例 1（主进程通知）**
   ```bash
   npm run start:1
   ```
   或修改 `package.json` 中的 `"main": "main1.js"`，然后运行 `npm start`

2. **案例 2（渲染进程通知）**
   ```bash
   npm run start:2
   ```
   或修改 `package.json` 中的 `"main": "main2.js"`

### 文件结构

```
notificationsDemo/
├── main1.js              # 案例1：主进程通知
├── preload1.js           # 案例1的预加载脚本
├── index1.html           # 案例1的界面
├── main2.js              # 案例2：渲染进程通知
├── index2.html           # 案例2的界面
├── package.json
└── readme.md
```

---

## 🔑 关键知识点

### 1. 主进程通知

**创建通知：**
```javascript
const { Notification } = require('electron')

const notification = new Notification({
  title: '标题',
  body: '内容'
})
```

**显示通知：**
```javascript
notification.show()  // 必须调用 show() 才会显示
```

**监听事件：**
```javascript
notification.on('click', () => {
  console.log('通知被点击了')
})
```

### 2. 渲染进程通知

**请求权限：**
```javascript
Notification.requestPermission().then(permission => {
  // permission: 'granted', 'denied', 'default'
})
```

**创建通知：**
```javascript
const notification = new Notification('标题', {
  body: '内容',
  icon: '图标路径'  // 可选
})
```

**监听点击：**
```javascript
notification.onclick = () => {
  console.log('通知被点击了')
}
```

### 3. 通知选项

- `title` - 通知标题
- `body` - 通知内容
- `icon` - 通知图标（可选）
- `tag` - 通知标签（可选，用于替换相同标签的通知）

---

## ⚠️ 注意事项

### Windows

1. **AppUserModelID**
   - Windows 上需要设置 `AppUserModelID`
   - 在开发环境中需要调用 `app.setAppUserModelId()`
   - 在生产环境中，Electron 会自动处理

2. **开发环境设置**
   ```javascript
   if (process.platform === 'win32') {
     app.setAppUserModelId(app.getName())
   }
   ```

3. **快捷方式**
   - 需要有一个开始菜单快捷方式
   - Electron 会自动配置（使用 Squirrel 时）

### macOS

1. **大小限制**
   - 通知内容限制为 256 个字节
   - 超过限制会被截断

2. **用户界面指南**
   - 应该遵循苹果的通知人机界面指南

### Linux

1. **libnotify**
   - 使用 `libnotify` 发送通知
   - 支持大多数桌面环境（Cinnamon、GNOME、KDE 等）

### 通用注意事项

1. **权限**
   - 渲染进程通知需要用户授权
   - 首次使用会弹出权限请求

2. **跨平台差异**
   - 不同平台的通知样式可能不同
   - 功能基本相同，但体验可能略有差异

---

## 💡 使用建议

### 何时使用主进程通知

✅ **适合使用主进程通知：**
- 需要从主进程发送通知
- 需要更多控制权
- 需要跨进程通信
- 后台任务完成时

### 何时使用渲染进程通知

✅ **适合使用渲染进程通知：**
- 在页面中直接显示通知
- 不需要主进程参与
- 使用标准 Web API
- 前端交互触发

### 最佳实践

1. **合理使用** - 不要过度发送通知，避免打扰用户
2. **提供信息** - 通知内容要清晰、有用
3. **处理权限** - 检查并请求通知权限
4. **监听事件** - 处理通知点击等交互事件

---

## 📊 对比

| 特性 | 主进程通知 | 渲染进程通知 |
|------|----------|------------|
| **API** | Electron Notification 模块 | Web Notifications API |
| **位置** | 主进程 | 渲染进程 |
| **IPC** | 需要 IPC 通信 | 不需要 |
| **权限** | 不需要用户授权 | 需要用户授权 |
| **控制** | 更多控制权 | 标准 Web API |
| **适用场景** | 后台任务、系统级 | 页面交互、前端 |

---

## 📝 总结

通知功能让你可以：

1. ✅ **显示系统通知** - 在系统通知区域显示消息
2. ✅ **提醒用户** - 重要信息及时提醒
3. ✅ **交互功能** - 用户可以点击通知进行交互
4. ✅ **跨平台支持** - 在所有平台上都能工作

**简单记忆：**
- 主进程通知 = 使用 Electron API，需要 IPC
- 渲染进程通知 = 使用 Web API，直接使用
- 两种方式都能实现通知功能，选择适合的即可

这是一个非常实用的功能，特别适合需要提醒用户的应用！

---

## 🔗 相关资源

- [Electron 官方文档 - 通知（Notifications）](https://www.electronjs.org/zh/docs/latest/tutorial/notifications)
- [Electron API - Notification](https://www.electronjs.org/zh/docs/latest/api/notification)
- [MDN - Web Notifications API](https://developer.mozilla.org/zh-CN/docs/Web/API/Notifications_API)

