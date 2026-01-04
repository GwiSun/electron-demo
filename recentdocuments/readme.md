# Electron 最近文件示例

## 📖 介绍

本项目演示了 Electron 中的最近文件（Recent Documents）功能。最近文件允许应用在系统跳转列表（Windows）或 Dock 菜单（macOS）中显示最近打开的文档。

**简单说：** 就像 Word 或记事本一样，右键点击应用图标可以看到最近打开的文件列表，方便快速访问。

## 📚 来源

本示例基于 Electron 官方文档：
- [最近的文件教程](https://www.electronjs.org/zh/docs/latest/tutorial/recent-documents)

---

## 🎯 最近文件是什么？

### 大白话解释

想象一下：
- **Word 最近文档** = 打开 Word，可以看到最近打开的文件
- **Electron 最近文件** = 应用可以在系统菜单中显示最近打开的文件

**就像：**
- 你打开 Word，可以看到最近打开的文件列表
- 右键点击应用图标，可以看到最近文件
- 点击文件可以快速打开

**在 Electron 中：**
- 可以添加文件到最近文档列表
- Windows 上显示在任务栏跳转列表
- macOS 上显示在 Dock 菜单和应用菜单
- 可以获取、清除最近文档列表

### 实际应用场景

1. **文档编辑器** - 显示最近打开的文档
2. **图片查看器** - 显示最近查看的图片
3. **代码编辑器** - 显示最近打开的项目
4. **文件管理器** - 显示最近访问的文件夹

---

## 🎯 案例说明

### 案例 1：基础功能（main1.js）

**文件：** `main1.js` + `index1.html`

**特点：**
- ✅ 自动创建测试文件
- ✅ 添加到最近文档列表
- ✅ 窗口关闭时清除列表
- ✅ 简单直接

**实现方式：**
```javascript
// 创建文件
fs.writeFile(filePath, content, () => {
  // 添加到最近文档
  app.addRecentDocument(filePath)
})

// 清除最近文档
app.clearRecentDocuments()
```

**使用方法：**
1. 运行：`npm run start:1` 或修改 `package.json` 中的 `"main": "main1.js"`
2. 应用启动时会自动创建测试文件并添加到最近文档
3. 右键点击任务栏图标（Windows）或 Dock 图标（macOS）查看最近文件
4. 关闭所有窗口时会自动清除最近文档列表

**适用场景：**
- 简单的最近文件功能
- 自动管理最近文档
- 演示基本用法

---

### 案例 2：完整功能（main2.js）

**文件：** `main2.js` + `preload2.js` + `index2.html`

**特点：**
- ✅ 获取最近文档列表
- ✅ 手动添加文件到最近文档
- ✅ 清除最近文档列表
- ✅ macOS 上显示在应用菜单中
- ✅ 监听文件打开事件

**实现方式：**

**获取最近文档：**
```javascript
const documents = app.getRecentDocuments()
```

**添加最近文档：**
```javascript
app.addRecentDocument(filePath)
```

**清除最近文档：**
```javascript
app.clearRecentDocuments()
```

**macOS 菜单：**
```javascript
{
  label: '打开最近',
  role: 'recentdocuments',
  submenu: [
    {
      label: '清除最近文档',
      role: 'clearrecentdocuments'
    }
  ]
}
```

**监听文件打开：**
```javascript
app.on('open-file', (event, filePath) => {
  event.preventDefault()
  console.log('打开文件:', filePath)
})
```

**使用方法：**
1. 运行：`npm run start:2` 或修改 `package.json` 中的 `"main": "main2.js"`
2. 点击"刷新最近文档列表"查看当前列表
3. 点击"添加测试文档"添加文件到列表
4. 点击"清除最近文档列表"清除列表
5. 在 macOS 上，应用菜单中也有"打开最近"选项

**适用场景：**
- 需要完整管理最近文档
- 需要获取最近文档列表
- 需要用户交互控制

---

## 🚀 快速开始

### 运行指定案例

1. **案例 1（基础功能）**
   ```bash
   npm run start:1
   ```
   或修改 `package.json` 中的 `"main": "main1.js"`，然后运行 `npm start`

2. **案例 2（完整功能）**
   ```bash
   npm run start:2
   ```
   或修改 `package.json` 中的 `"main": "main2.js"`

### 打包应用

首先安装打包依赖：
```bash
npm install
```

然后使用以下命令打包：

1. **打包当前平台**
   ```bash
   npm run build
   ```

2. **打包 Windows 版本**
   ```bash
   npm run build:win
   ```

3. **打包 macOS 版本**
   ```bash
   npm run build:mac
   ```

4. **打包 Linux 版本**
   ```bash
   npm run build:linux
   ```

5. **打包所有平台**
   ```bash
   npm run build:all
   ```

打包后的文件会在 `dist` 目录中。

**⚠️ 网络问题解决：**

如果遇到网络连接问题（无法从 GitHub 下载 Electron），可以使用以下方法：

### 方法 1：使用打包脚本（最简单）

**Windows CMD:**
```cmd
build-win.bat
```

**Windows PowerShell:**
```powershell
.\build-win.ps1
```

### 方法 2：使用 npm 脚本（已配置镜像）

首先安装依赖（包括 cross-env）：
```bash
npm install
```

然后直接运行：
```bash
npm run build:win
```

脚本已自动配置使用国内镜像源。

### 方法 3：手动设置环境变量

**Windows PowerShell:**
```powershell
$env:ELECTRON_MIRROR="https://npmmirror.com/mirrors/electron/"
npm run build:win
```

**Windows CMD:**
```cmd
set ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/
npm run build:win
```

### 方法 4：使用本地 Electron

如果已经安装了 Electron，electron-builder 会优先使用本地的：
```bash
npm install  # 确保 Electron 已安装
npm run build:win
```

**注意：** `.npmrc` 文件已配置镜像源，但 electron-builder 可能不会读取它，建议使用方法 1 或方法 2。

### 文件结构

```
recentdocuments/
├── main1.js              # 案例1：基础功能
├── index1.html           # 案例1的界面
├── main2.js              # 案例2：完整功能
├── preload2.js           # 案例2的预加载脚本
├── index2.html           # 案例2的界面
├── recently-used-*.md    # 测试文件（自动创建）
├── document-*.md        # 测试文件（自动创建）
├── package.json
└── readme.md
```

---

## 🔑 关键知识点

### 1. 添加最近文档

```javascript
app.addRecentDocument(filePath)
```

- `filePath` 必须是文件的绝对路径
- 文件必须存在

### 2. 获取最近文档列表

```javascript
const documents = app.getRecentDocuments()
// 返回文件路径数组
```

### 3. 清除最近文档列表

```javascript
app.clearRecentDocuments()
```

### 4. macOS 菜单集成

```javascript
{
  label: '打开最近',
  role: 'recentdocuments',
  submenu: [
    {
      label: '清除最近文档',
      role: 'clearrecentdocuments'
    }
  ]
}
```

**注意：** 菜单必须在 `app.whenReady()` 之后设置。

### 5. 监听文件打开事件（macOS）

```javascript
app.on('open-file', (event, filePath) => {
  event.preventDefault()
  // 处理文件打开
})
```

---

## ⚠️ 注意事项

### Windows

1. **文件处理程序注册（重要！）**
   - ⚠️ **应用必须注册为文件类型的处理程序，否则文件不会在跳转列表中显示**
   - 这是 Windows 上的主要限制
   - 在开发环境中，可能看不到最近文件，因为应用没有注册为文件类型处理程序
   - 在生产环境中，需要在应用注册中配置文件关联

2. **开发环境解决方案**
   - 可以尝试等待几秒钟，让系统更新跳转列表
   - 查看控制台输出，确认文件已添加
   - 使用 `app.getRecentDocuments()` 验证文件是否已添加
   - 完全退出应用后重新启动，有时可以刷新跳转列表

3. **文件打开**
   - 用户点击跳转列表中的文件时
   - 系统会启动新的应用实例
   - 文件路径作为命令行参数传入

4. **AppUserModelID**
   - 建议设置 `app.setAppUserModelId()` 以确保正确显示

### macOS

1. **菜单设置时机**
   - 菜单必须在 `app.whenReady()` 之后设置
   - 否则菜单项会被禁用

2. **文件打开事件**
   - 从"最近文档"菜单选择文件时
   - 会触发 `app` 模块的 `open-file` 事件
   - 需要监听并处理该事件

3. **应用菜单**
   - 可以添加"打开最近"菜单项
   - 使用 `role: 'recentdocuments'`
   - 可以添加"清除最近文档"子菜单项

### 通用注意事项

1. **文件路径**
   - 必须使用绝对路径
   - 文件必须存在

2. **平台差异**
   - Windows：显示在任务栏跳转列表
   - macOS：显示在 Dock 菜单和应用菜单
   - Linux：部分桌面环境支持

---

## 💡 使用建议

### 何时使用最近文件

✅ **适合使用最近文件：**
- 文档编辑器
- 图片查看器
- 代码编辑器
- 文件管理器
- 需要快速访问最近文件的场景

### 最佳实践

1. **及时更新** - 打开文件时及时添加到最近文档
2. **限制数量** - 不要添加太多文件，保持列表简洁
3. **处理打开** - 监听 `open-file` 事件处理文件打开
4. **清理列表** - 适当时候清除列表（如退出时）

---

## 📊 平台差异

| 特性 | Windows | macOS | Linux |
|------|---------|-------|-------|
| **显示位置** | 任务栏跳转列表 | Dock 菜单 + 应用菜单 | 部分桌面环境 |
| **文件处理** | 需要注册文件类型 | 触发 open-file 事件 | 触发 open-file 事件 |
| **菜单集成** | 不支持 | 支持 | 不支持 |

---

## 📝 总结

最近文件功能让你可以：

1. ✅ **显示最近文档** - 在系统菜单中显示最近打开的文件
2. ✅ **快速访问** - 用户可以快速打开最近文件
3. ✅ **提升体验** - 提供类似系统应用的体验
4. ✅ **跨平台支持** - Windows 和 macOS 都支持

**简单记忆：**
- 最近文件 = 系统菜单中的最近打开文件列表
- 使用 `addRecentDocument()` 添加文件
- 使用 `getRecentDocuments()` 获取列表
- 使用 `clearRecentDocuments()` 清除列表
- macOS 上可以集成到应用菜单

这是一个非常实用的功能，特别适合文档类应用！

---

## 🔗 相关资源

- [Electron 官方文档 - 最近的文件](https://www.electronjs.org/zh/docs/latest/tutorial/recent-documents)
- [Electron API - app.addRecentDocument](https://www.electronjs.org/zh/docs/latest/api/app#appaddrecentdocumentpath)
- [Electron API - app.getRecentDocuments](https://www.electronjs.org/zh/docs/latest/api/app#appgetrecentdocuments)
- [Electron API - app.clearRecentDocuments](https://www.electronjs.org/zh/docs/latest/api/app#appclearrecentdocuments)

