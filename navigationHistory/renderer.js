// 获取 DOM 元素
const backBtn = document.getElementById('backBtn')
const forwardBtn = document.getElementById('forwardBtn')
const urlInput = document.getElementById('urlInput')
const goBtn = document.getElementById('goBtn')
const historyBtn = document.getElementById('historyBtn')
const historyPanel = document.getElementById('historyPanel')
const currentIndexSpan = document.getElementById('currentIndex')
const historyList = document.getElementById('historyList')

// 更新按钮状态
async function updateButtons() {
  const canGoBack = await window.electronAPI.canGoBack()
  const canGoForward = await window.electronAPI.canGoForward()
  
  backBtn.disabled = !canGoBack
  forwardBtn.disabled = !canGoForward
}

// 更新 URL 显示
async function updateURL() {
  const url = await window.electronAPI.getCurrentURL()
  urlInput.value = url || ''
}

// 更新历史记录显示
async function updateHistory() {
  const history = await window.electronAPI.getHistory()
  const activeIndex = await window.electronAPI.getActiveIndex()
  
  currentIndexSpan.textContent = activeIndex
  
  // 显示历史记录列表
  historyList.innerHTML = ''
  history.forEach((entry, index) => {
    const li = document.createElement('li')
    li.className = index === activeIndex ? 'active' : ''
    li.innerHTML = `
      <span class="index">${index}</span>
      <span class="title">${entry.title || '无标题'}</span>
      <span class="url">${entry.url}</span>
      <button class="go-btn" data-index="${index}">跳转</button>
    `
    
    // 点击跳转到该历史记录
    li.querySelector('.go-btn').addEventListener('click', () => {
      window.electronAPI.goToIndex(index)
    })
    
    historyList.appendChild(li)
  })
}

// 处理 URL 输入
function transformURL(url) {
  if (!url) return ''
  
  // 如果没有协议，添加 https://
  if (!url.startsWith('http://') && !url.startsWith('https://') && !url.startsWith('file://')) {
    return 'https://' + url
  }
  return url
}

// 导航到 URL
async function navigate(url) {
  const transformedURL = transformURL(url)
  if (transformedURL) {
    await window.electronAPI.loadURL(transformedURL)
  }
}

// 事件监听
backBtn.addEventListener('click', async () => {
  await window.electronAPI.goBack()
})

forwardBtn.addEventListener('click', async () => {
  await window.electronAPI.goForward()
})

goBtn.addEventListener('click', () => {
  navigate(urlInput.value)
})

urlInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    navigate(urlInput.value)
  }
})

historyBtn.addEventListener('click', () => {
  const isShowing = historyPanel.classList.contains('show')
  if (isShowing) {
    historyPanel.classList.remove('show')
  } else {
    historyPanel.classList.add('show')
    updateHistory()
  }
})

// 监听导航更新
window.electronAPI.onNavigationUpdate(() => {
  updateButtons()
  updateURL()
  updateHistory()
})

// 初始化
updateButtons()
updateURL()
updateHistory()

