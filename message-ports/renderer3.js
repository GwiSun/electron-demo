const logEl = document.getElementById('log')
const sendBtn = document.getElementById('send')
const numInput = document.getElementById('num')

function log(msg) {
  logEl.textContent += new Date().toLocaleTimeString() + ' ' + msg + '\n'
}

window.electronAPI.requestWorkerChannel()
window.electronAPI.onMessage((data) => {
  log('Worker 结果: ' + data)
})
log('已连接 Worker')

sendBtn.addEventListener('click', () => {
  const n = Number(numInput.value) || 0
  window.electronAPI.postMessage(n)
  log('已发送: ' + n)
})
