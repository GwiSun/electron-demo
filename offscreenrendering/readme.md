# Electron 离屏渲染示例

## 📖 介绍

本项目演示了 Electron 中的离屏渲染（Offscreen Rendering）功能。离屏渲染允许你在不显示窗口的情况下渲染网页内容，并将结果保存为图片或纹理。

**简单说：** 就像"无头浏览器"一样，可以在后台渲染网页，然后把结果保存成图片，不需要显示窗口。

## 📚 来源

本示例基于 Electron 官方文档：
- [离屏渲染教程](https://www.electronjs.org/zh/docs/latest/tutorial/offscreen-rendering)

---

## 🎯 离屏渲染是什么？

### 大白话解释

想象一下：
- **普通渲染** = 打开浏览器窗口，看到网页内容
- **离屏渲染** = 在后台渲染网页，不显示窗口，但可以保存成图片

**就像：**
- 你在后台运行一个浏览器
- 它加载网页并渲染
- 然后把渲染结果保存成图片
- 你不需要看到窗口，但能得到截图

**在 Electron 中：**
- 可以创建一个不可见的窗口
- 加载网页并渲染
- 通过 `paint` 事件获取渲染结果
- 保存为图片或用于其他用途

### 实际应用场景

1. **网页截图** - 自动截图工具
2. **PDF 生成** - 将网页转换为 PDF
3. **3D 场景纹理** - 将网页渲染为 3D 场景中的纹理
4. **批量处理** - 批量渲染多个网页
5. **测试自动化** - 自动化测试中的截图

---

## 🎯 案例说明

### 案例 1：基础离屏渲染（main1.js）

**文件：** `main1.js`

**特点：**
- ✅ 使用软件输出设备模式（禁用硬件加速）
- ✅ 加载网页并保存为截图
- ✅ 简单直接，性能好

**实现方式：**
```javascript
// 禁用硬件加速（使用软件输出设备模式）
app.disableHardwareAcceleration()

const win = new BrowserWindow({
  webPreferences: {
    offscreen: true  // 启用离屏渲染
  }
})

win.loadURL('https://www.electronjs.org')

// 监听 paint 事件
win.webContents.on('paint', (event, dirty, image) => {
  fs.writeFileSync('screenshot.png', image.toPNG())
})
```

**使用方法：**
1. 运行：`npm run start:1`
2. 等待页面加载完成
3. 查看生成的 `screenshot.png` 文件

**适用场景：**
- 简单的网页截图
- 需要快速渲染的场景

---

### 案例 2：多帧截图（main2.js）

**文件：** `main2.js` + `test.html`

**特点：**
- ✅ 保存多个截图
- ✅ 可以捕获动画效果
- ✅ 使用本地 HTML 文件

**实现方式：**
```javascript
let screenshotCount = 0

win.webContents.on('paint', (event, dirty, image) => {
  screenshotCount++
  fs.writeFileSync(`screenshot-${screenshotCount}.png`, image.toPNG())
  
  if (screenshotCount >= maxScreenshots) {
    app.quit()
  }
})
```

**使用方法：**
1. 运行：`npm run start:2`
2. 会生成多个截图文件（screenshot-1.png, screenshot-2.png 等）
3. 可以捕获动画效果

**适用场景：**
- 捕获动画效果
- 需要多个时间点的截图
- 测试动态内容渲染

---

### 案例 3：GPU 加速模式（main3.js）

**文件：** `main3.js`

**特点：**
- ✅ 使用 GPU 加速渲染
- ✅ 支持 WebGL 和 3D CSS 动画
- ✅ 性能更好（但需要更多资源）

**实现方式：**
```javascript
// 不调用 app.disableHardwareAcceleration()
// 使用默认的 GPU 加速模式

const win = new BrowserWindow({
  webPreferences: {
    offscreen: true,
    // useSharedTexture: false  // CPU 共享内存位图（默认）
    // useSharedTexture: true   // GPU 共享纹理（需要原生模块）
  }
})
```

**使用方法：**
1. 运行：`npm run start:3`
2. 使用 GPU 加速渲染
3. 查看生成的截图

**适用场景：**
- 需要 WebGL 支持
- 需要 3D CSS 动画
- 需要更好的性能

---

## 🚀 快速开始

### 运行指定案例

1. **案例 1（基础离屏渲染）**
   ```bash
   npm run start:1
   ```
   或修改 `package.json` 中的 `"main": "main1.js"`，然后运行 `npm start`

2. **案例 2（多帧截图）**
   ```bash
   npm run start:2
   ```

3. **案例 3（GPU 加速模式）**
   ```bash
   npm run start:3
   ```

### 文件结构

```
offscreenrendering/
├── main.js              # 默认案例：基础离屏渲染
├── main1.js             # 案例1：基础离屏渲染
├── main2.js             # 案例2：多帧截图
├── main3.js             # 案例3：GPU 加速模式
├── test.html            # 测试用的 HTML 文件
├── package.json
└── readme.md
```

---

## 🔑 关键知识点

### 1. 启用离屏渲染

```javascript
const win = new BrowserWindow({
  webPreferences: {
    offscreen: true  // 启用离屏渲染
  }
})
```

### 2. 监听 paint 事件

```javascript
win.webContents.on('paint', (event, dirty, image) => {
  // dirty: 需要更新的区域
  // image: NativeImage 对象，包含渲染结果
  const pngBuffer = image.toPNG()
  fs.writeFileSync('screenshot.png', pngBuffer)
})
```

### 3. 设置帧率

```javascript
win.webContents.setFrameRate(60)  // 设置帧率为 60 FPS
```

### 4. 渲染模式

#### 软件输出设备模式（推荐）
```javascript
app.disableHardwareAcceleration()  // 禁用硬件加速
// 性能好，适合大多数场景
```

#### GPU 加速模式
```javascript
// 不调用 app.disableHardwareAcceleration()
// 支持 WebGL 和 3D CSS 动画
// 但需要更多系统资源
```

### 5. 控制渲染

```javascript
// 停止渲染
win.webContents.stopPainting()

// 继续渲染
win.webContents.startPainting()
```

---

## ⚙️ 工作原理

### 完整流程

```
创建离屏窗口（offscreen: true）
    ↓
加载网页内容
    ↓
网页开始渲染
    ↓
触发 paint 事件
    ↓
获取渲染结果（NativeImage）
    ↓
保存为图片或用于其他用途
```

### 关键步骤

1. **创建离屏窗口** - 设置 `offscreen: true`
2. **加载内容** - 使用 `loadURL()` 或 `loadFile()`
3. **监听事件** - 监听 `paint` 事件获取渲染结果
4. **处理结果** - 将 `NativeImage` 保存为图片

---

## 💡 使用建议

### 何时使用离屏渲染

✅ **适合使用离屏渲染：**
- 需要网页截图
- 批量处理网页
- 生成 PDF 文档
- 3D 场景纹理
- 自动化测试

### 最佳实践

1. **选择渲染模式**
   - 简单场景：使用软件输出设备模式
   - 需要 WebGL：使用 GPU 加速模式

2. **设置合适的帧率**
   - 截图：30-60 FPS 足够
   - 动画：60 FPS
   - 最大：240 FPS（GPU 模式）

3. **优化性能**
   - 只处理需要更新的区域（dirty）
   - 不需要时停止渲染
   - 合理设置窗口大小

---

## ⚠️ 注意事项

1. **窗口不可见**
   - 离屏窗口不会显示
   - 总是无边框窗口

2. **帧率限制**
   - GPU 模式最大 240 FPS
   - 超过没有性能提升

3. **无变化时不生成帧**
   - 网页没有变化时不会触发 paint 事件
   - 需要动态内容才会持续生成帧

4. **性能考虑**
   - 软件模式：性能好，适合大多数场景
   - GPU 模式：支持更多功能，但需要更多资源

5. **GPU 共享纹理**
   - `useSharedTexture: true` 需要原生模块
   - 适合高级场景（3D 渲染等）

---

## 📊 渲染模式对比

| 特性 | 软件输出设备 | GPU 加速（CPU 位图） | GPU 加速（共享纹理） |
|------|------------|-------------------|-------------------|
| **性能** | ✅ 最好 | ⚠️ 中等 | ✅ 最好 |
| **WebGL** | ❌ 不支持 | ✅ 支持 | ✅ 支持 |
| **3D CSS** | ❌ 不支持 | ✅ 支持 | ✅ 支持 |
| **实现难度** | ✅ 简单 | ✅ 简单 | ⚠️ 需要原生模块 |
| **适用场景** | 截图、PDF | 需要 GPU 功能 | 3D 场景纹理 |

---

## 📝 总结

离屏渲染功能让你可以：

1. ✅ **后台渲染** - 不显示窗口也能渲染网页
2. ✅ **保存截图** - 将渲染结果保存为图片
3. ✅ **批量处理** - 可以批量渲染多个网页
4. ✅ **灵活应用** - 可以用于截图、PDF、3D 纹理等

**简单记忆：**
- 离屏渲染 = 后台浏览器，不显示窗口
- 通过 paint 事件获取渲染结果
- 可以保存为图片或用于其他用途
- 有两种模式：软件模式和 GPU 模式

这是一个非常实用的功能，特别适合需要自动化处理网页的场景！

---

## 🔗 相关资源

- [Electron 官方文档 - 离屏渲染](https://www.electronjs.org/zh/docs/latest/tutorial/offscreen-rendering)
- [Electron API - BrowserWindow](https://www.electronjs.org/zh/docs/latest/api/browser-window)
- [Electron API - webContents](https://www.electronjs.org/zh/docs/latest/api/web-contents)

