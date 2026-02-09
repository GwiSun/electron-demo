const messageArea = document.getElementById('messageArea')
const sendBtn = document.getElementById('sendBtn')
const restartBtn = document.getElementById('restartBtn')
const statusText = document.getElementById('statusText')

function addMessage(message, type = 'info') {
  const time = new Date().toLocaleTimeString()
  const messageDiv = document.createElement('div')
  messageDiv.className = `message ${type}`
  messageDiv.textContent = `[${time}] ${message}`
  messageArea.appendChild(messageDiv)
  messageArea.scrollTop = messageArea.scrollHeight
}

// 监听效率进程消息
window.electronAPI.onUtilityMessage((message) => {
  addMessage(`收到消息: ${JSON.stringify(message)}`, 'success')
})

// 监听效率进程退出
window.electronAPI.onUtilityExit((code) => {
  addMessage(`效率进程已退出，退出码: ${code}`, 'warning')
  statusText.textContent = '已停止'
  statusText.style.color = '#dc3545'
})

// 监听效率进程启动
window.electronAPI.onUtilitySpawn(() => {
  addMessage('效率进程已启动', 'success')
  statusText.textContent = '运行中'
  statusText.style.color = '#4CAF50'
})

// 发送消息
sendBtn.addEventListener('click', () => {
  const message = {
    type: 'greeting',
    data: 'Hello from renderer!'
  }
  window.electronAPI.sendToUtility(message)
  addMessage(`发送消息: ${JSON.stringify(message)}`, 'info')
})

// 重启效率进程
restartBtn.addEventListener('click', () => {
  window.electronAPI.restartUtility()
  addMessage('正在重启效率进程...', 'info')
})

// 初始化
addMessage('等待效率进程启动...', 'info')
