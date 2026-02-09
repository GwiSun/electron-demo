// 案例 4：沙盒环境下的 Preload 脚本演示

const modulesEl = document.getElementById('modules')
const globalsEl = document.getElementById('globals')
const ipcTestEl = document.getElementById('ipcTest')
const countEl = document.getElementById('count')
const timerDisplayEl = document.getElementById('timerDisplay')
const urlEl = document.getElementById('url')
const bufferEl = document.getElementById('buffer')

let timerId = null

// 页面加载时初始化
window.addEventListener('DOMContentLoaded', async () => {
    try {
        // 获取可用模块信息
        const modulesInfo = await window.electronAPI.getAvailableModules()
        const moduleCheck = window.electronAPI.getModuleCheck()

        // 显示可用模块
        modulesEl.innerHTML = `
      <strong>✅ 可用模块：</strong><br>
      ${modulesInfo.available.map(m => `• ${m}`).join('<br>')}
      <br><br>
      <strong>❌ 不可用模块：</strong><br>
      ${modulesInfo.unavailable.map(m => `• ${m}`).join('<br>')}
    `

        // 显示全局对象
        globalsEl.innerHTML = `
      <strong>✅ 可用全局对象：</strong><br>
      ${modulesInfo.globalObjects.map(g => `• ${g}`).join('<br>')}
    `

        // 显示模块检查结果
        const checkResult = window.electronAPI.getModuleCheck()
        console.log('模块检查结果:', checkResult)

    } catch (error) {
        console.error('初始化失败:', error)
    }
})

// IPC 通信测试
document.getElementById('ipcBtn').addEventListener('click', async () => {
    const message = document.getElementById('ipcMessage').value || 'Hello from renderer!'
    ipcTestEl.textContent = '发送中...'

    try {
        const result = await window.electronAPI.testIPC(message)
        ipcTestEl.innerHTML = `
      <strong>✅ 成功：</strong><br>
      发送：${result.received}<br>
      回复：${result.reply}<br>
      时间：${result.timestamp}
    `
    } catch (error) {
        ipcTestEl.textContent = `❌ 错误：${error.message}`
    }
})

// 计数器演示（使用 EventEmitter）
const counter = window.electronAPI.getCounter()
counter.on('change', (count) => {
    countEl.textContent = count
})

document.getElementById('increment').addEventListener('click', () => {
    counter.increment()
})

document.getElementById('decrement').addEventListener('click', () => {
    counter.decrement()
})

// 定时器演示（使用 timers）
document.getElementById('startTimer').addEventListener('click', () => {
    if (timerId) {
        window.electronAPI.clearTimer(timerId)
    }

    let seconds = 0
    timerDisplayEl.textContent = '0 秒'

    timerId = window.electronAPI.createTimer(() => {
        seconds++
        timerDisplayEl.textContent = `${seconds} 秒`
    }, 1000)
})

document.getElementById('stopTimer').addEventListener('click', () => {
    if (timerId) {
        window.electronAPI.clearTimer(timerId)
        timerId = null
        timerDisplayEl.textContent = '已停止'
    }
})

// URL 解析演示
document.getElementById('parseUrl').addEventListener('click', () => {
    const urlString = document.getElementById('urlInput').value || 'https://www.electronjs.org/docs/latest/tutorial/sandbox'
    const result = window.electronAPI.parseURL(urlString)

    if (result.error) {
        urlEl.innerHTML = `<strong>❌ 错误：</strong>${result.error}`
    } else {
        urlEl.innerHTML = `
      <strong>✅ 解析结果：</strong><br>
      href: ${result.href}<br>
      protocol: ${result.protocol}<br>
      host: ${result.host}<br>
      pathname: ${result.pathname}<br>
      search: ${result.search || '(无)'}
    `
    }
})

// Buffer 演示
document.getElementById('createBuffer').addEventListener('click', () => {
    const text = document.getElementById('bufferInput').value || 'Hello, Electron Sandbox!'
    const base64 = window.electronAPI.createBuffer(text)

    if (base64) {
        bufferEl.innerHTML = `
      <strong>✅ Buffer 创建成功：</strong><br>
      原文：${text}<br>
      Base64：${base64}
    `
    } else {
        bufferEl.textContent = '❌ Buffer 不可用'
    }
})

