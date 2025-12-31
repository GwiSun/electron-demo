// 基础 Worker - 执行耗时计算
console.log('Worker 1 启动')

// 监听主线程发送的消息
self.onmessage = function(event) {
  console.log('Worker 1 收到消息:', event.data)
  
  const { type, data } = event.data
  
  if (type === 'calculate') {
    // 执行耗时计算（模拟）
    const result = performHeavyCalculation(data)
    
    // 发送结果回主线程
    self.postMessage({
      type: 'result',
      data: result
    })
  }
}

// 耗时计算函数
function performHeavyCalculation(input) {
  let sum = 0
  const iterations = input || 100000000 // 1亿次循环
  
  console.log(`Worker 1 开始计算，迭代次数: ${iterations}`)
  const startTime = Date.now()
  
  for (let i = 0; i < iterations; i++) {
    sum += i
  }
  
  const endTime = Date.now()
  const duration = endTime - startTime
  
  console.log(`Worker 1 计算完成，耗时: ${duration}ms`)
  
  return {
    sum,
    iterations,
    duration
  }
}

