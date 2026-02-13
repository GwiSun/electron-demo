## 介绍

这是一个设备访问的案例，演示在 Electron 中通过 Web Bluetooth API 扫描、选择蓝牙设备。
（这个案例在windows11上，手机开启蓝牙，但是没有发现成功）
## 来源

官网：https://www.electronjs.org/zh/docs/latest/tutorial/devices

## 使用说明

1. 运行：`npm start`
2. 点击 **Test Bluetooth**：会弹出系统/Chromium 的蓝牙设备选择器。
3. 若在选择器里**选一个设备并确认**：页面会显示该设备名称。
4. 若**直接关闭选择器（取消）**：会抛出 `NotFoundError`，提示文案为 `User cancelled the requestDevice() chooser.`，这是预期行为；页面上会显示「已取消选择设备」，控制台会打 `用户已取消选择蓝牙设备`，不算异常错误。

## 关于「User cancelled the requestDevice() chooser」

这是 Web Bluetooth API 的约定：用户在没有选择任何设备的情况下关闭选择器时，`requestDevice()` 会 reject 一个 `NotFoundError`，且 `message` 里包含 "cancelled"。本示例已区分「用户取消」和「未找到设备」，取消时仅显示「已取消选择设备」，不再当作错误提示。
