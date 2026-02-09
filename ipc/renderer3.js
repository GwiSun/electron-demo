const counterEl = document.getElementById('counter')

window.electronAPI.onUpdateCounter((value) => {
  const oldValue = Number(counterEl.textContent)
  const newValue = oldValue + value
  counterEl.textContent = newValue
  window.electronAPI.counterValue(newValue)
})
