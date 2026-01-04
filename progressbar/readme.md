# Electron 进度条示例

## 📖 介绍

本项目演示了 Electron 中的进度条（Progress Bar）功能。进度条可以在任务栏（Windows）、Dock（macOS）或 Launcher（Linux Unity）上显示任务的进度。

**简单说：** 就像下载文件时任务栏显示的进度条一样，可以在系统任务栏或 Dock 上显示应用的进度。

## 📚 来源

本示例基于 Electron 官方文档：
- [进度条教程](https://www.electronjs.org/zh/docs/latest/tutorial/progress-bar)

---

## 🎯 进度条是什么？

### 大白话解释

想象一下：
- **下载进度条** = 下载文件时，任务栏显示下载进度
- **Electron 进度条** = 应用可以在任务栏或 Dock 上显示自己的进度

**就像：**
- 你下载文件时，任务栏按钮会显示进度条
- 你安装软件时，任务栏会显示安装进度
- 应用可以显示任何任务的进度

**在 Electron 中：**
- 可以在任务栏（Windows）、Dock（macOS）或 Launcher（Linux）上显示进度条
- 使用 `setProgressBar()` 方法设置进度
- 进度值在 0-1 之间（0% 到 100%）
- 可以显示不确定状态或清除进度条

### 实际应用场景

1. **文件下载** - 显示下载进度
2. **文件上传** - 显示上传进度
3. **数据处理** - 显示处理进度
4. **安装/更新** - 显示安装或更新进度
5. **批量操作** - 显示批量操作的进度

---

## 🎯 案例说明

### 案例 1：自动进度条（main1.js）

**文件：** `main1.js` + `index1.html`

**特点：**
- ✅ 自动循环显示进度
- ✅ 从 0% 增长到 100%
- ✅ 超过 100% 后显示不确定状态或固定在 100%
- ✅ 然后重置并循环

**实现方式：**
```javascript
let progress = 0
const INCREMENT = 0.03

setInterval(() => {
  // 更新进度条（0-1 之间显示进度）
  win.setProgressBar(progress)
  
  if (progress < 2) {
    progress += INCREMENT
  } else {
    progress = -INCREMENT * 5  // 重置
  }
}, 100)
```

**使用方法：**
1. 运行：`npm run start:1` 或修改 `package.json` 中的 `"main": "main1.js"`
2. 查看任务栏（Windows）或 Dock（macOS）
3. 可以看到进度条自动循环显示

**适用场景：**
- 演示进度条功能
- 测试进度条效果
- 自动更新的任务

---

### 案例 2：手动控制进度条（main2.js）

**文件：** `main2.js` + `preload2.js` + `index2.html`

**特点：**
- ✅ 可以手动设置进度值
- ✅ 支持滑块控制
- ✅ 可以设置不确定状态
- ✅ 可以清除进度条
- ✅ 通过 IPC 从渲染进程控制

**实现方式：**

**主进程（main2.js）：**
```javascript
ipcMain.on('set-progress', (event, progress) => {
  mainWindow.setProgressBar(progress)
})

ipcMain.on('clear-progress', () => {
  mainWindow.setProgressBar(-1)  // 清除进度条
})
```

**渲染进程（index2.html）：**
```javascript
// 设置进度
window.electronAPI.setProgress(0.5)  // 50%

// 清除进度条
window.electronAPI.clearProgress()
```

**使用方法：**
1. 运行：`npm run start:2` 或修改 `package.json` 中的 `"main": "main2.js"`
2. 点击按钮或拖动滑块设置进度
3. 查看任务栏（Windows）或 Dock（macOS）可以看到进度条变化

**适用场景：**
- 需要手动控制进度
- 根据实际任务进度更新
- 用户交互控制进度

---

## 🚀 快速开始

### 运行指定案例

1. **案例 1（自动进度条）**
   ```bash
   npm run start:1
   ```
   或修改 `package.json` 中的 `"main": "main1.js"`，然后运行 `npm start`

2. **案例 2（手动控制）**
   ```bash
   npm run start:2
   ```
   或修改 `package.json` 中的 `"main": "main2.js"`

### 文件结构

```
progressbar/
├── main.js              # 默认案例：自动进度条
├── main1.js             # 案例1：自动进度条
├── index1.html          # 案例1的界面
├── main2.js             # 案例2：手动控制
├── preload2.js          # 案例2的预加载脚本
├── index2.html          # 案例2的界面
├── package.json
└── readme.md
```

---

## 🔑 关键知识点

### 1. 设置进度条

```javascript
// 设置进度为 50%
win.setProgressBar(0.5)

// 设置进度为 100%
win.setProgressBar(1.0)
```

### 2. 进度值范围

- **0-1**：正常进度（0% 到 100%）
- **>1**：不确定状态（Windows）或固定在 100%（其他系统）
- **-1**：清除进度条

### 3. 不确定状态

```javascript
// Windows：显示不确定的进度条（不显示百分比）
// 其他系统：固定在 100%
win.setProgressBar(2)
```

### 4. 清除进度条

```javascript
// 清除进度条
win.setProgressBar(-1)
```

### 5. 平台差异

**Windows：**
- 每个窗口都可以有自己的进度条
- >1 显示不确定的进度条

**macOS：**
- 同一个应用只能有一个进度条
- >1 固定在 100%
- 使用 Mission Control 时也会显示

**Linux（Unity）：**
- 同一个应用只能有一个进度条
- >1 固定在 100%

---

## ⚙️ 工作原理

### 完整流程

```
应用执行任务
    ↓
计算任务进度（0-1）
    ↓
调用 setProgressBar(progress)
    ↓
系统在任务栏/Dock 上显示进度条
    ↓
任务完成，清除进度条（-1）
```

### 关键步骤

1. **计算进度** - 根据任务进度计算 0-1 之间的值
2. **设置进度** - 调用 `setProgressBar()` 方法
3. **系统显示** - 系统在任务栏/Dock 上显示进度条
4. **清除进度** - 任务完成后设置为 -1 清除

---

## 💡 使用建议

### 何时使用进度条

✅ **适合使用进度条：**
- 文件下载/上传
- 数据处理任务
- 安装/更新操作
- 批量操作
- 长时间运行的任务

### 最佳实践

1. **及时更新** - 定期更新进度，让用户知道任务在进行
2. **准确计算** - 尽量准确计算进度值
3. **完成任务后清除** - 任务完成后清除进度条
4. **处理错误** - 任务失败时也要清除进度条

---

## ⚠️ 注意事项

1. **平台差异**
   - Windows：每个窗口可以有独立的进度条
   - macOS/Linux：同一个应用只能有一个进度条

2. **进度值**
   - 0-1：正常进度
   - >1：不确定状态（Windows）或 100%（其他系统）
   - -1：清除进度条

3. **性能**
   - 不要过于频繁地更新进度条
   - 建议更新间隔至少 100 毫秒

4. **用户体验**
   - 任务完成后记得清除进度条
   - 任务失败时也要清除进度条

---

## 📊 进度值说明

| 值 | Windows | macOS/Linux | 说明 |
|---|---------|------------|------|
| 0 | 0% | 0% | 开始 |
| 0.5 | 50% | 50% | 一半 |
| 1.0 | 100% | 100% | 完成 |
| >1 | 不确定 | 100% | 不确定状态 |
| -1 | 清除 | 清除 | 移除进度条 |

---

## 📝 总结

进度条功能让你可以：

1. ✅ **显示任务进度** - 在任务栏/Dock 上显示进度
2. ✅ **提升用户体验** - 让用户知道任务在进行
3. ✅ **跨平台支持** - 在所有平台上都能工作
4. ✅ **灵活控制** - 可以设置、清除进度条

**简单记忆：**
- 进度条 = 任务栏/Dock 上的进度显示
- 使用 `setProgressBar()` 设置进度（0-1）
- >1 显示不确定状态，-1 清除进度条
- Windows 每个窗口独立，macOS/Linux 应用级别

这是一个非常实用的功能，特别适合需要显示任务进度的应用！

---

## 🔗 相关资源

- [Electron 官方文档 - 进度条](https://www.electronjs.org/zh/docs/latest/tutorial/progress-bar)
- [Electron API - BrowserWindow.setProgressBar](https://www.electronjs.org/zh/docs/latest/api/browser-window#winsetprogressbarprogress)

