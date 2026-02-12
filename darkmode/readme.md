# Electron 主题切换（Dark Mode）示例

## 📖 介绍

这是一个演示 Electron 中实现暗色模式（Dark Mode）主题切换的案例。展示了如何通过 Electron 的 `nativeTheme` API 和 CSS 媒体查询实现自动主题切换。

## 📚 来源

本示例基于 Electron 官方文档：
- [Dark Mode 教程](https://www.electronjs.org/zh/docs/latest/tutorial/dark-mode)

---

# Electron 主题切换实现原理说明

## 整体流程（像接力赛一样）

### 1. 用户点击按钮（renderer.js）

当用户点击"切换暗色模式"按钮时：
- 触发点击事件监听器
- 调用 `window.darkMode.toggle()` 方法
- 根据返回的结果更新页面上的文字显示（显示当前是 Dark 还是 Light）

**代码位置：** `renderer.js`

```javascript
document
  .getElementById("toggle-dark-mode")
  .addEventListener("click", async () => {
    const isDarkMode = await window.darkMode.toggle();
    document.getElementById("theme-source").innerHTML = isDarkMode
      ? "Dark"
      : "Light";
  });
```

### 2. 中间桥梁（preload.js）

这是 Electron 的安全机制：
- 渲染进程（页面）不能直接访问主进程的功能
- 需要通过 `contextBridge` 安全地暴露 API
- 把主进程的功能"翻译"成页面可以调用的方法

**代码位置：** `preload.js`

```javascript
contextBridge.exposeInMainWorld('darkMode', {
  toggle: () => ipcRenderer.invoke('dark-mode:toggle'),
  system: () => ipcRenderer.invoke('dark-mode:system')
})
```

### 3. 真正干活的地方（main.js）

主进程接收到切换请求后：
- 检查当前系统是否使用暗色模式（`nativeTheme.shouldUseDarkColors`）
- 如果是暗色，就切换到亮色；如果是亮色，就切换到暗色
- 返回当前的主题状态

**代码位置：** `main.js`

```javascript
ipcMain.handle('dark-mode:toggle', () => {
  if (nativeTheme.shouldUseDarkColors) {
    nativeTheme.themeSource = 'light'
  } else {
    nativeTheme.themeSource = 'dark'
  }
  return nativeTheme.shouldUseDarkColors
})
```

## CSS 的实现（自动适配）

### 1. 告诉浏览器支持两种模式

```css
:root {
    color-scheme: light dark;
}
```

**作用：**
- `color-scheme: light dark` 告诉浏览器这个页面同时支持亮色和暗色模式
- 浏览器会根据系统主题自动调整滚动条、表单控件等系统级 UI 元素的颜色

### 2. 媒体查询自动切换样式

```css
@media (prefers-color-scheme: dark) {
    body { background: #333; color: white; }
}

@media (prefers-color-scheme: light) {
    body { background: #ddd; color: black; }
}
```

**工作原理：**
- `@media (prefers-color-scheme: dark)`：当系统是暗色模式时，应用深色背景和白色文字
- `@media (prefers-color-scheme: light)`：当系统是亮色模式时，应用浅色背景和黑色文字
- 当主进程通过 `nativeTheme.themeSource` 改变主题时，浏览器会检测到系统偏好变化，CSS 媒体查询会自动生效，样式就会自动切换

### 3. CSS 如何感知主题变化（核心机制）

这是最关键的部分：**CSS 是如何知道主题已经改变了？**

#### 关键连接点：Electron 的 `nativeTheme` 和浏览器的媒体查询

当你执行这段代码时：

```javascript
nativeTheme.themeSource = 'dark'  // 或 'light'
```

**发生了什么：**

1. **Electron 内部机制**
   - 设置 `nativeTheme.themeSource = 'dark'` 或 `'light'` 时，Electron 会直接修改 Chromium 引擎内部的系统偏好值
   - 这个值会直接影响浏览器窗口的 `prefers-color-scheme` 媒体查询

2. **浏览器实时监听**
   - 浏览器（Chromium）会持续监听 `prefers-color-scheme` 的变化
   - 当 Electron 改变这个值时，浏览器会立即检测到变化

3. **CSS 自动响应**
   - CSS 中的 `@media (prefers-color-scheme: dark)` 和 `@media (prefers-color-scheme: light)` 会实时评估
   - 当 `prefers-color-scheme` 从 `light` 变成 `dark`（或相反）时，对应的 CSS 规则会立即生效
   - **不需要手动刷新或重新加载 CSS**，浏览器会自动重新计算和应用样式

#### 类比理解

想象一下：
- **Electron 的 `nativeTheme`** = 电灯开关
- **浏览器的媒体查询监听** = 电路系统
- **CSS 的 `@media` 规则** = 灯泡

当你按下开关（设置 `nativeTheme.themeSource`），电路系统（浏览器）立即检测到变化，灯泡（CSS 样式）就会立即响应，不需要任何中间步骤。

#### 验证方法

你可以在浏览器控制台运行以下代码来验证：

```javascript
// 检查当前是否是暗色模式
window.matchMedia('(prefers-color-scheme: dark)').matches

// 监听主题变化
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  console.log('主题已改变:', e.matches ? '暗色' : '亮色');
});
```

点击切换按钮前后，这个值会变化，说明浏览器确实感知到了变化。

#### 总结

CSS 能感知到主题变化，是因为：
1. **Electron 的 `nativeTheme.themeSource`** 直接修改了 Chromium 的 `prefers-color-scheme` 值
2. **浏览器会实时监听**这个媒体查询的变化
3. **CSS 的 `@media (prefers-color-scheme)`** 会自动响应，无需 JavaScript 干预

这就是为什么你只需要设置 `nativeTheme.themeSource`，CSS 就会自动切换的原因——整个过程是**自动的、实时的、无需手动干预**的。

## 完整流程图

```
用户点击按钮
    ↓
renderer.js 监听点击事件
    ↓
调用 window.darkMode.toggle()
    ↓
preload.js 通过 IPC 发送消息到主进程
    ↓
main.js 接收消息，使用 nativeTheme 切换主题
    ↓
返回当前主题状态
    ↓
浏览器检测到系统主题变化
    ↓
CSS 媒体查询自动应用对应样式
    ↓
页面显示更新（背景色、文字颜色等）
```

## 如果渲染进程中不用 CSS 会怎样？

即使**不**在页面里写任何与主题相关的 CSS（不写 `color-scheme`、也不写 `@media (prefers-color-scheme)`），主进程里执行 `nativeTheme.themeSource = 'dark'` / `'light'` **仍然会生效**，但影响范围有限：

### 会随主题变化的部分（仅“原生/系统级”UI）

- **窗口标题栏**：深色/浅色外观
- **菜单栏、工具栏**：系统绘制的菜单、工具栏会跟随主题
- **滚动条**：系统风格的滚动条颜色会变
- **表单控件**：未用 CSS 重写的 `<input>`、`<select>`、`<button>` 等，会使用系统主题色
- **其他由 Chromium/系统绘制的 UI**：如某些原生控件、焦点框等

也就是说：**只有“窗口壳子”和系统级控件会变**，它们由 Electron/Chromium 根据 `nativeTheme` 来渲染。

### 不会自动变化的部分（页面内容）

- **你自己写的 HTML 内容**：`<body>`、`<div>`、文字、背景等
- **没有用媒体查询或 `color-scheme` 的样式**：这些元素仍保持默认或你写死的颜色（例如白底黑字），不会因为切换 `nativeTheme` 而自动变成深色背景、浅色字

### 小结

| 场景 | 效果 |
|------|------|
| 主进程设置 `nativeTheme.themeSource`，**且** 渲染进程用 CSS（`color-scheme` + `@media (prefers-color-scheme)`） | 标题栏/工具栏/滚动条等 **和** 页面内容都会随主题变化 |
| 主进程设置 `nativeTheme.themeSource`，**但** 渲染进程不用任何主题相关 CSS | 只有**工具栏、标题栏、滚动条、表单控件等系统 UI** 会变；**页面主体内容不会自动变** |

所以：若希望“整页”（包括背景、文字）都跟随暗色/亮色模式，必须在渲染进程里用 CSS（或等效方式）根据 `prefers-color-scheme` 来写样式；否则主题切换只影响“壳子”和系统控件。

## 关键点总结

1. **流程：** 点击按钮 → 渲染进程 → 预加载脚本 → 主进程切换主题 → 返回结果 → 更新显示
2. **CSS 特性：** 使用 `color-scheme` 声明支持，使用 `@media (prefers-color-scheme)` 根据系统偏好自动应用样式
3. **优势：** 既支持手动切换，也能跟随系统主题自动变化

## 相关文件说明

- `main.js` - Electron 主进程，负责窗口创建和主题切换逻辑
- `preload.js` - 预加载脚本，安全地暴露 API 给渲染进程
- `renderer.js` - 渲染进程脚本，处理用户交互
- `index.html` - 页面结构
- `styles.css` - 样式文件，包含主题切换的 CSS 实现
