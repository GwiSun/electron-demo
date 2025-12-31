// Worker 2 - 使用 Node.js 功能（文件操作）
console.log('Worker 2 启动 - 可以使用 Node.js API')

const fs = require('fs')
const path = require('path')

// 监听主线程发送的消息
self.onmessage = function(event) {
  console.log('Worker 2 收到消息:', event.data)
  
  const { type, data } = event.data
  
  if (type === 'readFile') {
    // 在 Worker 中读取文件
    try {
      const filePath = data.path
      const content = fs.readFileSync(filePath, 'utf-8')
      
      self.postMessage({
        type: 'fileContent',
        data: {
          path: filePath,
          content: content.substring(0, 1000), // 只返回前1000个字符
          size: content.length
        }
      })
    } catch (error) {
      self.postMessage({
        type: 'error',
        data: error.message
      })
    }
  } else if (type === 'listDir') {
    // 在 Worker 中列出目录
    try {
      const dirPath = data.path
      const files = fs.readdirSync(dirPath)
      
      self.postMessage({
        type: 'dirList',
        data: {
          path: dirPath,
          files: files.slice(0, 20) // 只返回前20个文件
        }
      })
    } catch (error) {
      self.postMessage({
        type: 'error',
        data: error.message
      })
    }
  }
}

