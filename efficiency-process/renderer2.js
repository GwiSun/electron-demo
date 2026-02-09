const taskSelect = document.getElementById('taskSelect')
const valueInput = document.getElementById('valueInput')
const startBtn = document.getElementById('startBtn')
const logArea = document.getElementById('logArea')
const statusText = document.getElementById('statusText')
const progressBar = document.getElementById('progressBar')

let taskIdCounter = 0

function addLog(message, type = 'info') {
  const time = new Date().toLocaleTimeString()
  const logEntry = document.createElement('div')
  logEntry.className = `log-entry ${type}`
  logEntry.textContent = `[${time}] ${message}`
  logArea.appendChild(logEntry)
  logArea.scrollTop = logArea.scrollHeight
}

function updateProgress(percent) {
  progressBar.style.width = `${percent}%`
  progressBar.textContent = `${percent}%`
}

// 监听效率进程消息
window.electronAPI.onUtilityMessage((message) => {
  if (message.type === 'task-started') {
    addLog(`任务 ${message.taskId} 已开始`, 'info')
    updateProgress(50)
  } else if (message.type === 'task-completed') {
    addLog(`任务 ${message.taskId} 已完成`, 'success')
    addLog(`结果: ${JSON.stringify(message.result, null, 2)}`, 'success')
    updateProgress(100)
    setTimeout(() => updateProgress(0), 1000)
  } else if (message.type === 'ready') {
    addLog(message.message, 'success')
    statusText.textContent = '就绪'
    statusText.style.color = '#4CAF50'
  }
})

// 监听效率进程退出
window.electronAPI.onUtilityExit((code) => {
  addLog(`效率进程已退出，退出码: ${code}`, 'warning')
  statusText.textContent = '已停止'
  statusText.style.color = '#dc3545'
})

// 监听效率进程启动
window.electronAPI.onUtilitySpawn(() => {
  addLog('效率进程已启动', 'success')
  statusText.textContent = '运行中'
  statusText.style.color = '#4CAF50'
})

// 开始任务
startBtn.addEventListener('click', () => {
  const taskType = taskSelect.value
  const value = parseInt(valueInput.value) || 1000
  
  if (!taskType) {
    addLog('请选择任务类型', 'warning')
    return
  }
  
  const taskId = ++taskIdCounter
  const taskData = {
    taskId: taskId,
    taskType: taskType,
    value: value
  }
  
  addLog(`开始任务 ${taskId}: ${taskType} (值: ${value})`, 'info')
  updateProgress(10)
  
  window.electronAPI.startTask(taskData)
})

// 初始化
addLog('等待效率进程启动...', 'info')
