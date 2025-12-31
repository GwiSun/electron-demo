// Worker 3 - 定时任务和状态更新
console.log('Worker 3 启动 - 定时任务示例')

let intervalId = null
let counter = 0

// 监听主线程发送的消息
self.onmessage = function(event) {
  console.log('Worker 3 收到消息:', event.data)
  
  const { type, data } = event.data
  
  if (type === 'startTimer') {
    // 启动定时器
    const interval = data.interval || 1000
    
    if (intervalId) {
      clearInterval(intervalId)
    }
    
    counter = 0
    intervalId = setInterval(() => {
      counter++
      
      // 定期发送状态更新
      self.postMessage({
        type: 'timerUpdate',
        data: {
          counter,
          timestamp: new Date().toLocaleTimeString()
        }
      })
    }, interval)
    
    self.postMessage({
      type: 'timerStarted',
      data: { interval }
    })
  } else if (type === 'stopTimer') {
    // 停止定时器
    if (intervalId) {
      clearInterval(intervalId)
      intervalId = null
    }
    
    self.postMessage({
      type: 'timerStopped',
      data: { finalCount: counter }
    })
  }
}

