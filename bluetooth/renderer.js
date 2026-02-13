async function testIt() {
  const deviceNameElement = document.getElementById("device-name");
  try {
    // 显示扫描状态
    deviceNameElement.innerHTML = '正在扫描蓝牙设备...';
    console.log('开始扫描蓝牙设备...');
    
    // 检查浏览器是否支持 Web Bluetooth API
    if (!navigator.bluetooth) {
      throw new Error('浏览器不支持 Web Bluetooth API');
    }
    
  const device = await navigator.bluetooth.requestDevice({
    acceptAllDevices: true,
  });
    
    // 连接成功
    console.log('成功连接到设备:', device.name, device.id);
    deviceNameElement.innerHTML = device.name || `ID: ${device.id}`;
  } catch (error) {
    const isUserCancel = error.name === 'NotFoundError' && /cancelled|canceled/i.test(error.message);
    if (isUserCancel) {
      console.log('用户已取消选择蓝牙设备');
      deviceNameElement.innerHTML = '已取消选择设备';
      return;
    }
    console.log('蓝牙扫描错误:', error.name, error.message);

    if (error.name === 'NotFoundError') {
      deviceNameElement.innerHTML =
        '未找到蓝牙设备<br>' +
        '可能的原因：<br>' +
        '1. 手机蓝牙未开启或未设置为"可被发现"模式<br>' +
        '2. 设备距离太远<br>' +
        '3. 设备不支持 Web Bluetooth API<br>' +
        '4. 请查看控制台日志了解详细信息';
    } else if (error.name === 'SecurityError') {
      deviceNameElement.innerHTML = 
        '安全错误：请确保应用有蓝牙权限';
    } else {
      // 其他错误才输出日志
      deviceNameElement.innerHTML = 
        `错误: ${error.message}`;
      console.error('蓝牙连接错误:', error);
    }
  }
}

document.getElementById("clickme").addEventListener("click", testIt);

function cancelRequest() {
  window.electronAPI.cancelBluetoothRequest();
}

document.getElementById("cancel").addEventListener("click", cancelRequest);

window.electronAPI.bluetoothPairingRequest((event, details) => {
  const response = {};

  switch (details.pairingKind) {
    case "confirm": {
      response.confirmed = window.confirm(
        `Do you want to connect to device ${details.deviceId}?`
      );
      break;
    }
    case "confirmPin": {
      response.confirmed = window.confirm(
        `Does the pin ${details.pin} match the pin displayed on device ${details.deviceId}?`
      );
      break;
    }
    case "providePin": {
      const pin = window.prompt(
        `Please provide a pin for ${details.deviceId}.`
      );
      if (pin) {
        response.pin = pin;
        response.confirmed = true;
      } else {
        response.confirmed = false;
      }
    }
  }

  window.electronAPI.bluetoothPairingResponse(response);
});
