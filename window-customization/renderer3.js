// 演示不同区域的拖拽行为
const draggableArea = document.getElementById('draggableArea')
const nonDraggableArea = document.getElementById('nonDraggableArea')
const infoText = document.getElementById('infoText')

draggableArea.addEventListener('mouseenter', () => {
  infoText.textContent = '✅ 这个区域可以拖拽窗口（app-region: drag）'
  infoText.style.color = '#4CAF50'
})

nonDraggableArea.addEventListener('mouseenter', () => {
  infoText.textContent = '❌ 这个区域不能拖拽窗口（app-region: no-drag）'
  infoText.style.color = '#F44336'
})

// 重置提示
document.addEventListener('mouseleave', (e) => {
  if (e.target === draggableArea || e.target === nonDraggableArea) {
    infoText.textContent = '💡 将鼠标移到不同区域查看拖拽行为'
    infoText.style.color = '#666'
  }
})
