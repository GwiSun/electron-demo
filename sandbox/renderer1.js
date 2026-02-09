// 案例 1：默认沙盒演示
// 在沙盒环境下，渲染进程无法直接使用 Node.js API

const statusEl = document.getElementById('status')
const processInfoEl = document.getElementById('processInfo')
const filePathInput = document.getElementById('filePath')
const readBtn = document.getElementById('readBtn')
const resultEl = document.getElementById('result')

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

// 尝试直接使用 Node.js API（会失败）
function tryDirectNodeAPI() {
    try {
        // 在沙盒环境下，这些会失败
        // const fs = require('fs')  // ❌ require is not defined
        // const path = require('path')  // ❌ require is not defined
        alert('在沙盒环境下，无法直接使用 require() 加载 Node.js 模块')
    } catch (error) {
        console.error('直接使用 Node.js API 失败:', error)
    }
}

// 读取文件（通过 IPC）
readBtn.addEventListener('click', async () => {
    const filePath = filePathInput.value.trim()
    if (!filePath) {
        resultEl.textContent = '请输入文件路径'
        resultEl.style.color = '#d1242f'
        return
    }

    resultEl.textContent = '读取中...'
    resultEl.style.color = '#656d76'

    try {
        const result = await window.electronAPI.readFile(filePath)
        if (result.success) {
            resultEl.textContent = `文件内容：\n${result.content}`
            resultEl.style.color = '#1a7f37'
        } else {
            resultEl.textContent = `读取失败：${result.error}`
            resultEl.style.color = '#d1242f'
        }
    } catch (error) {
        resultEl.textContent = `错误：${error.message}`
        resultEl.style.color = '#d1242f'
    }
})

// 演示：尝试直接使用 require（会失败）
document.getElementById('tryRequire').addEventListener('click', tryDirectNodeAPI)

