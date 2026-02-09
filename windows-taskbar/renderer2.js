const logArea = document.getElementById('logArea')

function addLog(message) {
  const time = new Date().toLocaleTimeString()
  const logEntry = document.createElement('div')
  logEntry.className = 'log-entry'
  logEntry.textContent = `[${time}] ${message}`
  logArea.appendChild(logEntry)
  logArea.scrollTop = logArea.scrollHeight
}

// 监听缩略图工具栏按钮点击
window.electronAPI.onThumbnailButtonClick((action) => {
  switch (action) {
    case 'play':
      addLog('▶️ 播放按钮被点击')
      break
    case 'pause':
      addLog('⏸️ 暂停按钮被点击')
      break
    case 'stop':
      addLog('⏹️ 停止按钮被点击')
      break
  }
})

addLog('✅ 缩略图工具栏已设置')
addLog('💡 将鼠标悬停在任务栏图标上可以看到按钮')
