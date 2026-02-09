const btn = document.getElementById('btn')
const filePathEl = document.getElementById('filePath')

btn.addEventListener('click', async () => {
  const filePath = await window.electronAPI.openFile()
  filePathEl.textContent = filePath || '（未选择）'
})
