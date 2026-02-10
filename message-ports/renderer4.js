const logEl = document.getElementById('log')
const btn = document.getElementById('btn')
const elementInput = document.getElementById('element')
const countInput = document.getElementById('count')

function log(msg) {
  logEl.textContent += new Date().toLocaleTimeString() + ' ' + msg + '\n'
}

btn.addEventListener('click', () => {
  const element = Number(elementInput.value) || 42
  const count = Number(countInput.value) || 10
  logEl.textContent = ''

  const { port1, port2 } = new MessageChannel()
  port1.onmessage = (e) => {
    log('收到: ' + e.data)
  }
  port1.onclose = () => {
    log('流结束')
  }
  window.electronAPI.sendStreamPort('give-me-a-stream', { element, count }, port2)
  log('已发送请求，等待主进程流式回复...')
})
