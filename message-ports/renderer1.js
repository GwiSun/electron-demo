const logEl = document.getElementById('log')
const sendBtn = document.getElementById('send')

function log(msg) {
  logEl.textContent += new Date().toLocaleTimeString() + ' ' + msg + '\n'
}

window.electronAPI.onMessage((data) => {
  log('收到主进程回复: ' + JSON.stringify(data))
})

sendBtn.addEventListener('click', () => {
  const payload = { answer: 42, time: Date.now() }
  window.electronAPI.postMessage(payload)
  log('已发送: ' + JSON.stringify(payload))
})

log('已把 port1 发给主进程，可点击按钮发送消息。')
