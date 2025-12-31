// 处理拖放事件
document.addEventListener('DOMContentLoaded', () => {
  // 文件 1
  const drag1 = document.getElementById('drag1')
  drag1.ondragstart = (event) => {
    event.preventDefault()
    window.electronAPI.startDrag('test-file-1.txt')
  }

  // 文件 2
  const drag2 = document.getElementById('drag2')
  drag2.ondragstart = (event) => {
    event.preventDefault()
    window.electronAPI.startDrag('test-file-2.txt')
  }

  // 文件 3
  const drag3 = document.getElementById('drag3')
  drag3.ondragstart = (event) => {
    event.preventDefault()
    window.electronAPI.startDrag('test-document.md')
  }

  // 显示拖放状态
  const statusDiv = document.getElementById('drag-status')
  
  // 监听拖拽开始
  document.querySelectorAll('.drag-item').forEach(item => {
    item.addEventListener('dragstart', () => {
      statusDiv.textContent = '正在拖放...'
      statusDiv.style.color = '#667eea'
    })
  })
})


