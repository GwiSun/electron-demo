// Worker 窗口：收到数字后 ×2 并 postMessage 回去
window.electronAPI.onMessage((data) => {
  const result = data * 2
  window.electronAPI.postMessage(result)
})
