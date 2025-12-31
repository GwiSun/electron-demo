# Electron 原生文件拖放示例

## 📖 介绍

本项目演示了 Electron 中的原生文件拖放功能。原生文件拖放允许你从应用内拖出文件，放到系统的其他地方（如桌面、文件夹、其他应用）。

**简单说：** 就像在文件管理器中拖文件一样，可以从应用内拖出文件，放到系统的任何地方。

## 📚 来源

本示例基于 Electron 官方文档：
- [原生文件拖 & 放教程](https://www.electronjs.org/zh/docs/latest/tutorial/native-file-drag-drop)

---

## 🎯 原生文件拖放是什么？

### 大白话解释

想象一下：
- **普通拖放** = 在网页内拖放元素（只能在页面内移动）
- **原生文件拖放** = 从应用内拖出文件，放到系统的其他地方（桌面、文件夹等）

**就像：**
- 你在文件管理器中选中一个文件
- 拖到桌面或文件夹
- 文件就被复制过去了

**在 Electron 中：**
- 你可以从应用界面拖出一个元素
- 拖到桌面或文件夹
- 系统会复制对应的文件到目标位置

### 实际应用场景

1. **文件管理器** - 从应用内拖出文件到系统
2. **图片编辑器** - 拖出处理好的图片
3. **文档应用** - 拖出生成的文档
4. **下载管理器** - 拖出下载的文件

---

## 🎯 案例说明

### 完整案例

**文件：** `main.js` + `preload.js` + `renderer.js` + `index.html`

**功能：**
- ✅ 从应用内拖出文件到系统
- ✅ 支持多个文件拖放
- ✅ 可以拖到桌面、文件夹、其他应用
- ✅ 显示拖放状态

**实现流程：**

1. **界面元素设置可拖拽**
   ```html
   <div draggable="true" id="drag1">拖我</div>
   ```

2. **监听拖拽开始事件**
   ```javascript
   drag1.ondragstart = (event) => {
     event.preventDefault()
     window.electronAPI.startDrag('test-file-1.txt')
   }
   ```

3. **通过 IPC 通知主进程**
   ```javascript
   // preload.js
   contextBridge.exposeInMainWorld('electronAPI', {
     startDrag: (fileName) => ipcRenderer.send('ondragstart', fileName)
   })
   ```

4. **主进程启动拖放**
   ```javascript
   // main.js
   ipcMain.on('ondragstart', (event, fileName) => {
     event.sender.startDrag({
       file: path.join(__dirname, fileName),
       icon: path.join(__dirname, 'icon.png')  // 可选
     })
   })
   ```

**使用方法：**
1. 运行：`npm start`
2. 点击并按住拖放元素
3. 拖动到桌面、文件夹或其他应用
4. 松开鼠标，文件就会被复制到目标位置

---

## 🚀 快速开始

### 运行应用

```bash
npm start
```

### 文件结构

```
draganddrop/
├── main.js              # 主进程文件（处理拖放事件）
├── preload.js           # 预加载脚本（暴露 API）
├── renderer.js          # 渲染进程脚本（处理拖拽事件）
├── index.html           # 界面文件
├── test-file-1.txt      # 测试文件 1（自动创建）
├── test-file-2.txt      # 测试文件 2（自动创建）
├── test-document.md     # 测试文件 3（自动创建）
├── package.json
└── readme.md
```

---

## 🔑 关键知识点

### 1. 启用拖拽

在 HTML 中设置元素为可拖拽：

```html
<div draggable="true" id="drag1">拖我</div>
```

### 2. 监听拖拽开始事件

```javascript
element.ondragstart = (event) => {
  event.preventDefault()  // 阻止默认行为
  // 通知主进程开始拖放
  window.electronAPI.startDrag('filename.txt')
}
```

### 3. 主进程启动拖放

```javascript
ipcMain.on('ondragstart', (event, fileName) => {
  event.sender.startDrag({
    file: path.join(__dirname, fileName),  // 文件路径
    icon: path.join(__dirname, 'icon.png')  // 可选：拖放图标
  })
})
```

### 4. startDrag 参数

- `file` - **必需**：要拖放的文件路径
- `icon` - **可选**：拖放时显示的图标路径

---

## ⚙️ 工作原理

### 完整流程

```
用户在界面中开始拖拽元素
    ↓
触发 ondragstart 事件
    ↓
渲染进程调用 window.electronAPI.startDrag()
    ↓
通过 IPC 发送消息到主进程
    ↓
主进程接收消息，调用 event.sender.startDrag()
    ↓
系统开始拖放操作
    ↓
用户拖到目标位置并松开
    ↓
系统复制文件到目标位置
```

### 关键步骤

1. **设置可拖拽** - HTML 元素设置 `draggable="true"`
2. **监听事件** - 监听 `ondragstart` 事件
3. **IPC 通信** - 通过 IPC 通知主进程
4. **启动拖放** - 主进程调用 `startDrag()` API
5. **系统处理** - 系统处理文件复制

---

## 💡 使用建议

### 何时使用

✅ **适合使用原生文件拖放：**
- 文件管理器应用
- 需要导出文件的功能
- 让用户方便地获取文件
- 提供类似系统文件管理器的体验

### 最佳实践

1. **提供视觉反馈** - 拖拽时改变元素样式
2. **显示文件信息** - 让用户知道拖的是什么文件
3. **错误处理** - 检查文件是否存在
4. **自定义图标** - 使用合适的拖放图标

---

## ⚠️ 注意事项

1. **文件路径**
   - 必须使用绝对路径
   - 确保文件存在，否则拖放会失败

2. **图标**
   - 图标是可选的
   - 如果不提供，系统会使用默认图标
   - 图标应该是图片文件（PNG、ICO 等）

3. **跨平台**
   - 功能在所有平台都支持
   - 但拖放行为可能因平台而异

4. **文件复制**
   - 拖放会复制文件，不会移动
   - 原文件仍然存在

---

## 📊 优势

| 特性 | 说明 |
|------|------|
| **用户体验** | ✅ 直观，符合用户习惯 |
| **系统集成** | ✅ 与系统文件管理器一致 |
| **灵活性** | ✅ 可以拖到任何支持的地方 |
| **简单易用** | ✅ API 简单，实现容易 |

---

## 📝 总结

原生文件拖放功能让你可以：

1. ✅ **从应用内拖出文件** - 就像文件管理器一样
2. ✅ **放到系统任何地方** - 桌面、文件夹、其他应用
3. ✅ **提供良好体验** - 符合用户的使用习惯
4. ✅ **简单实现** - API 简单易用

**简单记忆：**
- 设置元素 `draggable="true"`
- 监听 `ondragstart` 事件
- 通过 IPC 通知主进程
- 主进程调用 `startDrag()` 启动拖放

这是一个非常实用的功能，特别适合需要导出文件的应用！

---

## 🔗 相关资源

- [Electron 官方文档 - 原生文件拖 & 放](https://www.electronjs.org/zh/docs/latest/tutorial/native-file-drag-drop)
- [Electron API - webContents.startDrag](https://www.electronjs.org/zh/docs/latest/api/web-contents#contentsstartdragitem)


