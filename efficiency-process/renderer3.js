const triggerBtn = document.getElementById('triggerBtn')
const restartBtn = document.getElementById('restartBtn')
const logArea = document.getElementById('logArea')
const statusText = document.getElementById('statusText')
const crashCountText = document.getElementById('crashCountText')

let crashCount = 0

function addLog(message, type = 'info') {
  const time = new Date().toLocaleTimeString()
  const logEntry = document.createElement('div')
  logEntry.className = `log-entry ${type}`
  logEntry.textContent = `[${time}] ${message}`
  logArea.appendChild(logEntry)
  logArea.scrollTop = logArea.scrollHeight
}

// 监听效率进程消息
window.electronAPI.onUtilityMessage((message) => {
  if (message.type === 'crash-warning') {
    addLog(`⚠️ ${message.message} (崩溃次数: ${message.count})`, 'warning')
  } else if (message.type === 'operation-result') {
    addLog(`✅ ${message.message}`, 'success')
  } else if (message.type === 'ready') {
    addLog(message.message, 'success')
    statusText.textContent = '运行中'
    statusText.style.color = '#4CAF50'
  }
})

// 监听效率进程退出
window.electronAPI.onUtilityExit((code) => {
  if (code !== 0) {
    crashCount++
    crashCountText.textContent = crashCount
    addLog(`❌ 效率进程崩溃，退出码: ${code}`, 'error')
    addLog('💡 主进程仍然运行，窗口可以正常操作', 'info')
    statusText.textContent = '已崩溃'
    statusText.style.color = '#dc3545'
  } else {
    addLog(`效率进程正常退出，退出码: ${code}`, 'info')
    statusText.textContent = '已停止'
    statusText.style.color = '#6c757d'
  }
})

// 监听效率进程崩溃
window.electronAPI.onUtilityCrashed((code) => {
  addLog('💥 效率进程崩溃！但主进程不受影响', 'error')
})

// 监听效率进程启动
window.electronAPI.onUtilitySpawn(() => {
  addLog('✅ 效率进程已启动', 'success')
  statusText.textContent = '运行中'
  statusText.style.color = '#4CAF50'
})

// 触发崩溃
triggerBtn.addEventListener('click', () => {
  addLog('触发效率进程崩溃...', 'warning')
  window.electronAPI.triggerCrash()
})

// 重启效率进程
restartBtn.addEventListener('click', () => {
  addLog('正在重启效率进程...', 'info')
  window.electronAPI.restartUtility()
})

// 初始化
addLog('等待效率进程启动...', 'info')
