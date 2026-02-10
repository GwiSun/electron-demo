const logEl = document.getElementById('log')
const sendBtn = document.getElementById('send')

function log(msg) {
  logEl.textContent += new Date().toLocaleTimeString() + ' ' + msg + '\n'
}

window.electronAPI.onMessage((data) => {
  log('来自 B: ' + JSON.stringify(data))
})
log('已连接，可与窗口 B 通信')

sendBtn.addEventListener('click', () => {
  const msg = { from: 'A', value: Date.now() }
  window.electronAPI.postMessage(msg)
  log('已发送: ' + JSON.stringify(msg))
})
