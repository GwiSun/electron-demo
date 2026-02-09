// 效率进程脚本
// 这个脚本在独立的进程中运行，可以访问 Node.js API
// Electron 效率进程必须用 process.parentPort 收发消息，不能用 process.send / process.on('message')

console.log('效率进程已启动，进程 ID:', process.pid)

// 监听来自主进程的消息（Electron 使用 parentPort）
process.parentPort.on('message', (e) => {
  const message = e.data
  console.log('效率进程收到消息:', message)

  if (message.type === 'greeting') {
    process.parentPort.postMessage({
      type: 'response',
      data: `你好！我是效率进程，进程 ID: ${process.pid}`,
      timestamp: new Date().toISOString()
    })
  } else if (message.type === 'task') {
    const result = performTask(message.data)
    process.parentPort.postMessage({
      type: 'task-result',
      data: result,
      timestamp: new Date().toISOString()
    })
  }
})

// 执行任务的函数
function performTask(data) {
  return {
    input: data,
    processed: true,
    result: `任务已完成: ${data}`
  }
}

// 发送启动消息
process.parentPort.postMessage({
  type: 'ready',
  message: '效率进程已就绪',
  pid: process.pid
})

// 处理退出
process.on('exit', (code) => {
  console.log('效率进程退出，退出码:', code)
})
