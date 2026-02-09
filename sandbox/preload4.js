const { contextBridge, ipcRenderer } = require('electron')
const { EventEmitter } = require('events')
const { setTimeout, setInterval, clearTimeout, clearInterval } = require('timers')
const { URL } = require('url')

// 案例 4：沙盒环境下的 Preload 脚本演示
// 展示在沙盒环境下可用的有限 Node.js API

// 演示可用的模块
const availableModules = {
    // electron 模块（部分）
    electron: {
        contextBridge: typeof contextBridge !== 'undefined',
        ipcRenderer: typeof ipcRenderer !== 'undefined'
    },
    // events 模块
    events: typeof EventEmitter !== 'undefined',
    // timers 模块
    timers: {
        setTimeout: typeof setTimeout !== 'undefined',
        setInterval: typeof setInterval !== 'undefined',
        clearTimeout: typeof clearTimeout !== 'undefined',
        clearInterval: typeof clearInterval !== 'undefined'
    },
    // url 模块
    url: typeof URL !== 'undefined'
}

// 演示可用的全局对象
const availableGlobals = {
    Buffer: typeof Buffer !== 'undefined',
    process: typeof process !== 'undefined',
    clearImmediate: typeof clearImmediate !== 'undefined',
    setImmediate: typeof setImmediate !== 'undefined'
}

// 使用 EventEmitter 创建一个简单的计数器
class Counter extends EventEmitter {
    constructor() {
        super()
        this.count = 0
    }

    increment() {
        this.count++
        this.emit('change', this.count)
    }

    decrement() {
        this.count--
        this.emit('change', this.count)
    }
}

const counter = new Counter()

// 使用 contextBridge 安全地暴露 API
contextBridge.exposeInMainWorld('electronAPI', {
    // 获取可用模块信息
    getAvailableModules: () => ipcRenderer.invoke('get-available-modules'),

    // 获取模块检查结果
    getModuleCheck: () => ({
        modules: availableModules,
        globals: availableGlobals
    }),

    // 测试 IPC 通信
    testIPC: (message) => ipcRenderer.invoke('test-ipc', message),

    // 演示 EventEmitter
    getCounter: () => {
        return {
            getCount: () => counter.count,
            increment: () => counter.increment(),
            decrement: () => counter.decrement(),
            on: (event, callback) => counter.on(event, callback),
            off: (event, callback) => counter.off(event, callback)
        }
    },

    // 演示 timers
    createTimer: (callback, delay) => {
        return setTimeout(callback, delay)
    },

    clearTimer: (timerId) => {
        clearTimeout(timerId)
    },

    // 演示 URL
    parseURL: (urlString) => {
        try {
            const url = new URL(urlString)
            return {
                href: url.href,
                protocol: url.protocol,
                host: url.host,
                pathname: url.pathname,
                search: url.search
            }
        } catch (error) {
            return { error: error.message }
        }
    },

    // 演示 Buffer
    createBuffer: (data) => {
        if (typeof Buffer !== 'undefined') {
            return Buffer.from(data).toString('base64')
        }
        return null
    },

    // 获取 process 信息
    getProcessInfo: () => {
        return {
            platform: process.platform,
            versions: process.versions,
            sandboxed: process.sandboxed,
            pid: process.pid
        }
    }
})

