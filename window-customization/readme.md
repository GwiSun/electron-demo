# Electron 自定义窗口示例

## 📖 介绍

本项目演示了 Electron 中的自定义窗口功能，包括无边框窗口、自定义标题栏和窗口交互功能。

**简单说：** 就像可以自定义应用的界面一样，Electron 允许你完全自定义窗口的外观和行为，创建独特的用户体验。

## 📚 来源

本示例基于 Electron 官方文档：
- [自定义窗口教程](https://www.electronjs.org/zh/docs/latest/tutorial/window-customization)

---

## 🎯 自定义窗口是什么？

### 大白话解释

想象一下：

- **系统默认窗口** = 操作系统提供的标准窗口（有标题栏、边框、控制按钮）
- **自定义窗口** = 完全由应用控制的窗口外观和行为

**就像：**
- 系统默认窗口就像标准的房子，有固定的门窗样式
- 自定义窗口就像自己设计的房子，可以完全自定义外观

**在 Electron 中：**
- 可以创建无边框窗口（没有系统默认的标题栏和边框）
- 可以自定义标题栏的外观和功能
- 可以定义哪些区域可以拖拽窗口
- 可以创建透明窗口
- 可以完全控制窗口的外观和行为

### 三种主要功能对比

| 功能 | 说明 | 使用场景 |
|------|------|----------|
| **无边框窗口** | 没有系统默认的窗口框架 | 完全自定义外观的应用 |
| **自定义标题栏** | 自己实现的标题栏和控制按钮 | 需要统一跨平台外观 |
| **窗口交互** | 定义可拖拽和不可拖拽区域 | 需要精确控制窗口行为 |

### 实际应用场景

1. **现代化应用** - 创建现代化的、无边框的应用界面
2. **跨平台一致性** - 在不同平台上保持一致的窗口外观
3. **游戏应用** - 创建沉浸式的游戏界面
4. **媒体播放器** - 创建独特的播放器界面
5. **设计工具** - 创建专业的设计工具界面

---

## 🎯 案例说明

### 案例 1：无边框窗口

**文件：** `main1.js` + `index1.html`

**功能：**
- ✅ 创建无边框窗口
- ✅ 展示无边框窗口的特点
- ✅ 说明注意事项

**特点：**
- 最简单的自定义窗口示例
- 没有系统默认的标题栏和边框
- 需要自己实现窗口控制功能

**使用方法：**
```bash
npm run start:1
```

**实现要点：**

1. **创建无边框窗口**
   ```javascript
   const mainWindow = new BrowserWindow({
     frame: false  // 无边框窗口
   })
   ```

2. **注意事项**
   - 无边框窗口没有系统控制按钮
   - 需要自己实现窗口拖拽功能
   - 需要自己实现窗口控制（最小化、最大化、关闭）

**适用场景：**
- 需要完全自定义窗口外观的应用
- 创建现代化的应用界面
- 需要跨平台一致性的应用

---

### 案例 2：自定义标题栏

**文件：** `main2.js` + `preload2.js` + `renderer2.js` + `index2.html`

**功能：**
- ✅ 创建无边框窗口
- ✅ 实现自定义标题栏
- ✅ 实现窗口控制按钮（最小化、最大化、关闭）
- ✅ 实现窗口拖拽功能
- ✅ 监听窗口最大化状态

**特点：**
- 完整的自定义标题栏实现
- 包含窗口图标、标题和控制按钮
- 支持窗口拖拽和状态监听

**使用方法：**
```bash
npm run start:2
```

**实现要点：**

1. **创建无边框窗口**
   ```javascript
   const mainWindow = new BrowserWindow({
     frame: false,
     titleBarStyle: 'hidden'  // macOS 隐藏标题栏
   })
   ```

2. **可拖拽区域（CSS）**
   ```css
   .title-bar {
     -webkit-app-region: drag;  /* 可拖拽 */
   }
   ```

3. **不可拖拽区域（按钮）**
   ```css
   .title-bar-controls {
     -webkit-app-region: no-drag;  /* 不可拖拽 */
   }
   ```

4. **窗口控制（IPC）**
   ```javascript
   // 渲染进程
   window.electronAPI.minimizeWindow()
   window.electronAPI.maximizeWindow()
   window.electronAPI.closeWindow()

   // 主进程
   ipcMain.on('window-minimize', () => {
     mainWindow.minimize()
   })
   ```

5. **监听窗口状态**
   ```javascript
   mainWindow.on('maximize', () => {
     mainWindow.webContents.send('window-maximized', true)
   })
   ```

**适用场景：**
- 需要自定义标题栏的应用
- 需要跨平台一致性的应用
- 现代化的应用界面

---

### 案例 3：窗口交互（拖拽区域）

**文件：** `main3.js` + `preload3.js` + `renderer3.js` + `index3.html`

**功能：**
- ✅ 演示可拖拽和不可拖拽区域
- ✅ 使用 `app-region` CSS 属性
- ✅ 交互式演示不同区域的拖拽行为

**特点：**
- 清晰展示拖拽区域的概念
- 可视化演示不同区域的行为
- 帮助理解窗口交互机制

**使用方法：**
```bash
npm run start:3
```

**实现要点：**

1. **可拖拽区域**
   ```css
   .draggable-area {
     -webkit-app-region: drag;
   }
   ```

2. **不可拖拽区域**
   ```css
   .non-draggable-area {
     -webkit-app-region: no-drag;
   }
   ```

3. **混合使用**
   - 标题栏设置为 `drag`，可以拖拽窗口
   - 按钮区域设置为 `no-drag`，可以正常点击
   - 内容区域根据需要设置

**适用场景：**
- 需要精确控制窗口拖拽行为的应用
- 有复杂布局的应用
- 需要部分区域可拖拽、部分区域不可拖拽的应用

---

### 案例 4：综合示例

**文件：** `main4.js` + `preload4.js` + `renderer4.js` + `index4.html`

**功能：**
- ✅ 完整的自定义窗口实现
- ✅ 无边框窗口
- ✅ 自定义标题栏
- ✅ 窗口控制功能
- ✅ 窗口拖拽功能
- ✅ 透明窗口（可选）

**特点：**
- 展示所有功能的综合使用
- 提供完整的用户界面
- 可以作为实际应用的参考

**使用方法：**
```bash
npm run start:4
```

**适用场景：**
- 学习所有功能的综合使用
- 作为实际应用的参考
- 测试所有功能的交互

---

## 📊 功能对比表

| 功能 | API/属性 | 平台支持 | 主要用途 |
|------|----------|----------|----------|
| **无边框窗口** | `frame: false` | 全平台 | 完全自定义窗口外观 |
| **透明窗口** | `transparent: true` | 全平台 | 创建透明效果 |
| **可拖拽区域** | `-webkit-app-region: drag` | 全平台 | 定义可拖拽区域 |
| **不可拖拽区域** | `-webkit-app-region: no-drag` | 全平台 | 定义不可拖拽区域 |
| **隐藏标题栏（macOS）** | `titleBarStyle: 'hidden'` | macOS | 隐藏系统标题栏 |

---

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 运行案例

**案例 1：无边框窗口**
```bash
npm run start:1
```

**案例 2：自定义标题栏**
```bash
npm run start:2
```

**案例 3：窗口交互**
```bash
npm run start:3
```

**案例 4：综合示例**
```bash
npm run start:4
```

---

## 💡 最佳实践

### 无边框窗口

1. **实现窗口控制** - 必须实现最小化、最大化、关闭功能
2. **实现窗口拖拽** - 使用 `app-region: drag` 定义可拖拽区域
3. **考虑用户体验** - 确保用户可以正常操作窗口

### 自定义标题栏

1. **保持一致性** - 在不同平台上保持一致的标题栏外观
2. **清晰的按钮** - 窗口控制按钮要清晰易识别
3. **响应式设计** - 标题栏要适应不同窗口大小

### 窗口交互

1. **合理划分区域** - 明确哪些区域可拖拽，哪些不可拖拽
2. **避免冲突** - 确保可拖拽区域和交互元素不冲突
3. **用户友好** - 拖拽行为要符合用户预期

### 透明窗口

1. **性能考虑** - 透明窗口可能影响性能
2. **视觉设计** - 确保内容在透明背景上清晰可见
3. **平台差异** - 不同平台的透明效果可能不同

---

## 📝 代码结构

```
window-customization/
├── main1.js              # 无边框窗口案例主进程
├── index1.html           # 无边框窗口案例界面
├── main2.js              # 自定义标题栏案例主进程
├── preload2.js           # 自定义标题栏案例预加载脚本
├── renderer2.js          # 自定义标题栏案例渲染进程脚本
├── index2.html           # 自定义标题栏案例界面
├── main3.js              # 窗口交互案例主进程
├── preload3.js           # 窗口交互案例预加载脚本
├── renderer3.js          # 窗口交互案例渲染进程脚本
├── index3.html           # 窗口交互案例界面
├── main4.js              # 综合示例主进程
├── preload4.js           # 综合示例预加载脚本
├── renderer4.js          # 综合示例渲染进程脚本
├── index4.html           # 综合示例界面
├── package.json          # 项目配置
└── readme.md            # 本文档
```

---

## 🎓 学习要点

1. **无边框窗口是基础**
   - 使用 `frame: false` 创建无边框窗口
   - 需要自己实现所有窗口控制功能

2. **app-region 控制拖拽**
   - `drag` - 可拖拽区域
   - `no-drag` - 不可拖拽区域
   - 合理使用可以精确控制窗口行为

3. **窗口控制通过 IPC**
   - 渲染进程通过 IPC 请求窗口操作
   - 主进程执行实际的窗口控制方法

4. **跨平台考虑**
   - 不同平台的窗口行为可能不同
   - macOS 有特殊的 `titleBarStyle` 选项
   - 需要考虑不同平台的用户体验

5. **性能和安全**
   - 透明窗口可能影响性能
   - 无边框窗口需要自己处理安全性

---

## 🔗 相关资源

- [Electron 官方文档 - 自定义窗口](https://www.electronjs.org/zh/docs/latest/tutorial/window-customization)
- [BrowserWindow API 文档](https://www.electronjs.org/zh/docs/latest/api/browser-window)

---

## ❓ 常见问题

### Q: 无边框窗口如何关闭？

**A:** 需要自己实现关闭按钮，通过 IPC 调用 `mainWindow.close()`。

### Q: 如何实现窗口拖拽？

**A:** 使用 CSS 属性 `-webkit-app-region: drag` 定义可拖拽区域。

### Q: 按钮区域为什么不能拖拽？

**A:** 按钮区域需要设置为 `-webkit-app-region: no-drag`，否则无法点击。

### Q: 透明窗口在所有平台都支持吗？

**A:** 是的，但不同平台的透明效果可能不同。macOS 和 Windows 支持较好。

### Q: 如何监听窗口最大化状态？

**A:** 监听 `maximize` 和 `unmaximize` 事件，然后通过 IPC 通知渲染进程。

### Q: macOS 的 titleBarStyle 是什么？

**A:** macOS 特有的选项，可以隐藏系统标题栏，同时保留系统控制按钮。

---

## 📄 许可证

ISC
