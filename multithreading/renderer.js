// 案例 1：基础计算 Worker
let worker1 = null
const calcResult = document.getElementById('calc-result')
const startCalcBtn = document.getElementById('start-calc')
const stopCalcBtn = document.getElementById('stop-calc')

startCalcBtn.addEventListener('click', () => {
  if (worker1) {
    worker1.terminate()
  }

  const iterations = parseInt(document.getElementById('iterations').value) || 100000000
  
  calcResult.textContent = '正在计算...'
  calcResult.classList.remove('empty')
  startCalcBtn.disabled = true
  stopCalcBtn.disabled = false

  // 创建 Worker
  worker1 = new Worker('worker1.js')

  // 监听 Worker 消息
  worker1.onmessage = (event) => {
    const { type, data } = event.data
    
    if (type === 'result') {
      calcResult.textContent = `计算完成！\n` +
        `迭代次数: ${data.iterations}\n` +
        `计算结果: ${data.sum}\n` +
        `耗时: ${data.duration}ms`
      
      startCalcBtn.disabled = false
      stopCalcBtn.disabled = true
      worker1.terminate()
      worker1 = null
    }
  }

  // 监听 Worker 错误
  worker1.onerror = (error) => {
    calcResult.textContent = `错误: ${error.message}`
    startCalcBtn.disabled = false
    stopCalcBtn.disabled = true
  }

  // 发送计算任务
  worker1.postMessage({
    type: 'calculate',
    data: iterations
  })
})

stopCalcBtn.addEventListener('click', () => {
  if (worker1) {
    worker1.terminate()
    worker1 = null
    calcResult.textContent = '计算已取消'
    startCalcBtn.disabled = false
    stopCalcBtn.disabled = true
  }
})

// 案例 2：Node.js 功能 Worker
let worker2 = null
const nodeResult = document.getElementById('node-result')
const readFileBtn = document.getElementById('read-file')
const listDirBtn = document.getElementById('list-dir')

function createWorker2() {
  if (worker2) {
    worker2.terminate()
  }
  worker2 = new Worker('worker2.js')

  worker2.onmessage = (event) => {
    const { type, data } = event.data
    
    if (type === 'fileContent') {
      nodeResult.textContent = `文件路径: ${data.path}\n` +
        `文件大小: ${data.size} 字节\n` +
        `内容预览（前1000字符）:\n${data.content}`
    } else if (type === 'dirList') {
      nodeResult.textContent = `目录路径: ${data.path}\n` +
        `文件列表（前20个）:\n${data.files.join('\n')}`
    } else if (type === 'error') {
      nodeResult.textContent = `错误: ${data}`
    }
    
    nodeResult.classList.remove('empty')
  }

  worker2.onerror = (error) => {
    nodeResult.textContent = `错误: ${error.message}`
    nodeResult.classList.remove('empty')
  }
}

readFileBtn.addEventListener('click', () => {
  createWorker2()
  nodeResult.textContent = '正在读取文件...'
  nodeResult.classList.remove('empty')
  
  // 读取 package.json
  worker2.postMessage({
    type: 'readFile',
    data: { path: './package.json' }
  })
})

listDirBtn.addEventListener('click', () => {
  createWorker2()
  nodeResult.textContent = '正在列出目录...'
  nodeResult.classList.remove('empty')
  
  // 列出当前目录
  worker2.postMessage({
    type: 'listDir',
    data: { path: '.' }
  })
})

// 案例 3：定时任务 Worker
let worker3 = null
const timerResult = document.getElementById('timer-result')
const timerStatus = document.getElementById('timer-status')
const startTimerBtn = document.getElementById('start-timer')
const stopTimerBtn = document.getElementById('stop-timer')

startTimerBtn.addEventListener('click', () => {
  if (worker3) {
    worker3.terminate()
  }

  const interval = parseInt(document.getElementById('timer-interval').value) || 1000
  
  timerResult.textContent = '定时器启动中...'
  timerResult.classList.remove('empty')
  timerStatus.textContent = '运行中'
  timerStatus.className = 'status running'
  startTimerBtn.disabled = true
  stopTimerBtn.disabled = false

  // 创建 Worker
  worker3 = new Worker('worker3.js')

  // 监听 Worker 消息
  worker3.onmessage = (event) => {
    const { type, data } = event.data
    
    if (type === 'timerUpdate') {
      timerResult.textContent = `计数器: ${data.counter}\n` +
        `时间: ${data.timestamp}`
    } else if (type === 'timerStarted') {
      timerResult.textContent = `定时器已启动，间隔: ${data.interval}ms`
    } else if (type === 'timerStopped') {
      timerResult.textContent = `定时器已停止\n最终计数: ${data.finalCount}`
      timerStatus.textContent = '已停止'
      timerStatus.className = 'status stopped'
      startTimerBtn.disabled = false
      stopTimerBtn.disabled = true
      worker3.terminate()
      worker3 = null
    }
  }

  worker3.onerror = (error) => {
    timerResult.textContent = `错误: ${error.message}`
    timerStatus.textContent = '错误'
    timerStatus.className = 'status stopped'
    startTimerBtn.disabled = false
    stopTimerBtn.disabled = true
  }

  // 启动定时器
  worker3.postMessage({
    type: 'startTimer',
    data: { interval }
  })
})

stopTimerBtn.addEventListener('click', () => {
  if (worker3) {
    worker3.postMessage({
      type: 'stopTimer'
    })
  }
})

