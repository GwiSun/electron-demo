const urlInput = document.getElementById('urlInput')
const backBtn = document.getElementById('backBtn')
const forwardBtn = document.getElementById('forwardBtn')
const statusText = document.getElementById('statusText')
const titleText = document.getElementById('titleText')
const urlText = document.getElementById('urlText')
const loadingIndicator = document.getElementById('loadingIndicator')

// 加载 URL
function loadURL() {
  const url = urlInput.value.trim()
  if (url) {
    // 确保 URL 有协议
    const fullUrl = url.startsWith('http://') || url.startsWith('https://') 
      ? url 
      : 'https://' + url
    window.electronAPI.loadURL(fullUrl)
    statusText.textContent = '加载中...'
    loadingIndicator.classList.add('active')
  }
}

// 后退
function goBack() {
  window.electronAPI.goBack()
}

// 前进
function goForward() {
  window.electronAPI.goForward()
}

// 刷新
function reload() {
  window.electronAPI.reload()
  statusText.textContent = '刷新中...'
  loadingIndicator.classList.add('active')
}

// 回车键加载
urlInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    loadURL()
  }
})

// 监听加载状态
window.electronAPI.onLoading((isLoading) => {
  if (isLoading) {
    statusText.textContent = '加载中...'
    loadingIndicator.classList.add('active')
  } else {
    statusText.textContent = '加载完成'
    loadingIndicator.classList.remove('active')
  }
})

// 监听标题变化
window.electronAPI.onTitle((title) => {
  titleText.textContent = title || '-'
})

// 监听 URL 变化
window.electronAPI.onURL((url) => {
  urlText.textContent = url || '-'
  urlInput.value = url || ''
})

// 初始化
loadURL()
