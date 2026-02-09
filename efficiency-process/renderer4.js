const messageInput = document.getElementById('messageInput')
const sendBtn = document.getElementById('sendBtn')
const logArea = document.getElementById('logArea')
const statusText = document.getElementById('statusText')

function addLog(message, type = 'info') {
  const time = new Date().toLocaleTimeString()
  const logEntry = document.createElement('div')
  logEntry.className = `log-entry ${type}`
  logEntry.textContent = `[${time}] ${message}`
  logArea.appendChild(logEntry)
  logArea.scrollTop = logArea.scrollHeight
}

// 监听效率进程消息（通过 MessagePort 直接通信）
window.electronAPI.onUtilityMessage((message) => {
  if (message.type === 'ready') {
    addLog(message.message, 'success')
    statusText.textContent = '就绪'
    statusText.style.color = '#4CAF50'
  } else if (message.type === 'response') {
    addLog(`收到回复: ${message.data}`, 'success')
    addLog(`进程 ID: ${message.pid}`, 'info')
  }
})

// 监听效率进程退出
window.electronAPI.onUtilityExit((code) => {
  addLog(`效率进程已退出，退出码: ${code}`, 'warning')
  statusText.textContent = '已停止'
  statusText.style.color = '#dc3545'
})

// 发送消息
sendBtn.addEventListener('click', () => {
  const message = messageInput.value.trim()
  if (!message) {
    addLog('请输入消息', 'warning')
    return
  }
  
  const data = {
    type: 'message',
    message: message,
    timestamp: new Date().toISOString()
  }
  
  window.electronAPI.sendToUtility(data)
  addLog(`发送消息: ${message}`, 'info')
  messageInput.value = ''
})

// 回车发送
messageInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    sendBtn.click()
  }
})

// 初始化
addLog('等待效率进程启动和消息端口建立...', 'info')
