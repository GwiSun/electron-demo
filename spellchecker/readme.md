# Electron 拼写检查器示例

## 📖 介绍

本项目演示了 Electron 中拼写检查器的各种用法。拼写检查器可以帮助用户在输入文本时自动检测拼写错误，并提供修正建议。

## 📚 来源

本示例基于 Electron 官方文档：
- [拼写检查器教程](https://www.electronjs.org/zh/docs/latest/tutorial/spellchecker)

---

## 🎯 拼写检查器案例说明

### 案例 1：基础拼写检查（main1.js）

**文件：** `main1.js` + `index1.html`

**特点：**
- ✅ 简单直接，启用拼写检查器
- ✅ 设置检查语言为美式英语
- ✅ 拼写错误的单词会被红色波浪线标记
- ⚠️ 只能看到标记，没有右键菜单建议

**实现方式：**
```javascript
const win = new BrowserWindow({
  webPreferences: {
    spellcheck: true  // 启用拼写检查器
  }
})

// 设置检查语言
win.webContents.session.setSpellCheckerLanguages(['en-US'])
```

**使用方法：**
1. 运行：`npm run start:1` 或修改 `package.json` 中的 `"main": "main1.js"`，然后运行 `npm start`
2. 在文本框中输入英文文本
3. 故意拼错一些单词（比如 `helo`、`wrld`、`teh`）
4. 拼写错误的单词会被红色波浪线标记出来

**适用场景：**
- 只需要基本的拼写检查功能
- 不需要右键菜单建议
- 快速启用拼写检查

---

### 案例 2：上下文菜单建议（main2.js）

**文件：** `main2.js` + `index2.html`

**特点：**
- ✅ 右键点击拼写错误的单词，显示拼写建议
- ✅ 点击建议可以自动替换拼写错误的单词
- ✅ 可以将单词添加到用户字典
- ✅ 提供更好的用户体验
- ⚠️ 需要监听 context-menu 事件

**实现方式：**
```javascript
win.webContents.on('context-menu', (event, params) => {
  const menu = new Menu()
  
  // 添加拼写建议
  for (const suggestion of params.dictionarySuggestions) {
    menu.append(new MenuItem({
      label: suggestion,
      click: () => {
        win.webContents.replaceMisspelling(suggestion)
      }
    }))
  }
  
  // 添加到字典
  if (params.misspelledWord) {
    menu.append(new MenuItem({
      label: '添加到字典',
      click: () => {
        win.webContents.session.addWordToSpellCheckerDictionary(params.misspelledWord)
      }
    }))
  }
  
  menu.popup()
})
```

**使用方法：**
1. 运行：`npm run start:2` 或修改 `package.json` 中的 `"main": "main2.js"`
2. 在文本框中输入英文文本，故意拼错一些单词
3. 右键点击拼写错误的单词（红色波浪线标记的单词）
4. 在右键菜单中：
   - 点击建议的单词可以自动替换
   - 点击"添加到字典"可以将单词加入字典（比如你的名字、专业术语等）

**适用场景：**
- 需要提供拼写建议
- 需要快速替换功能
- 需要添加到字典功能
- 提供更好的用户体验

---

### 案例 3：多语言支持（main3.js）

**文件：** `main3.js` + `index3.html`

**特点：**
- ✅ 可以同时检查多种语言
- ✅ 当前设置：美式英语和法语
- ✅ 系统会自动识别文本中的语言
- ✅ 可以查看所有可用的语言
- ⚠️ macOS 上无法手动设置语言（使用系统原生检查器）

**实现方式：**
```javascript
// 设置多语言拼写检查
win.webContents.session.setSpellCheckerLanguages(['en-US', 'fr'])

// 获取所有可用的语言
const availableLanguages = win.webContents.session.availableSpellCheckerLanguages
```

**使用方法：**
1. 运行：`npm run start:3` 或修改 `package.json` 中的 `"main": "main3.js"`
2. 在文本框中输入英文或法文文本
3. 可以混合输入两种语言
4. 拼写错误的单词会被自动标记

**适用场景：**
- 需要检查多种语言
- 多语言应用
- 国际化应用

---

## 🚀 快速开始

### 运行指定案例

1. **案例 1（基础拼写检查）**
   ```bash
   npm run start:1
   ```
   或修改 `package.json` 中的 `"main": "main1.js"`，然后运行 `npm start`

2. **案例 2（上下文菜单建议）**
   ```bash
   npm run start:2
   ```
   或修改 `package.json` 中的 `"main": "main2.js"`

3. **案例 3（多语言支持）**
   ```bash
   npm run start:3
   ```
   或修改 `package.json` 中的 `"main": "main3.js"`

### 文件结构

```
spellchecker/
├── main1.js              # 案例1：基础拼写检查
├── index1.html           # 案例1的界面
├── main2.js              # 案例2：上下文菜单建议
├── index2.html           # 案例2的界面
├── main3.js              # 案例3：多语言支持
├── index3.html           # 案例3的界面
├── package.json
└── readme.md
```

---

## 📊 案例对比

| 特性 | 基础拼写检查 | 上下文菜单建议 | 多语言支持 |
|------|----------|------------|----------|
| **代码复杂度** | ✅ 简单 | ⚠️ 中等 | ✅ 简单 |
| **拼写标记** | ✅ 支持 | ✅ 支持 | ✅ 支持 |
| **拼写建议** | ❌ 不支持 | ✅ 支持 | ❌ 不支持 |
| **快速替换** | ❌ 不支持 | ✅ 支持 | ❌ 不支持 |
| **添加到字典** | ❌ 不支持 | ✅ 支持 | ❌ 不支持 |
| **多语言** | ⚠️ 单语言 | ⚠️ 单语言 | ✅ 多语言 |
| **用户体验** | ⚠️ 基础 | ✅ 优秀 | ⚠️ 基础 |
| **适用场景** | 简单需求 | 完整功能 | 多语言应用 |

---

## 💡 选择建议

### 使用基础拼写检查（案例1）当：
- ✅ 只需要基本的拼写检查功能
- ✅ 不需要右键菜单建议
- ✅ 快速启用拼写检查
- ✅ 代码简洁优先

### 使用上下文菜单建议（案例2）当：
- ✅ 需要提供拼写建议
- ✅ 需要快速替换功能
- ✅ 需要添加到字典功能
- ✅ 提供更好的用户体验
- ✅ 完整的拼写检查功能

### 使用多语言支持（案例3）当：
- ✅ 需要检查多种语言
- ✅ 多语言应用
- ✅ 国际化应用
- ✅ Windows/Linux 平台（macOS 使用系统原生检查器）

---

## 🔑 关键知识点

### 1. 启用拼写检查器

**Electron 9+ 默认启用，但为了兼容性，建议显式启用：**
```javascript
const win = new BrowserWindow({
  webPreferences: {
    spellcheck: true  // 启用拼写检查器
  }
})
```

### 2. 设置检查语言

**Windows/Linux：**
```javascript
// 设置单语言
win.webContents.session.setSpellCheckerLanguages(['en-US'])

// 设置多语言
win.webContents.session.setSpellCheckerLanguages(['en-US', 'fr'])
```

**macOS：**
- 使用系统原生拼写检查器
- 无法手动设置语言
- 系统会自动检测语言

### 3. 获取可用语言

```javascript
const availableLanguages = win.webContents.session.availableSpellCheckerLanguages
console.log('可用的语言：', availableLanguages)
```

### 4. 上下文菜单事件

**监听右键菜单事件：**
```javascript
win.webContents.on('context-menu', (event, params) => {
  // params.dictionarySuggestions - 拼写建议列表
  // params.misspelledWord - 拼写错误的单词
})
```

### 5. 替换拼写错误的单词

```javascript
// 用建议的单词替换拼写错误的单词
win.webContents.replaceMisspelling(suggestion)
```

### 6. 添加到字典

```javascript
// 将单词添加到用户字典
win.webContents.session.addWordToSpellCheckerDictionary(word)
```

### 7. 字典下载

**默认从谷歌 CDN 下载字典（Windows/Linux）：**
```javascript
// 可以设置自定义字典下载地址
win.webContents.session.setSpellCheckerDictionaryDownloadURL('https://example.com/dictionaries/')
```

---

## ⚠️ 注意事项

1. **平台差异**
   - **Windows/Linux：** 使用 Hunspell 字典，可以手动设置语言
   - **macOS：** 使用系统原生拼写检查器，无法手动设置语言，系统自动检测

2. **默认行为**
   - Electron 9+ 默认启用拼写检查器
   - 默认使用与操作系统区域匹配的语言
   - 拼写错误的单词会被红色波浪线标记

3. **字典下载**
   - Windows/Linux 上，字典文件默认从谷歌 CDN 下载
   - 如果需要避免使用谷歌服务，可以设置自定义字典下载地址

4. **上下文菜单**
   - 需要手动监听 `context-menu` 事件
   - 需要手动创建菜单并显示拼写建议
   - 默认情况下不会自动显示拼写建议

5. **添加到字典**
   - 添加到字典的单词会保存在用户数据目录
   - 添加到字典后，该单词不会再被标记为错误
   - 适合添加专业术语、人名等

6. **多语言支持**
   - 可以同时设置多种语言
   - 系统会同时检查所有设置的语言
   - macOS 上无法手动设置（使用系统原生检查器）

---

## 📝 总结

### 基础拼写检查
- **简单直接** = 启用检查器，设置语言，自动标记错误
- **适合场景** = 只需要基本拼写检查功能

### 上下文菜单建议
- **完整功能** = 拼写建议、快速替换、添加到字典
- **适合场景** = 需要完整的拼写检查功能，提供更好的用户体验

### 多语言支持
- **多语言检查** = 同时检查多种语言
- **适合场景** = 多语言应用，国际化应用

根据你的需求选择合适的实现方式！

---

## 🔗 相关资源

- [Electron 官方文档 - 拼写检查器](https://www.electronjs.org/zh/docs/latest/tutorial/spellchecker)
- [Electron API - Session](https://www.electronjs.org/zh/docs/latest/api/session)
- [Electron API - WebContents](https://www.electronjs.org/zh/docs/latest/api/web-contents)

