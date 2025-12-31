# Electron 导航历史示例

## 📖 介绍

本项目演示了 Electron 中的导航历史（Navigation History）功能。导航历史允许你管理应用的浏览历史，实现前进/后退导航，就像浏览器一样。

**简单说：** 就像浏览器的前进/后退功能，可以记录你访问过的页面，并且可以跳转到历史记录中的任何位置。

## 📚 来源

本示例基于 Electron 官方文档：
- [导航历史教程](https://www.electronjs.org/zh/docs/latest/tutorial/navigation-history)

---

## 🎯 导航历史是什么？

### 大白话解释

想象一下：
- **浏览器历史** = 你访问过的网页列表
- **导航历史** = Electron 应用中的页面访问记录

**就像：**
- 你在浏览器中访问了几个网页
- 可以点击"后退"按钮回到上一个页面
- 可以点击"前进"按钮回到下一个页面
- 可以查看历史记录，跳转到任意页面

**在 Electron 中：**
- 应用会记录你访问过的页面（URL）
- 可以使用 `goBack()` 后退
- 可以使用 `goForward()` 前进
- 可以查看所有历史记录
- 可以跳转到历史记录中的任意位置

### 实际应用场景

1. **浏览器应用** - 实现浏览器的前进/后退功能
2. **文件管理器** - 记录访问过的文件夹路径
3. **文档查看器** - 记录查看过的文档
4. **多页面应用** - 管理页面导航历史

---

## 🎯 案例说明

### 完整案例

**文件：** `main.js` + `preload.js` + `renderer.js` + `index.html`

**功能：**
- ✅ 前进/后退导航
- ✅ 查看所有历史记录
- ✅ 跳转到指定历史记录
- ✅ 显示当前索引
- ✅ 自动更新按钮状态

**实现流程：**

1. **获取导航历史对象**
   ```javascript
   const navigationHistory = mainWindow.webContents.navigationHistory
   ```

2. **后退导航**
   ```javascript
   if (navigationHistory.canGoBack()) {
     navigationHistory.goBack()
   }
   ```

3. **前进导航**
   ```javascript
   if (navigationHistory.canGoForward()) {
     navigationHistory.goForward()
   }
   ```

4. **获取所有历史记录**
   ```javascript
   const entries = navigationHistory.getAllEntries()
   entries.forEach((entry) => {
     console.log(`${entry.title}: ${entry.url}`)
   })
   ```

5. **跳转到指定索引**
   ```javascript
   navigationHistory.goToIndex(4)  // 跳转到第5个历史记录
   ```

**使用方法：**
1. 运行：`npm start`
2. 在输入框中输入 URL 或点击示例链接
3. 访问几个不同的网站
4. 点击"后退"和"前进"按钮导航
5. 点击"历史记录"查看所有历史记录
6. 在历史记录列表中点击"跳转"可以跳转到该记录

---

## 🚀 快速开始

### 运行应用

```bash
npm start
```

### 文件结构

```
navigationHistory/
├── main.js              # 主进程文件（处理导航历史）
├── preload.js           # 预加载脚本（暴露 API）
├── renderer.js          # 渲染进程脚本（处理界面交互）
├── index.html           # 界面文件
├── package.json
└── readme.md
```

---

## 🔑 关键知识点

### 1. 获取导航历史对象

```javascript
const navigationHistory = mainWindow.webContents.navigationHistory
```

每个 `WebContents` 实例都有自己的导航历史。

### 2. 前进/后退导航

```javascript
// 检查是否可以后退
if (navigationHistory.canGoBack()) {
  navigationHistory.goBack()
}

// 检查是否可以前进
if (navigationHistory.canGoForward()) {
  navigationHistory.goForward()
}
```

### 3. 获取历史记录

```javascript
// 获取所有历史记录条目
const entries = navigationHistory.getAllEntries()

// 每个条目包含：
// - title: 页面标题
// - url: 页面 URL
```

### 4. 历史记录索引

- **索引 0**：最早访问的页面
- **索引 N**：最近访问的页面
- **当前索引**：使用 `getActiveIndex()` 获取

### 5. 跳转到指定位置

```javascript
// 跳转到指定索引
navigationHistory.goToIndex(4)

// 跳转到指定偏移（相对于当前位置）
if (navigationHistory.canGoToOffset(2)) {
  navigationHistory.goToOffset(2)  // 向前2个位置
}
```

### 6. 恢复历史记录

```javascript
// 从一个窗口恢复历史记录到另一个窗口
const entries = firstWindow.webContents.navigationHistory.getAllEntries()
const index = firstWindow.webContents.navigationHistory.getActiveIndex()

await secondWindow.webContents.navigationHistory.restore({ index, entries })
```

---

## ⚙️ 工作原理

### 完整流程

```
用户访问页面
    ↓
系统记录到导航历史
    ↓
历史记录包含：标题、URL、索引
    ↓
用户点击后退/前进
    ↓
系统检查是否可以导航
    ↓
如果可以，导航到对应页面
    ↓
更新当前索引
    ↓
通知界面更新按钮状态
```

### 关键步骤

1. **记录历史** - 每次导航自动记录
2. **检查状态** - 使用 `canGoBack()` 和 `canGoForward()` 检查
3. **执行导航** - 使用 `goBack()`、`goForward()` 或 `goToIndex()` 导航
4. **获取信息** - 使用 `getAllEntries()` 和 `getActiveIndex()` 获取信息

---

## 💡 使用建议

### 何时使用

✅ **适合使用导航历史：**
- 浏览器应用
- 多页面应用
- 需要前进/后退功能
- 需要记录访问历史

### 最佳实践

1. **检查状态** - 导航前先检查是否可以导航
2. **更新界面** - 导航后更新按钮状态
3. **监听事件** - 监听 `did-navigate` 事件更新界面
4. **显示历史** - 让用户可以看到和选择历史记录

---

## ⚠️ 注意事项

1. **每个 WebContents 独立**
   - 每个窗口/视图都有自己的导航历史
   - 不能跨窗口共享历史记录

2. **自动记录**
   - 导航历史会自动记录每次导航
   - 不需要手动添加记录

3. **索引系统**
   - 索引从 0 开始
   - 索引 0 是最早的页面
   - 当前索引使用 `getActiveIndex()` 获取

4. **恢复历史**
   - 可以使用 `restore()` 恢复历史记录
   - 适用于"撤销关闭标签"等功能

---

## 📊 API 方法总结

| 方法 | 说明 |
|------|------|
| `canGoBack()` | 检查是否可以后退 |
| `canGoForward()` | 检查是否可以前进 |
| `goBack()` | 后退到上一个页面 |
| `goForward()` | 前进到下一个页面 |
| `getAllEntries()` | 获取所有历史记录条目 |
| `getActiveIndex()` | 获取当前索引 |
| `goToIndex(index)` | 跳转到指定索引 |
| `goToOffset(offset)` | 跳转到指定偏移 |
| `canGoToOffset(offset)` | 检查是否可以跳转到指定偏移 |
| `restore({ index, entries })` | 恢复历史记录 |

---

## 📝 总结

导航历史功能让你可以：

1. ✅ **管理浏览历史** - 自动记录访问过的页面
2. ✅ **前进/后退导航** - 像浏览器一样导航
3. ✅ **查看历史记录** - 获取所有历史记录条目
4. ✅ **跳转到任意位置** - 可以跳转到历史记录中的任意位置
5. ✅ **恢复历史** - 可以恢复历史记录到新窗口

**简单记忆：**
- 导航历史 = 浏览器的前进/后退功能
- 自动记录每次导航
- 可以查看、跳转到任意历史记录
- 每个 WebContents 有独立的历史记录

这是一个非常实用的功能，特别适合需要导航功能的应用！

---

## 🔗 相关资源

- [Electron 官方文档 - 导航历史](https://www.electronjs.org/zh/docs/latest/tutorial/navigation-history)
- [Electron API - NavigationHistory](https://www.electronjs.org/zh/docs/latest/api/navigation-history)

