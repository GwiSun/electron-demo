// 案例 3：全局启用沙盒演示
// 即使窗口设置了 sandbox: false，也会被 app.enableSandbox() 强制覆盖

const statusEl = document.getElementById('status')
const processInfoEl = document.getElementById('processInfo')

// 页面加载时获取沙盒状态
window.addEventListener('DOMContentLoaded', async () => {
  try {
    // 获取沙盒状态
    const status = await window.electronAPI.getSandboxStatus()
    statusEl.innerHTML = `
      <strong>沙盒状态：</strong><br>
      沙盒化：${status.sandboxed ? '✅ 是' : '❌ 否'}<br>
      Node.js 集成：${status.nodeIntegration ? '✅ 是' : '❌ 否'}<br>
      上下文隔离：${status.contextIsolation ? '✅ 是' : '❌ 否'}<br>
      <em>${status.message}</em>
    `
    
    // 获取进程信息
    const processInfo = window.electronAPI.getProcessInfo()
    processInfoEl.innerHTML = `
      <strong>进程信息：</strong><br>
      平台：${processInfo.platform}<br>
      Electron 版本：${processInfo.versions.electron}<br>
      沙盒化：${processInfo.sandboxed ? '✅ 是' : '❌ 否'}
    `
  } catch (error) {
    console.error('获取状态失败:', error)
  }
})

