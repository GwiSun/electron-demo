# Message Ports 大白话说明

这份文档用大白话把 Electron 里的 **Message Ports（消息端口）** 说清楚：它是啥、为啥要有、和普通 IPC 有啥不一样、怎么用。

---

## 一、先搞清“谁和谁在说话”

Electron 里至少有两类进程：

- **主进程**：一个，管窗口、菜单、系统对话框、文件等，跑 Node.js。
- **渲染进程**：每个窗口一个，管你看到的网页（HTML/JS），跑在“网页环境”里，默认不能直接用 Node。

这两边要协作，就得**传话**。传话的方式在 Electron 里叫 **IPC（进程间通信）**。

---

## 二、普通传话：每条都要经过“前台”

最常见的传话方式：

- 渲染进程说：“我要改窗口标题” → 发一条消息给主进程（例如 `ipcRenderer.send('set-title', '新标题')`）。
- 主进程收到后改标题，完了。
- 如果渲染进程还要“等主进程回一句话”，就用 `ipcRenderer.invoke('xxx')`，主进程用 `ipcMain.handle('xxx')` 回一个结果。

特点可以概括成：

- **每条消息都要指明“发给谁、什么通道”**（比如通道名 `'set-title'`）。
- **来回一次就是“一发一收”**：要么只发不收（send），要么一发一等一回（invoke/handle）。
- **不能把“一条可以反复用的传话管道”通过这种 IPC 传过去**。也就是说，**普通的 send/invoke 不能用来“传 MessagePort”**。

可以把这种传话想象成：每次都要到前台（主进程）登记——“我要发一句话给主进程”或“我要向主进程要一个结果”。前台负责转发或处理，但没有“专用管道”这种东西。

---

## 三、Message Ports 是啥：一根“专用管道”

**Message Ports** 提供的不是“单次传一句话”，而是一根**可以反复用的双向管道**：

- 管道有**两头**，分别叫 **port1** 和 **port2**。
- 从 port1 这边发出去的内容，只在 port2 那边收到；从 port2 发的，只在 port1 那边收到。
- 一旦这根管道建好、两头分别交给“主进程”和“某个渲染进程”（或两个渲染进程），它们就可以**自己对着这根管道发消息**，不用每条都再走“前台”（主进程的 send/invoke 通道）。

所以：

- **Message Ports = 一根专用的、可复用的双向传话管道。**
- **MessageChannel** = 创建这根管道的方式（创建出来就是 port1 + port2 一对）。
- MessageChannel参考文章（https://mdnice.com/writing/eac08ccd090b4184b44a7e75cbf690be）
- **谁拿着 port1、谁拿着 port2**，由你来设计（例如主进程拿一端，渲染进程拿另一端；或者两个窗口各拿一端）。

---

## 四、和普通 IPC 的对比（大白话）

| 对比项 | 普通 IPC（send / invoke） | Message Ports |
|--------|----------------------------|----------------|
| 传的是啥 | 普通数据（字符串、对象等） | 普通数据 + **可以把“管道口（port）”传过去** |
| 传话方式 | 每次发都要走“通道名”，主进程监听通道 | 先把“管道的一头”交给对方，之后两边对着管道发即可 |
| 主进程角色 | 每条消息都要经手（收、处理、或转发） | 可以只负责“把管道两头分别交给谁”，之后可以不再管内容 |
| 典型用法 | 改标题、打开文件、一问一答 | 两个窗口直连、主窗口和 Worker 窗口直连、主进程和页面长期对话 |

一句话：**普通 IPC = 每次到前台登记传话；Message Ports = 先拉一根专用线，以后都走这根线，不必再经前台。**

---

## 五、为啥“传管道”必须用 postMessage？

在浏览器/Electron 里，**“管道口（MessagePort）”是一种特殊对象**：不能像普通对象那样复制一份再发过去，只能**“转移”**——从 A 转移到 B，A 这边就没了。

- 能完成这种“转移”的，只有 **postMessage(..., transferList)** 的第三个参数 **transfer list**。
- Electron 里：
  - 渲染进程 → 主进程：要用 **ipcRenderer.postMessage(channel, message, [port])**，第三个参数里才能传 port。
  - 主进程 → 渲染进程：要用 **webContents.postMessage(channel, message, [port])**，同样第三个参数传 port。

而 **ipcRenderer.send**、**ipcMain.handle/invoke** 都不支持这种“转移列表”，所以：

- **传 MessagePort，只能用 postMessage，不能用 send/invoke。**  
这是规范限制，不是 Electron 随便规定的。

---

## 六、主进程里没有“网页的 MessagePort”

渲染进程里用的是 Web 标准的 **MessageChannel / MessagePort**（和浏览器里一样）。

主进程是 Node 环境，没有浏览器的那些 API，所以 Electron 提供了“主进程版”的管道：

- **MessageChannelMain**：主进程里“创建一根管道”的方式，得到的是 **MessagePortMain** 的一对。
- **MessagePortMain**：主进程这一端的“管道口”，用法是 **Node 风格**：
  - 收消息：`port.on('message', (event) => { event.data })`
  - 发消息：`port.postMessage(data)`
  - 开始收消息前要：`port.start()`

所以：

- **渲染进程**：`new MessageChannel()` → `port1` / `port2`，用 `port.onmessage`、`port.postMessage`（Web 风格）。
- **主进程**：`new MessageChannelMain()` → `port1` / `port2`（MessagePortMain），用 `port.on('message', ...)`、`port.postMessage(...)`、`port.start()`（Node 风格）。

---

## 七、本仓库里的几个案例在干啥（大白话）

### 案例 1：页面和主进程之间拉一根管道

- **谁创建管道？** preload 里 `new MessageChannel()`，得到 port1、port2。
- **谁拿哪头？** preload 把 port1 用 **ipcRenderer.postMessage('port', null, [port1])** 发给主进程；port2 留在 preload，通过封装好的 `postMessage` / `onMessage` 给页面用。
- **之后怎么用？** 页面点“发消息” → 调用 `postMessage(data)` → 主进程在 port 上收到；主进程用 `port.postMessage(...)` 回 → 页面在 `onMessage` 回调里收到。
- **大白话**：先给主进程和页面之间拉了一根专线，以后发消息都走这根线，不用再走 set-title 那种“通道名 + send”的方式。

### 案例 2：两个窗口之间直连，主进程只负责“发管道”

- **谁创建管道？** 主进程里 `new MessageChannelMain()`，得到 port1、port2。
- **谁拿哪头？** 主进程在窗口 A 显示前把 port1 用 **webContents.postMessage('port', null, [port1])** 发给窗口 A；在窗口 B 显示前把 port2 发给窗口 B。
- **之后怎么用？** 窗口 A 和 B 各自在 preload 里收到自己那一端，用封装好的 `postMessage` / `onMessage` 发消息、收消息；**主进程不再参与每条消息**。
- **大白话**：主进程只当了一次“接线员”，把管道的两头分别交给两个窗口，之后两个窗口自己对着管道说话，主进程不用再转发。

### 案例 3：主窗口和“Worker 窗口”直连

- 和案例 2 类似，只不过一端是“主窗口”，另一端是“Worker 窗口”（一个隐藏的 BrowserWindow）。
- 主进程同样只负责建 **MessageChannelMain**，把一头给主窗口、一头给 Worker 窗口；之后主窗口和 Worker 之间直接通过 port 发消息，主进程不转发内容。
- **大白话**：主窗口和后台 Worker 窗口之间拉了一根专线，算力、结果都通过这根线传，主进程只负责把线接好。

### 案例 4：一次请求，主进程“顺着管道连发多条”再关掉

- 渲染进程创建 MessageChannel，把 port2 通过 **postMessage** 发给主进程，自己留 port1。
- 主进程收到 port 后，**循环多次** `port.postMessage(数据)`，最后 **port.close()**。
- 渲染进程在 port1 上多次收数据，并在 **port1.onclose** 里知道“主进程发完了”。
- **大白话**：普通 invoke 只能“一问一答一次”；用 Message Ports 可以实现“一问，多答很多次，再告诉你我说完了”（类似流式输出）。

---

## 八、记住这几句就够了

1. **Message Ports = 一根可复用的双向管道**，两头分别是 port1 和 port2；谁拿哪头由你设计。
2. **传“管道口”只能靠 postMessage 的第三个参数（transfer list）**，send/invoke 不行。
3. **主进程里**用 **MessageChannelMain / MessagePortMain**，要 **port.start()** 才能收消息；**渲染进程里**用 Web 标准的 MessageChannel / MessagePort。
4. **contextBridge 不能把 port 对象原样暴露给页面**（会丢方法），所以在 preload 里拿着 port，只暴露 **postMessage(data)** 和 **onMessage(callback)** 给页面用。
5. **典型用途**：主进程和页面长期对话、两个窗口直连、主窗口和 Worker 窗口直连、一次请求多次回复（流式）。

如果你愿意，可以再配合仓库里的 **案例 1、2** 的代码，按“谁创建管道、谁把哪头发给谁、之后谁调 postMessage/onMessage”顺一遍，会更容易形成直觉。更多细节见 [Electron 消息端口官方文档](https://www.electronjs.org/zh/docs/latest/tutorial/message-ports)。
