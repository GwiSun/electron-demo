// 案例 2：禁用沙盒演示
// 即使禁用了沙盒，渲染进程仍然没有 Node.js 环境（除非同时设置 nodeIntegration: true）

const statusEl = document.getElementById('status')
const processInfoEl = document.getElementById('processInfo')
const warningEl = document.getElementById('warning')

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

// 尝试直接使用 Node.js API（仍然会失败，因为没有 nodeIntegration）
function tryDirectNodeAPI() {
    try {
        // 即使禁用了沙盒，如果没有 nodeIntegration，仍然无法使用 require
        // const fs = require('fs')  // ❌ require is not defined
        alert('即使禁用了沙盒，如果没有 nodeIntegration，仍然无法直接使用 require()')
    } catch (error) {
        console.error('直接使用 Node.js API 失败:', error)
    }
}

// 演示：尝试直接使用 require（会失败）
document.getElementById('tryRequire').addEventListener('click', tryDirectNodeAPI)

