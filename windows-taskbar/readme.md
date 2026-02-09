# Electron Windows 任务栏自定义示例

## 📖 介绍

本项目演示了 Electron 中 Windows 任务栏的自定义功能，包括 JumpList（弹出列表）、缩略图工具栏、图标叠加和闪烁框。

**简单说：** 就像 Windows 任务栏上的应用图标可以显示各种自定义功能一样，Electron 应用也可以自定义任务栏的行为和外观。

## 📚 来源

本示例基于 Electron 官方文档：
- [任务栏自定义教程](https://www.electronjs.org/zh/docs/latest/tutorial/windows-taskbar)

---

## 🎯 Windows 任务栏自定义是什么？

### 大白话解释

想象一下：

- **Windows 任务栏** = 屏幕底部的任务栏，显示所有打开的应用
- **任务栏自定义** = 可以自定义应用图标在任务栏上的显示和行为

**就像：**
- 右键点击任务栏图标，可以看到一个菜单（JumpList）
- 鼠标悬停在任务栏图标上，可以看到窗口预览和工具栏按钮
- 任务栏图标上可以显示小图标表示状态（如新消息、在线状态）
- 任务栏图标可以闪烁来吸引注意

**在 Electron 中：**
- 可以设置 JumpList（弹出列表）显示常用任务
- 可以在缩略图预览上添加工具栏按钮
- 可以在任务栏图标上显示叠加图标表示状态
- 可以让任务栏图标闪烁来吸引用户注意

### 四种功能对比

| 功能 | 说明 | 使用场景 |
|------|------|----------|
| **JumpList** | 右键点击任务栏图标显示的菜单 | 常用任务、快捷操作 |
| **缩略图工具栏** | 鼠标悬停时显示的工具栏按钮 | 媒体控制、快速操作 |
| **图标叠加** | 任务栏图标上的小图标 | 状态指示、通知 |
| **闪烁框** | 任务栏图标闪烁效果 | 吸引注意、通知 |

### 实际应用场景

1. **媒体播放器** - 缩略图工具栏显示播放/暂停按钮
2. **即时通讯** - 图标叠加显示在线状态、新消息数量
3. **下载工具** - 闪烁框通知下载完成
4. **邮件客户端** - JumpList 显示常用操作，图标叠加显示新邮件
5. **开发工具** - JumpList 显示最近打开的项目

---

## 🎯 案例说明

### 案例 1：JumpList（弹出列表）

**文件：** `main1.js` + `index1.html`

**功能：**
- ✅ 设置用户任务列表
- ✅ 右键点击任务栏图标显示任务菜单
- ✅ 点击任务可以执行相应操作

**特点：**
- 任务列表是静态的（不经常变化）
- 任务与上下文无关（不需要程序运行就能工作）
- 即使应用关闭，任务仍然显示

**使用方法：**
```bash
npm run start:1
```

**实现要点：**

1. **设置用户任务**
   ```javascript
   app.setUserTasks([
     {
       program: process.execPath,
       arguments: '--new-window',
       iconPath: process.execPath,
       iconIndex: 0,
       title: '新建窗口',
       description: '创建一个新窗口'
     }
   ])
   ```

2. **清除任务列表**
   ```javascript
   app.setUserTasks([])
   ```

3. **处理任务点击**
   ```javascript
   const args = process.argv.slice(2)
   if (args.includes('--new-window')) {
     console.log('执行任务: 新建窗口')
   }
   ```

**适用场景：**
- 常用操作的快捷方式
- 快速启动特定功能
- 最近使用的项目或文件

**注意事项：**
- 任务应该保持静态，不要频繁变化
- 任务应该是用户最常用的操作
- 不要用于广告或推广
- 即使应用关闭，任务仍然显示，所以图标和路径必须存在

---

### 案例 2：缩略图工具栏

**文件：** `main2.js` + `preload2.js` + `renderer2.js` + `index2.html`

**功能：**
- ✅ 在窗口缩略图预览上添加工具栏按钮
- ✅ 最多支持 7 个按钮
- ✅ 监听按钮点击事件

**特点：**
- 鼠标悬停在任务栏图标上时显示
- 可以在不激活窗口的情况下执行操作
- 适合媒体控制、快速操作等场景

**使用方法：**
```bash
npm run start:2
```

**实现要点：**

1. **设置缩略图工具栏按钮**
   ```javascript
   mainWindow.setThumbarButtons([
     {
       tooltip: '播放',
       icon: iconPath,
       iconIndex: 0,
       click() {
         console.log('播放按钮被点击')
       }
     },
     {
       tooltip: '暂停',
       icon: iconPath,
       iconIndex: 0,
       flags: ['dismissonclick'],  // 点击后关闭缩略图
       click() {
         console.log('暂停按钮被点击')
       }
     }
   ])
   ```

2. **清除工具栏按钮**
   ```javascript
   mainWindow.setThumbarButtons([])
   ```

3. **按钮标志（flags）**
   - `enabled` - 按钮启用（默认）
   - `disabled` - 按钮禁用
   - `dismissonclick` - 点击后关闭缩略图
   - `nobackground` - 不显示按钮背景
   - `hidden` - 隐藏按钮
   - `noninteractive` - 按钮不可交互

**适用场景：**
- 媒体播放器（播放、暂停、停止）
- 下载工具（暂停、取消）
- 文件传输（暂停、取消）
- 任何需要快速操作的场景

**注意事项：**
- 最多支持 7 个按钮
- 按钮图标应该是 16x16 像素
- 实际应用中应该使用真实的图标文件

---

### 案例 3：图标叠加

**文件：** `main3.js` + `preload3.js` + `renderer3.js` + `index3.html`

**功能：**
- ✅ 在任务栏图标上显示叠加图标
- ✅ 表示应用程序的状态
- ✅ 动态切换和清除叠加图标

**特点：**
- 用于显示重要的、长期的状态
- 不应该用于不断变化的叠加或动画
- 适合显示网络状态、消息状态等

**使用方法：**
```bash
npm run start:3
```

**实现要点：**

1. **设置叠加图标**
   ```javascript
   mainWindow.setOverlayIcon(
     nativeImage.createFromPath('path/to/overlay.png'),
     '在线状态'
   )
   ```

2. **清除叠加图标**
   ```javascript
   mainWindow.setOverlayIcon(null, '')
   ```

3. **使用 base64 图标**
   ```javascript
   const iconData = 'data:image/png;base64,...'
   const icon = nativeImage.createFromDataURL(iconData)
   mainWindow.setOverlayIcon(icon, '状态描述')
   ```

**适用场景：**
- 在线/离线状态
- 新消息通知
- 网络连接状态
- 同步状态
- 错误状态

**注意事项：**
- 用于显示长期状态，不要频繁变化
- 不要用于动画效果
- 图标应该是小尺寸的（通常 16x16 或更小）
- 实际应用中应该使用专门的叠加图标文件

---

### 案例 4：闪烁框

**文件：** `main4.js` + `preload4.js` + `renderer4.js` + `index4.html`

**功能：**
- ✅ 让任务栏按钮闪烁以吸引用户注意
- ✅ 类似于 macOS 上的 Dock 弹跳图标
- ✅ 可以开始和停止闪烁

**特点：**
- 用于通知用户窗口需要注意
- 窗口没有键盘焦点时使用
- 获得焦点后应该停止闪烁

**使用方法：**
```bash
npm run start:4
```

**实现要点：**

1. **开始闪烁**
   ```javascript
   mainWindow.flashFrame(true)
   ```

2. **停止闪烁**
   ```javascript
   mainWindow.flashFrame(false)
   ```

3. **窗口获得焦点时停止闪烁**
   ```javascript
   mainWindow.once('focus', () => {
     mainWindow.flashFrame(false)
   })
   ```

**适用场景：**
- 新消息通知
- 下载完成通知
- 任务完成通知
- 错误提示
- 任何需要用户注意的事件

**注意事项：**
- 获得焦点后应该立即停止闪烁
- 不要过度使用，避免打扰用户
- 可以设置超时自动停止闪烁

---

### 案例 5：综合示例

**文件：** `main5.js` + `preload5.js` + `renderer5.js` + `index5.html`

**功能：**
- ✅ 同时使用所有任务栏自定义功能
- ✅ JumpList、缩略图工具栏、图标叠加、闪烁框
- ✅ 完整的交互界面和日志记录

**特点：**
- 展示所有功能的综合使用
- 提供完整的用户界面
- 记录所有操作日志

**使用方法：**
```bash
npm run start:5
```

**适用场景：**
- 学习所有功能的综合使用
- 作为实际应用的参考
- 测试所有功能的交互

---

## 📊 功能对比表

| 功能 | API | 平台支持 | 主要用途 |
|------|-----|----------|----------|
| **JumpList** | `app.setUserTasks()` | Windows | 常用任务快捷方式 |
| **缩略图工具栏** | `BrowserWindow.setThumbarButtons()` | Windows | 快速操作按钮 |
| **图标叠加** | `BrowserWindow.setOverlayIcon()` | Windows | 状态指示 |
| **闪烁框** | `BrowserWindow.flashFrame()` | Windows | 吸引注意 |

---

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 运行案例

**案例 1：JumpList**
```bash
npm run start:1
```

**案例 2：缩略图工具栏**
```bash
npm run start:2
```

**案例 3：图标叠加**
```bash
npm run start:3
```

**案例 4：闪烁框**
```bash
npm run start:4
```

**案例 5：综合示例**
```bash
npm run start:5
```

---

## 💡 最佳实践

### JumpList

1. **保持静态** - 任务列表不应该频繁变化
2. **常用操作** - 只包含用户最常用的操作
3. **简洁明了** - 任务描述要清晰
4. **不要滥用** - 不要用于广告或推广

### 缩略图工具栏

1. **限制数量** - 最多 7 个按钮，不要超过
2. **清晰图标** - 使用清晰的图标，16x16 像素
3. **合理布局** - 按钮顺序要符合用户习惯
4. **及时反馈** - 点击按钮后要有明确的反馈

### 图标叠加

1. **长期状态** - 用于显示长期状态，不要频繁变化
2. **小尺寸图标** - 使用小尺寸的图标（16x16 或更小）
3. **清晰含义** - 图标要能清晰表达状态含义
4. **不要动画** - 不要用于动画效果

### 闪烁框

1. **及时停止** - 获得焦点后立即停止闪烁
2. **适度使用** - 不要过度使用，避免打扰用户
3. **设置超时** - 可以设置超时自动停止
4. **明确目的** - 只在真正需要用户注意时使用

---

## 📝 代码结构

```
windows-taskbar/
├── main1.js              # JumpList 案例主进程
├── index1.html            # JumpList 案例界面
├── main2.js              # 缩略图工具栏案例主进程
├── preload2.js           # 缩略图工具栏案例预加载脚本
├── renderer2.js          # 缩略图工具栏案例渲染进程脚本
├── index2.html           # 缩略图工具栏案例界面
├── main3.js              # 图标叠加案例主进程
├── preload3.js           # 图标叠加案例预加载脚本
├── renderer3.js          # 图标叠加案例渲染进程脚本
├── index3.html            # 图标叠加案例界面
├── main4.js              # 闪烁框案例主进程
├── preload4.js           # 闪烁框案例预加载脚本
├── renderer4.js          # 闪烁框案例渲染进程脚本
├── index4.html            # 闪烁框案例界面
├── main5.js              # 综合示例主进程
├── preload5.js           # 综合示例预加载脚本
├── renderer5.js          # 综合示例渲染进程脚本
├── index5.html            # 综合示例界面
├── package.json          # 项目配置
└── readme.md             # 本文档
```

---

## 🎓 学习要点

1. **JumpList 是静态的**
   - 任务列表应该保持静态
   - 不要频繁变化
   - 只包含常用操作

2. **缩略图工具栏适合快速操作**
   - 最多 7 个按钮
   - 适合媒体控制等场景
   - 可以在不激活窗口时使用

3. **图标叠加用于状态指示**
   - 用于长期状态
   - 不要频繁变化
   - 不要用于动画

4. **闪烁框用于吸引注意**
   - 获得焦点后立即停止
   - 适度使用
   - 可以设置超时

5. **所有功能都是 Windows 专用**
   - 只在 Windows 平台上有效
   - 其他平台会忽略这些调用

---

## 🔗 相关资源

- [Electron 官方文档 - 任务栏自定义](https://www.electronjs.org/zh/docs/latest/tutorial/windows-taskbar)
- [Windows 任务栏 API 文档](https://docs.microsoft.com/zh-cn/windows/win32/shell/taskbar-extensions)

---

## ❓ 常见问题

### Q: 这些功能只在 Windows 上有效吗？

**A:** 是的，这些功能都是 Windows 专用的。在其他平台上调用这些 API 会被忽略，不会产生任何效果。

### Q: JumpList 的任务可以动态变化吗？

**A:** 技术上可以，但不推荐。MSDN 建议任务列表应该保持静态，因为用户可能不期望它变化。

### Q: 缩略图工具栏最多可以有多少个按钮？

**A:** 最多 7 个按钮。如果设置超过 7 个，只有前 7 个会显示。

### Q: 图标叠加可以用于动画吗？

**A:** 不推荐。图标叠加应该用于显示长期状态，不应该用于不断变化的叠加或动画。

### Q: 闪烁框会自动停止吗？

**A:** 不会自动停止。你需要手动调用 `flashFrame(false)` 来停止闪烁。建议在窗口获得焦点时停止闪烁。

### Q: 如何创建叠加图标？

**A:** 可以使用 `nativeImage.createFromPath()` 从文件创建，或使用 `nativeImage.createFromDataURL()` 从 base64 数据创建。图标应该是小尺寸的（16x16 或更小）。

---

## 📄 许可证

ISC
