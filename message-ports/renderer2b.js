const logEl = document.getElementById('log')
const sendBtn = document.getElementById('send')

function log(msg) {
  logEl.textContent += new Date().toLocaleTimeString() + ' ' + msg + '\n'
}

window.electronAPI.onMessage((data) => {
  log('来自 A: ' + JSON.stringify(data))
  window.electronAPI.postMessage({ from: 'B', reply: 'ok', to: data.from })
})
log('已连接，可与窗口 A 通信')

sendBtn.addEventListener('click', () => {
  const msg = { from: 'B', value: Date.now() }
  window.electronAPI.postMessage(msg)
  log('已发送: ' + JSON.stringify(msg))
})
