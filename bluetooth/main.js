const { app, BrowserWindow, ipcMain } = require('electron/main')
const path = require('node:path')

let bluetoothPinCallback
let selectBluetoothCallback

function createWindow () {
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  })

  mainWindow.webContents.on('select-bluetooth-device', (event, deviceList, callback) => {
    event.preventDefault()
    selectBluetoothCallback = callback
    
    // 添加调试日志，查看扫描到的设备
    console.log('扫描到的蓝牙设备列表:', deviceList.map(d => ({
      deviceId: d.deviceId,
      deviceName: d.deviceName
    })))
    console.log('设备列表长度:', deviceList.length)
    
    // 优先查找名为 'test' 的设备
    const result = deviceList.find((device) => {
      return device.deviceName === 'test'
    })
    
    if (result) {
      // 如果找到 'test' 设备，直接选择
      console.log('找到 test 设备，选择:', result.deviceId)
      callback(result.deviceId)
      selectBluetoothCallback = null // 清除回调，避免重复调用
    } else if (deviceList.length > 0) {
      // 如果没找到 'test'，但列表中有其他设备，选择第一个设备
      console.log('未找到 test 设备，选择第一个设备:', deviceList[0].deviceName, deviceList[0].deviceId)
      callback(deviceList[0].deviceId)
      selectBluetoothCallback = null // 清除回调，避免重复调用
    } else {
      // 如果列表为空，输出日志
      console.log('设备列表为空，继续等待扫描...')
    }
    // 如果列表为空，不调用 callback，让浏览器继续扫描
    // 这样给设备更多时间出现，浏览器会自己处理超时
  })

  ipcMain.on('cancel-bluetooth-request', (event) => {
    if (selectBluetoothCallback) {
      selectBluetoothCallback('')
      selectBluetoothCallback = null
    }
  })

  // Listen for a message from the renderer to get the response for the Bluetooth pairing.
  ipcMain.on('bluetooth-pairing-response', (event, response) => {
    bluetoothPinCallback(response)
  })

  mainWindow.webContents.session.setBluetoothPairingHandler((details, callback) => {
    bluetoothPinCallback = callback
    // Send a message to the renderer to prompt the user to confirm the pairing.
    mainWindow.webContents.send('bluetooth-pairing-request', details)
  })

  mainWindow.loadFile('index.html')
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit()
})