const statusButtons = document.querySelectorAll('.status-btn')
const clearBtn = document.getElementById('clearBtn')
const currentStatus = document.getElementById('currentStatus')

function updateStatus(status, description) {
  currentStatus.textContent = description || status
  statusButtons.forEach(btn => {
    if (btn.dataset.status === status) {
      btn.style.opacity = '1'
      btn.style.transform = 'scale(1.1)'
    } else {
      btn.style.opacity = '0.6'
      btn.style.transform = 'scale(1)'
    }
  })
}

statusButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const status = btn.dataset.status
    const description = btn.dataset.description
    window.electronAPI.setOverlay(status, description)
    updateStatus(status, description)
  })
})

clearBtn.addEventListener('click', () => {
  window.electronAPI.clearOverlay()
  currentStatus.textContent = '无'
  statusButtons.forEach(btn => {
    btn.style.opacity = '0.6'
    btn.style.transform = 'scale(1)'
  })
})

// 初始化
updateStatus('online', '在线')
