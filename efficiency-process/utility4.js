// 效率进程 - 与渲染进程直接通信示例
// 使用 MessagePort 与渲染进程建立直接通信通道
// Electron 效率进程用 process.parentPort 接收主进程消息（如传来的 port）

console.log('效率进程已启动，进程 ID:', process.pid)

let rendererPort = null

// 监听来自主进程的消息（Electron 使用 parentPort；主进程 postMessage 传来的 port 在 e.data 中）
process.parentPort.on('message', (e) => {
  const message = e.data
  if (message && message.port) {
    rendererPort = message.port
    console.log('✅ 收到消息端口，可以与渲染进程直接通信')

    rendererPort.on('message', (event) => {
      console.log('效率进程收到渲染进程消息:', event.data)
      rendererPort.postMessage({
        type: 'response',
        data: `效率进程收到: ${event.data.message}`,
        timestamp: new Date().toISOString(),
        pid: process.pid
      })
    })

    rendererPort.start()

    rendererPort.postMessage({
      type: 'ready',
      message: '效率进程已就绪，可以与渲染进程直接通信',
      pid: process.pid
    })
  }
})

// 处理退出
process.on('exit', (code) => {
  console.log('效率进程退出，退出码:', code)
})
