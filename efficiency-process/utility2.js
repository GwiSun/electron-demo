// 效率进程 - CPU 密集型任务示例
// 这个脚本在独立的进程中运行，执行 CPU 密集型任务不会阻塞主进程
// Electron 效率进程必须用 process.parentPort 收发消息，不能用 process.send / process.on('message')

console.log('效率进程已启动，进程 ID:', process.pid)

// 监听来自主进程的消息（Electron 使用 parentPort）
process.parentPort.on('message', (e) => {
  const message = e.data
  if (message.type === 'start-task') {
    const taskData = message.data

    process.parentPort.postMessage({
      type: 'task-started',
      taskId: taskData.taskId
    })

    const result = performHeavyTask(taskData)

    process.parentPort.postMessage({
      type: 'task-completed',
      taskId: taskData.taskId,
      result: result
    })
  }
})

// CPU 密集型任务：计算斐波那契数列
function performHeavyTask(taskData) {
  const { taskType, value } = taskData
  
  if (taskType === 'fibonacci') {
    return calculateFibonacci(value)
  } else if (taskType === 'prime') {
    return findPrimes(value)
  } else if (taskType === 'sum') {
    return calculateSum(value)
  }
  
  return { error: 'Unknown task type' }
}

// 计算斐波那契数列（CPU 密集型）
function calculateFibonacci(n) {
  if (n <= 1) return n
  
  let a = 0, b = 1
  for (let i = 2; i <= n; i++) {
    const temp = a + b
    a = b
    b = temp
  }
  
  return {
    n: n,
    result: b,
    message: `斐波那契数列第 ${n} 项: ${b}`
  }
}

// 查找质数（CPU 密集型）
function findPrimes(max) {
  const primes = []
  const startTime = Date.now()
  
  for (let num = 2; num <= max; num++) {
    let isPrime = true
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) {
        isPrime = false
        break
      }
    }
    if (isPrime) {
      primes.push(num)
    }
  }
  
  const endTime = Date.now()
  
  return {
    max: max,
    count: primes.length,
    primes: primes.slice(0, 10), // 只返回前10个
    time: endTime - startTime,
    message: `找到 ${primes.length} 个质数（耗时 ${endTime - startTime}ms）`
  }
}

// 计算大数求和（CPU 密集型）
function calculateSum(max) {
  let sum = 0
  const startTime = Date.now()
  
  for (let i = 1; i <= max; i++) {
    sum += i
  }
  
  const endTime = Date.now()
  
  return {
    max: max,
    sum: sum,
    time: endTime - startTime,
    message: `1 到 ${max} 的和: ${sum}（耗时 ${endTime - startTime}ms）`
  }
}

// 发送就绪消息
process.parentPort.postMessage({
  type: 'ready',
  message: '效率进程已就绪，可以处理 CPU 密集型任务',
  pid: process.pid
})

process.on('exit', (code) => {
  console.log('效率进程退出，退出码:', code)
})
