// 监听缩略图工具栏按钮点击
window.electronAPI.onThumbnailButtonClick((action) => {
  addLog(`🎛️ 缩略图工具栏: ${action === 'play' ? '▶️ 播放' : '⏸️ 暂停'}`)
})

// 叠加图标控制
document.querySelectorAll('.overlay-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const status = btn.dataset.status
    const description = btn.dataset.description
    window.electronAPI.setOverlay(status, description)
    addLog(`🔔 设置叠加图标: ${description}`)
  })
})

document.getElementById('clearOverlay').addEventListener('click', () => {
  window.electronAPI.clearOverlay()
  addLog('🔔 清除叠加图标')
})

// 闪烁框控制
document.getElementById('startFlash').addEventListener('click', () => {
  window.electronAPI.flashFrame(true)
  addLog('💫 开始闪烁任务栏按钮')
})

document.getElementById('stopFlash').addEventListener('click', () => {
  window.electronAPI.flashFrame(false)
  addLog('💫 停止闪烁任务栏按钮')
})

function addLog(message) {
  const logArea = document.getElementById('logArea')
  const time = new Date().toLocaleTimeString()
  const logEntry = document.createElement('div')
  logEntry.className = 'log-entry'
  logEntry.textContent = `[${time}] ${message}`
  logArea.appendChild(logEntry)
  logArea.scrollTop = logArea.scrollHeight
}

addLog('✅ 所有任务栏自定义功能已启用')
addLog('💡 提示：右键点击任务栏图标查看 JumpList')
addLog('💡 提示：悬停任务栏图标查看缩略图工具栏')
