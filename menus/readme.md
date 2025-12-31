# Electron 菜单示例

## 📖 介绍

本项目演示了 Electron 中三种类型的菜单实现方式：

1. **应用菜单**（Application Menu）- 窗口顶部的菜单栏
2. **上下文菜单**（Context Menu）- 右键点击时弹出的菜单
3. **托盘菜单**（Tray Menu）- 系统托盘区域的图标和菜单

## 📚 来源

本示例基于 Electron 官方文档：
- [应用菜单教程](https://www.electronjs.org/zh/docs/latest/tutorial/application-menu)
- [上下文菜单教程](https://www.electronjs.org/zh/docs/latest/tutorial/context-menu)
- [托盘菜单教程](https://www.electronjs.org/zh/docs/latest/tutorial/tray)

---

## 🎯 应用菜单案例说明

### 案例 1：自定义菜单（main1.js）

**文件：** `main1.js` + `index1.html`

**特点：**
- ✅ 完全自定义，可以控制每个菜单项
- ✅ 可以设置自定义快捷键
- ✅ 可以添加自定义功能
- ⚠️ 代码较多，需要手动定义每个菜单项

**实现方式：**
```javascript
const template = [
  // macOS 需要应用菜单
  ...(process.platform === 'darwin' ? [{ label: app.getName(), submenu: [...] }] : []),
  {
    label: '文件',
    submenu: [
      { label: '新建', accelerator: 'CommandOrControl+N', click: () => {...} },
      { label: '打开', accelerator: 'CommandOrControl+O', click: () => {...} },
      // ...
    ]
  },
  // ...
]
const menu = Menu.buildFromTemplate(template)
Menu.setApplicationMenu(menu)
```

**使用方法：**
1. 运行：`npm run start:1` 或修改 `package.json` 中的 `"main": "main1.js"`
2. 查看窗口顶部的菜单栏（macOS 在系统菜单栏，Windows/Linux 在窗口顶部）
3. 点击菜单项或使用快捷键

**适用场景：**
- 需要完全自定义菜单项
- 需要添加自定义功能
- 需要精确控制每个菜单项的行为

---

### 案例 2：使用标准角色（main2.js）

**文件：** `main2.js` + `index2.html`

**特点：**
- ✅ 代码简洁，使用标准角色
- ✅ 自动包含系统标准的菜单项和快捷键
- ✅ 符合操作系统规范
- ⚠️ 自定义能力有限

**实现方式：**
```javascript
const template = [
  ...(process.platform === 'darwin' ? [{ role: 'appMenu' }] : []),
  { role: 'fileMenu' },    // 文件菜单
  { role: 'editMenu' },   // 编辑菜单
  { role: 'viewMenu' },   // 查看菜单
  { role: 'windowMenu' }, // 窗口菜单
  { role: 'help', submenu: [...] }
]
const menu = Menu.buildFromTemplate(template)
Menu.setApplicationMenu(menu)
```

**使用方法：**
1. 运行：`npm run start:2` 或修改 `package.json` 中的 `"main": "main2.js"`
2. 查看菜单栏，会看到标准的菜单项

**适用场景：**
- 需要标准的应用菜单
- 快速开发，不需要太多自定义
- 符合系统规范的应用

---

### 案例 3：窗口特有菜单（main3.js）

**文件：** `main3.js` + `index3.html`

**特点：**
- ✅ 可以为不同窗口设置不同菜单
- ✅ 可以使用 `win.removeMenu()` 移除菜单
- ✅ 动态改变窗口菜单
- ⚠️ 只在 Windows/Linux 上有效（macOS 菜单在系统菜单栏）

**实现方式：**
```javascript
const windowMenu = Menu.buildFromTemplate([...])
// 为特定窗口设置菜单
win.setMenu(windowMenu)
```

**使用方法：**
1. 运行：`npm run start:3` 或修改 `package.json` 中的 `"main": "main3.js"`
2. 查看窗口顶部的自定义菜单

**适用场景：**
- 不同窗口需要不同的菜单
- 某些窗口不需要菜单
- 动态改变窗口菜单

---

## 🖱️ 上下文菜单案例说明

### 案例 1：主进程监听（context1.js）

**文件：** `context1.js` + `context1.html`

**特点：**
- ✅ 在主进程中监听，简单直接
- ✅ 使用 `win.webContents.on('context-menu')` 监听
- ✅ 适合简单场景
- ⚠️ 灵活性较低

**实现方式：**
```javascript
const contextMenu = Menu.buildFromTemplate([
  { role: 'copy', label: '复制' },
  { role: 'cut', label: '剪切' },
  { role: 'paste', label: '粘贴' },
  { type: 'separator' },
  { role: 'selectAll', label: '全选' }
])

win.webContents.on('context-menu', (_event, params) => {
  if (params.isEditable) {
    contextMenu.popup()
  }
})
```

**使用方法：**
1. 运行：`npm run context:1`
2. 在可编辑元素（输入框、文本域）上右键点击
3. 会显示上下文菜单

**适用场景：**
- 简单的上下文菜单需求
- 不需要在页面中控制菜单显示

---

### 案例 2：渲染进程监听（context2.js）

**文件：** `context2.js` + `context2.html` + `preload-context.js`

**特点：**
- ✅ 在渲染进程中监听，更灵活
- ✅ 可以在页面中控制菜单显示
- ✅ 通过 IPC 与主进程通信
- ⚠️ 需要 IPC 通信，代码稍复杂

**实现方式：**

**主进程：**
```javascript
ipcMain.on('show-context-menu', (event) => {
  contextMenu.popup({
    window: BrowserWindow.fromWebContents(event.sender)
  })
})
```

**渲染进程：**
```javascript
textarea.addEventListener('contextmenu', (event) => {
  event.preventDefault()
  window.electronAPI.showContextMenu()
})
```

**使用方法：**
1. 运行：`npm run context:2`
2. 在文本域中右键点击
3. 会显示上下文菜单

**适用场景：**
- 需要在页面中控制菜单显示
- 需要根据页面状态动态显示菜单
- 更复杂的交互逻辑

---

### 案例 3：智能菜单（context3.js）

**文件：** `context3.js` + `context3.html`

**特点：**
- ✅ 根据不同的元素类型显示不同的菜单
- ✅ 智能识别：文本、链接、图片等
- ✅ 提供更好的用户体验
- ⚠️ 需要判断不同的元素类型

**实现方式：**
```javascript
win.webContents.on('context-menu', (_event, params) => {
  if (params.isEditable) {
    // 可编辑元素：显示文本菜单
    textMenu.popup()
  } else if (params.linkURL) {
    // 链接：显示链接菜单
    linkMenu.popup()
  } else if (params.hasImageContents) {
    // 图片：显示图片菜单
    imageMenu.popup()
  } else {
    // 默认菜单
    defaultMenu.popup()
  }
})
```

**使用方法：**
1. 运行：`npm run context:3`
2. 在不同的元素上右键点击：
   - 文本域：显示文本菜单（复制、剪切、粘贴）
   - 链接：显示链接菜单（在新标签页打开、复制链接）
   - 图片：显示图片菜单（复制图片、保存图片）
   - 空白处：显示默认菜单

**适用场景：**
- 需要根据元素类型显示不同菜单
- 提供更好的用户体验
- 复杂的应用场景

---

## 📌 托盘菜单案例说明

### 案例 1：基础托盘（tray1.js）

**文件：** `tray1.js` + `tray1.html`

**特点：**
- ✅ 创建托盘图标
- ✅ 设置上下文菜单
- ✅ 点击托盘图标显示/隐藏窗口
- ✅ 右键点击显示菜单
- ✅ 简单易用

**实现方式：**
```javascript
const icon = nativeImage.createFromDataURL('data:image/png;base64,...')
const tray = new Tray(icon)
tray.setToolTip('这是一个托盘图标示例')

const contextMenu = Menu.buildFromTemplate([
  { label: '显示窗口', click: () => {...} },
  { label: '隐藏窗口', click: () => {...} },
  { type: 'separator' },
  { role: 'quit' }
])

tray.setContextMenu(contextMenu)

tray.on('click', () => {
  // 显示/隐藏窗口
})
```

**使用方法：**
1. 运行：`npm run tray:1`
2. 查看系统托盘区域，应该能看到托盘图标
3. 点击托盘图标可以显示/隐藏窗口
4. 右键点击托盘图标可以显示菜单

**适用场景：**
- 需要基础托盘功能
- 简单的显示/隐藏窗口需求
- 快速实现托盘菜单

---

### 案例 2：最小化到托盘（tray2.js）

**文件：** `tray2.js` + `tray2.html`

**特点：**
- ✅ 点击窗口关闭按钮时，窗口隐藏到托盘
- ✅ 应用不会退出，继续在后台运行
- ✅ 双击托盘图标可以重新打开窗口
- ✅ 通过托盘菜单可以退出应用
- ✅ 实现"最小化到托盘"功能

**实现方式：**
```javascript
mainWindow.on('close', (event) => {
  if (!app.isQuiting) {
    event.preventDefault()
    mainWindow.hide()
  }
})

app.on('window-all-closed', () => {
  // 不退出应用，保持托盘图标活跃
})
```

**使用方法：**
1. 运行：`npm run tray:2`
2. 点击窗口的关闭按钮（×）
3. 窗口会隐藏，但应用仍在运行
4. 查看托盘区域，图标仍然存在
5. 双击托盘图标可以重新打开窗口

**适用场景：**
- 需要实现"最小化到托盘"功能
- 后台运行的应用
- 需要保持应用活跃状态

---

### 案例 3：高级托盘菜单（tray3.js）

**文件：** `tray3.js` + `tray3.html`

**特点：**
- ✅ 动态更新菜单状态（根据窗口显示状态）
- ✅ 子菜单（设置选项）
- ✅ 复选框菜单项
- ✅ 双击托盘图标显示/隐藏窗口
- ✅ 右键点击显示菜单
- ✅ 更丰富的交互功能

**实现方式：**
```javascript
function updateMenu() {
  const contextMenu = Menu.buildFromTemplate([
    {
      label: '显示窗口',
      enabled: !mainWindow || !mainWindow.isVisible(),
      click: () => {...}
    },
    {
      label: '设置',
      submenu: [
        {
          label: '选项 1',
          type: 'checkbox',
          checked: true,
          click: (item) => {...}
        }
      ]
    }
  ])
  tray.setContextMenu(contextMenu)
}
```

**使用方法：**
1. 运行：`npm run tray:3`
2. 右键点击托盘图标，查看菜单
3. 菜单中的"显示窗口"和"隐藏窗口"会根据窗口状态自动启用/禁用
4. 尝试"设置"子菜单中的复选框选项
5. 查看控制台可以看到选项的点击日志

**适用场景：**
- 需要动态菜单状态
- 需要子菜单和复选框
- 复杂的托盘菜单需求

---

## 🚀 快速开始

### 运行指定案例

#### 应用菜单案例

1. **案例 1（自定义菜单）**
   ```bash
   npm run start:1
   ```
   或修改 `package.json` 中的 `"main": "main1.js"`，然后运行 `npm start`

2. **案例 2（标准角色）**
   ```bash
   npm run start:2
   ```
   或修改 `package.json` 中的 `"main": "main2.js"`

3. **案例 3（窗口特有菜单）**
   ```bash
   npm run start:3
   ```
   或修改 `package.json` 中的 `"main": "main3.js"`

#### 上下文菜单案例

1. **案例 1（主进程监听）**
   ```bash
   npm run context:1
   ```

2. **案例 2（渲染进程监听）**
   ```bash
   npm run context:2
   ```

3. **案例 3（智能菜单）**
   ```bash
   npm run context:3
   ```

#### 托盘菜单案例

1. **案例 1（基础托盘）**
   ```bash
   npm run tray:1
   ```

2. **案例 2（最小化到托盘）**
   ```bash
   npm run tray:2
   ```

3. **案例 3（高级托盘菜单）**
   ```bash
   npm run tray:3
   ```

### 文件结构

```
menus/
├── main1.js              # 应用菜单案例1：自定义菜单
├── index1.html           # 应用菜单案例1的界面
├── main2.js              # 应用菜单案例2：使用标准角色
├── index2.html           # 应用菜单案例2的界面
├── main3.js              # 应用菜单案例3：窗口特有菜单
├── index3.html           # 应用菜单案例3的界面
├── context1.js           # 上下文菜单案例1：主进程监听
├── context1.html         # 上下文菜单案例1的界面
├── context2.js           # 上下文菜单案例2：渲染进程监听
├── context2.html         # 上下文菜单案例2的界面
├── context3.js           # 上下文菜单案例3：智能菜单
├── context3.html         # 上下文菜单案例3的界面
├── preload-context.js    # 上下文菜单案例2的预加载脚本
├── tray1.js              # 托盘菜单案例1：基础托盘
├── tray1.html            # 托盘菜单案例1的界面
├── tray2.js              # 托盘菜单案例2：最小化到托盘
├── tray2.html            # 托盘菜单案例2的界面
├── tray3.js              # 托盘菜单案例3：高级托盘菜单
├── tray3.html            # 托盘菜单案例3的界面
├── package.json
└── readme.md
```

---

## 📊 应用菜单对比

| 特性 | 自定义菜单 | 标准角色 | 窗口特有菜单 |
|------|----------|---------|------------|
| **代码复杂度** | ⚠️ 较高 | ✅ 简单 | ⚠️ 中等 |
| **自定义能力** | ✅ 完全自定义 | ⚠️ 有限 | ✅ 完全自定义 |
| **系统规范** | ⚠️ 需要手动实现 | ✅ 自动符合 | ⚠️ 需要手动实现 |
| **快捷键** | ✅ 可自定义 | ✅ 自动包含 | ✅ 可自定义 |
| **适用场景** | 完全自定义需求 | 标准应用 | 多窗口应用 |
| **平台支持** | 全平台 | 全平台 | Windows/Linux |

---

## 📊 上下文菜单对比

| 特性 | 主进程监听 | 渲染进程监听 | 智能菜单 |
|------|----------|------------|---------|
| **实现位置** | 主进程 | 渲染进程 + IPC | 主进程 |
| **代码复杂度** | ✅ 简单 | ⚠️ 中等 | ⚠️ 较高 |
| **灵活性** | ⚠️ 较低 | ✅ 高 | ✅ 高 |
| **性能** | ✅ 好 | ⚠️ 需要 IPC | ✅ 好 |
| **适用场景** | 简单需求 | 需要页面控制 | 复杂交互 |
| **元素识别** | ⚠️ 基础 | ⚠️ 基础 | ✅ 智能识别 |

---

## 📊 托盘菜单对比

| 特性 | 基础托盘 | 最小化到托盘 | 高级托盘菜单 |
|------|---------|------------|------------|
| **代码复杂度** | ✅ 简单 | ⚠️ 中等 | ⚠️ 较高 |
| **功能丰富度** | ⚠️ 基础 | ⚠️ 中等 | ✅ 丰富 |
| **菜单状态** | ⚠️ 静态 | ⚠️ 静态 | ✅ 动态更新 |
| **子菜单** | ❌ 不支持 | ❌ 不支持 | ✅ 支持 |
| **复选框** | ❌ 不支持 | ❌ 不支持 | ✅ 支持 |
| **适用场景** | 简单需求 | 后台运行 | 复杂交互 |
| **最小化到托盘** | ❌ 不支持 | ✅ 支持 | ✅ 支持 |

---

## 💡 选择建议

### 应用菜单

#### 使用自定义菜单（案例1）当：
- ✅ 需要完全自定义菜单项
- ✅ 需要添加自定义功能
- ✅ 需要精确控制每个菜单项的行为
- ✅ 需要自定义快捷键

#### 使用标准角色（案例2）当：
- ✅ 需要标准的应用菜单
- ✅ 快速开发，不需要太多自定义
- ✅ 符合系统规范的应用
- ✅ 代码简洁优先

#### 使用窗口特有菜单（案例3）当：
- ✅ 不同窗口需要不同的菜单
- ✅ 某些窗口不需要菜单
- ✅ 动态改变窗口菜单
- ✅ Windows/Linux 平台

### 上下文菜单

#### 使用主进程监听（案例1）当：
- ✅ 简单的上下文菜单需求
- ✅ 不需要在页面中控制菜单显示
- ✅ 代码简洁优先

#### 使用渲染进程监听（案例2）当：
- ✅ 需要在页面中控制菜单显示
- ✅ 需要根据页面状态动态显示菜单
- ✅ 更复杂的交互逻辑

#### 使用智能菜单（案例3）当：
- ✅ 需要根据元素类型显示不同菜单
- ✅ 提供更好的用户体验
- ✅ 复杂的应用场景

### 托盘菜单

#### 使用基础托盘（案例1）当：
- ✅ 需要基础托盘功能
- ✅ 简单的显示/隐藏窗口需求
- ✅ 快速实现托盘菜单

#### 使用最小化到托盘（案例2）当：
- ✅ 需要实现"最小化到托盘"功能
- ✅ 后台运行的应用
- ✅ 需要保持应用活跃状态

#### 使用高级托盘菜单（案例3）当：
- ✅ 需要动态菜单状态
- ✅ 需要子菜单和复选框
- ✅ 复杂的托盘菜单需求

---

## 🔑 关键知识点

### 应用菜单

1. **菜单位置**
   - macOS：系统菜单栏（屏幕顶部）
   - Windows/Linux：窗口顶部

2. **标准角色**
   - `appMenu` - 应用菜单（macOS）
   - `fileMenu` - 文件菜单
   - `editMenu` - 编辑菜单
   - `viewMenu` - 查看菜单
   - `windowMenu` - 窗口菜单
   - `help` - 帮助菜单

3. **菜单项属性**
   - `label` - 菜单项标签
   - `role` - 标准角色
   - `accelerator` - 快捷键
   - `click` - 点击事件
   - `type: 'separator'` - 分隔线

### 上下文菜单

1. **监听方式**
   - 主进程：`win.webContents.on('context-menu')`
   - 渲染进程：`element.addEventListener('contextmenu')`

2. **参数判断**
   - `params.isEditable` - 是否可编辑元素
   - `params.linkURL` - 链接地址
   - `params.hasImageContents` - 是否有图片内容
   - `params.frame` - 框架信息（macOS）

3. **显示菜单**
   - `menu.popup()` - 显示菜单
   - `menu.popup({ window })` - 在指定窗口显示
   - `menu.popup({ frame })` - 在指定框架显示（macOS）

### 托盘菜单

1. **托盘图标位置**
   - macOS：屏幕右上角的菜单栏额外区域
   - Windows：任务栏末尾的通知区域
   - Linux：位置因桌面环境而异

2. **创建托盘图标**
   - `new Tray(icon)` - 创建托盘对象
   - `tray.setToolTip(text)` - 设置提示文本
   - `tray.setContextMenu(menu)` - 设置上下文菜单

3. **托盘事件**
   - `tray.on('click')` - 点击托盘图标
   - `tray.on('double-click')` - 双击托盘图标
   - `tray.on('right-click')` - 右键点击托盘图标

4. **最小化到托盘**
   - 监听 `mainWindow.on('close')` 事件
   - 使用 `event.preventDefault()` 阻止关闭
   - 使用 `mainWindow.hide()` 隐藏窗口
   - 在 `app.on('window-all-closed')` 中不退出应用

---

## ⚠️ 注意事项

1. **应用菜单**
   - macOS 上，应用菜单的第一个子菜单总是以应用名称作为标签
   - Windows/Linux 上，每个窗口都可以有自己的菜单
   - 使用标准角色可以自动符合系统规范

2. **上下文菜单**
   - 默认情况下，Electron 不显示任何上下文菜单
   - 需要手动监听事件并显示菜单
   - macOS 上，写作工具等功能需要传递 `frame` 参数

3. **托盘菜单**
   - 托盘图标位置因平台而异
   - 需要保存托盘对象的全局引用，避免被垃圾回收
   - 最小化到托盘时，需要阻止窗口关闭事件
   - 在 `window-all-closed` 事件中不退出应用，保持托盘图标活跃

4. **跨平台**
   - 注意不同平台的菜单显示位置
   - macOS 菜单在系统菜单栏，Windows/Linux 在窗口顶部
   - 窗口特有菜单只在 Windows/Linux 上有效
   - 托盘图标位置因平台而异

---

## 📝 总结

### 应用菜单
- **自定义菜单** = 完全控制，代码较多
- **标准角色** = 简单快速，符合规范
- **窗口特有菜单** = 多窗口应用，Windows/Linux

### 上下文菜单
- **主进程监听** = 简单直接，适合简单场景
- **渲染进程监听** = 灵活控制，适合复杂交互
- **智能菜单** = 根据元素类型显示，用户体验好

### 托盘菜单
- **基础托盘** = 简单易用，快速实现
- **最小化到托盘** = 后台运行，保持活跃
- **高级托盘菜单** = 动态菜单，功能丰富

根据你的需求选择合适的实现方式！

---

## 🔗 相关资源

- [Electron 官方文档 - 应用菜单](https://www.electronjs.org/zh/docs/latest/tutorial/application-menu)
- [Electron 官方文档 - 上下文菜单](https://www.electronjs.org/zh/docs/latest/tutorial/context-menu)
- [Electron 官方文档 - 托盘菜单](https://www.electronjs.org/zh/docs/latest/tutorial/tray)
- [Electron API - Menu](https://www.electronjs.org/zh/docs/latest/api/menu)
- [Electron API - MenuItem](https://www.electronjs.org/zh/docs/latest/api/menu-item)
- [Electron API - Tray](https://www.electronjs.org/zh/docs/latest/api/tray)

