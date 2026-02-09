const minimizeBtn = document.getElementById('minimizeBtn')
const maximizeBtn = document.getElementById('maximizeBtn')
const closeBtn = document.getElementById('closeBtn')

// 窗口控制按钮
minimizeBtn.addEventListener('click', () => {
  window.electronAPI.minimizeWindow()
})

maximizeBtn.addEventListener('click', () => {
  window.electronAPI.maximizeWindow()
})

closeBtn.addEventListener('click', () => {
  window.electronAPI.closeWindow()
})

// 监听窗口最大化状态
window.electronAPI.onWindowMaximized((isMaximized) => {
  if (isMaximized) {
    maximizeBtn.textContent = '🗗 还原'
  } else {
    maximizeBtn.textContent = '🗖 最大化'
  }
})
