const startBtn = document.getElementById('startBtn')
const stopBtn = document.getElementById('stopBtn')
const statusText = document.getElementById('statusText')
let flashInterval = null

startBtn.addEventListener('click', () => {
  window.electronAPI.flashFrame(true)
  statusText.textContent = '闪烁中...'
  statusText.style.color = '#4a90e2'
  startBtn.disabled = true
  stopBtn.disabled = false
})

stopBtn.addEventListener('click', () => {
  window.electronAPI.flashFrame(false)
  statusText.textContent = '已停止'
  statusText.style.color = '#666'
  startBtn.disabled = false
  stopBtn.disabled = true
})

// 初始化
stopBtn.disabled = true
