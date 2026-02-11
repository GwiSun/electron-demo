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

  window.electronAPI.requestStream(
    { element, count },
    (data) => log('收到: ' + data),
    () => log('流结束')
  )
  log('已发送请求，等待主进程流式回复...')
})
