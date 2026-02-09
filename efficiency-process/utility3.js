// 效率进程 - 容易崩溃的组件示例
// 这个脚本模拟一个容易崩溃的组件，即使崩溃也不会影响主进程
// Electron 效率进程必须用 process.parentPort 收发消息

console.log('效率进程已启动，进程 ID:', process.pid)

let crashCount = 0

// 监听来自主进程的消息（Electron 使用 parentPort）
process.parentPort.on('message', (e) => {
  const message = e.data
  if (message.type === 'trigger-crash') {
    crashCount++
    console.log(`触发崩溃 #${crashCount}`)

    process.parentPort.postMessage({
      type: 'crash-warning',
      count: crashCount,
      message: '即将崩溃...'
    })

    setTimeout(() => {
      throw new Error('模拟组件崩溃')
    }, 100)
  } else if (message.type === 'normal-operation') {
    process.parentPort.postMessage({
      type: 'operation-result',
      message: '操作成功完成',
      timestamp: new Date().toISOString()
    })
  }
})

// 发送就绪消息
process.parentPort.postMessage({
  type: 'ready',
  message: '效率进程已就绪（模拟容易崩溃的组件）',
  pid: process.pid
})

// 处理未捕获的异常
process.on('uncaughtException', (error) => {
  console.error('效率进程发生未捕获异常:', error.message)
  // 进程会退出，但主进程不会受影响
})

// 处理退出
process.on('exit', (code) => {
  console.log('效率进程退出，退出码:', code)
  if (code !== 0) {
    console.log('效率进程异常退出，但主进程仍然运行')
  }
})
