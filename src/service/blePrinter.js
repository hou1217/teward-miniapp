const utils = require('@/utils/util.js')

const app = getApp() // UnicodeAnsi.js文件

class Printer {
  deviceId = null

  serviceId = null

  name = null

  characteristic = {
    read: null,
    write: null,
    notify: null,
    indicate: null
  }
}

class BleWrapper {
  async invokeAsync(method, params) {
    return new Promise((resolve, reject) => {
      const context = {
        ...params,
        success(res) {
          resolve(res)
        },
        fail(err) {
          reject(err)
        }
      }
      method(context)
    })
  }

  async request(url, value) {
    return await this.invokeAsync(uni.request, {
      url,
      method: 'POST'
    })
  } // 初始化小程序蓝牙模块，生效周期为调用wx.openBluetoothAdapter至调用wx.closeBluetoothAdapter或小程序被销毁为止
  // 在没有调用wx.openBluetoothAdapter的情况下调用小程序其它蓝牙模块相关API，API会返回错误，错误码为10000
  // 在用户蓝牙开关未开启或者手机不支持蓝牙功能的情况下，调用wx.openBluetoothAdapter会返回错误，错误码为10001

  async openBluetoothAdapter() {
    return await this.invokeAsync(uni.openBluetoothAdapter, {})
  } // 关闭蓝牙模块，使其进入未初始化状态。调用该方法将断开所有已建立的链接并释放系统资源

  async closeBluetoothAdapter() {
    return await this.invokeAsync(uni.closeBluetoothAdapter, {})
  } // 获取本机蓝牙适配器状态 success返回参数：
  // discovering	Boolean	是否正在搜索设备 available	Boolean	蓝牙适配器是否可用 errMsg	String	成功：ok，错误：详细信息

  async getBluetoothAdapterState() {
    return await this.invokeAsync(uni.getBluetoothAdapterState, {})
  } // 监听蓝牙适配器状态变化事件 CALLBACK参数说明：
  // available	Boolean	蓝牙适配器是否可用 discovering	Boolean	蓝牙适配器是否处于搜索状态

  async onBluetoothAdapterStateChange(params) {
    return await this.invokeAsync(uni.onBluetoothAdapterStateChange, params)
  } // 开始搜寻附近的蓝牙外围设备。注意，该操作比较耗费系统资源，请在搜索并连接到设备后调用 stop 方法停止搜索

  async startBluetoothDevicesDiscovery(params) {
    return await this.invokeAsync(uni.startBluetoothDevicesDiscovery, params)
  } // 停止搜寻附近的蓝牙外围设备。若已经找到需要的蓝牙设备并不需要继续搜索时，建议调用该接口停止蓝牙搜索。

  async stopBluetoothDevicesDiscovery() {
    return await this.invokeAsync(uni.stopBluetoothDevicesDiscovery, {})
  } // 获取在小程序蓝牙模块生效期间所有已发现的蓝牙设备，包括已经和本机处于连接状态的设备。

  async getBluetoothDevices() {
    return await this.invokeAsync(uni.getBluetoothDevices, {})
  } // 根据 uuid 获取处于已连接状态的设备

  async getConnectedBluetoothDevices(params) {
    return await this.invokeAsync(uni.getConnectedBluetoothDevices, params)
  } // 若小程序在之前已有搜索过某个蓝牙设备，并成功建立链接，可直接传入之前搜索获取的deviceId直接尝试连接该设备，无需进行搜索操作。

  async createBLEConnection(deviceId) {
    return await this.invokeAsync(uni.createBLEConnection, {
      deviceId
    })
  } // 断开与低功耗蓝牙设备的连接

  async closeBLEConnection(deviceId) {
    return await this.invokeAsync(uni.closeBLEConnection, {
      deviceId
    })
  } // 获取蓝牙设备所有 service（服务）

  // async getBLEDeviceServices(deviceId) {
  //   return await this.invokeAsync(uni.getBLEDeviceServices, {
  //     deviceId
  //   })
  // } // 获取蓝牙设备所有 service（服务）

  async getBLEDeviceServices(deviceId, serviceId) {
    // eslint-disable-next-line no-return-await
    return await this.invokeAsync(uni.getBLEDeviceServices, {
      deviceId,
      serviceId
    })
  } // 获取蓝牙设备某个服务中的所有 characteristic（特征值）

  async getBLEDeviceCharacteristics(deviceId, serviceId) {
    // eslint-disable-next-line no-return-await
    return await this.invokeAsync(uni.getBLEDeviceCharacteristics, {
      deviceId,
      serviceId
    })
  } // 读取低功耗蓝牙设备的特征值的二进制数据值。注意：必须设备的特征值支持read才可以成功调用，具体参照 characteristic 的 properties 属性

  async readBLECharacteristicValue(deviceId, serviceId, characteristicId) {
    // eslint-disable-next-line no-return-await
    return await this.invokeAsync(uni.readBLECharacteristicValue, {
      deviceId,
      serviceId,
      characteristicId
    })
  } // 向低功耗蓝牙设备特征值中写入二进制数据。注意：必须设备的特征值支持write才可以成功调用，具体参照 characteristic 的 properties 属性

  async writeBLECharacteristicValue(deviceId, serviceId, characteristicId, value) {
    // eslint-disable-next-line no-return-await
    return await this.invokeAsync(uni.writeBLECharacteristicValue, {
      deviceId,
      serviceId,
      characteristicId,
      value,
      writeType: 'write'
    })
  } // 启用低功耗蓝牙设备特征值变化时的 notify 功能，订阅特征值。注意：必须设备的特征值支持notify或者indicate才可以成功调用，具体参照 characteristic 的 properties 属性

  async notifyBLECharacteristicValueChange(deviceId, serviceId, characteristicId, state) {
    // eslint-disable-next-line no-return-await
    return await this.invokeAsync(uni.notifyBLECharacteristicValueChange, {
      deviceId,
      serviceId,
      characteristicId,
      state
    })
  }

  onBluetoothDeviceFound(callback) {
    uni.onBluetoothDeviceFound(callback)
  }
}

class BleUtil {
  bleWrapper = new BleWrapper()

  async startDiscovery(autoConnect, callback, bluetoothErrorCallback) {
    console.log('自动连接蓝牙', autoConnect)
    app.globalData.foundPrinters = []
    const thisMain = this

    const deviceFoundCallback = res => {
      const printers = []
      const devices = res.devices
      devices.forEach(async function(device) {
        const name = device.name
        if (name && name.length > 0) {
          let supportFlag = false
          app.globalData.supportPrinters.forEach(function(e) {
            if (name.indexOf(e) >= 0) {
              supportFlag = true
            }
          })
          const printer = new Printer()
          printer.name = device.name
          printer.deviceId = device.deviceId

          if (supportFlag) {
            const userLastPrinter = app.globalData.store.getters.userLastPrinter

            if (
              autoConnect &&
              !app.globalData.store.getters.connectedPrinter &&
              userLastPrinter &&
              userLastPrinter.deviceLabel == printer.name &&
              userLastPrinter.deviceId == printer.deviceId
            ) {
              await thisMain.stopDiscovery()
              await thisMain.connect(printer)
            } else {
              printers.push(printer)
            }
          }
        }
      })
      if (printers.length > 0) {
        app.globalData.foundPrinters.push(...printers)
        const foundPrinters = app.globalData.foundPrinters
        const newPrinterArray = new Array()

        for (var i = 0; i < foundPrinters.length; i++) {
          let isRepeated = false

          for (var j = 0; j < newPrinterArray.length; j++) {
            if (
              foundPrinters[i].name === newPrinterArray[j].name &&
              foundPrinters[i].deviceId === newPrinterArray[j].deviceId
            ) {
              isRepeated = true
              break
            }
          }

          if (!isRepeated) {
            newPrinterArray.push(foundPrinters[i])
          }
        }

        app.globalData.foundPrinters = newPrinterArray

        if (callback) {
          callback(newPrinterArray)
        }
      }
    } // 先关闭适配器
    await this.bleWrapper.closeBluetoothAdapter()
    // 初始化蓝牙模块
    await this.bleWrapper
      .openBluetoothAdapter()
      .then(async res => {
        // 监听寻找到新设备的事件
        await thisMain.bleWrapper.onBluetoothDeviceFound(deviceFoundCallback) // 开始搜寻附近的蓝牙外围设备

        await thisMain.bleWrapper
          .startBluetoothDevicesDiscovery()
          .then(res => {})
          .catch(bluetoothErrorCallback)
        app.globalData.foundPrinters.length = 0
      })
      .catch(bluetoothErrorCallback)
  }

  async stopDiscovery() {
    await this.bleWrapper.stopBluetoothDevicesDiscovery()
  }

  async getConnectedBluetoothDevices(params) {
    return await this.bleWrapper.getConnectedBluetoothDevices(params)
  }

  async getBluetoothDevices(callBack) {
    const thisMain = this
    const deviceFoundCallback = callBack
    uni.getBluetoothDevices({
      success(res) {
        const printers = []
        const devices = res.devices
        devices.forEach(function(device) {
          const name = device.name

          if (name && name.length > 0) {
            let supportFlag = false
            app.globalData.supportPrinters.forEach(function(e) {
              if (name.indexOf(e) >= 0) {
                supportFlag = true
              }
            })

            if (supportFlag) {
              printers.push(device)
            }
          }
        })
        if (deviceFoundCallback) {
          deviceFoundCallback(printers)
        }
      }
    })
  }
  /**
   * 检测蓝牙是否可用
   */

  checkBluetoothAdapterAvailable() {
    return new Promise((resolve, reject) => {
      uni.openBluetoothAdapter({
        success(res) {
          // 检测蓝牙是否开启
          uni.getBluetoothAdapterState({
            success(res) {
              console.log('检测蓝牙是否可用...', res.available)
              resolve(res)
            },
            fail(res) {
              reject(res)
            }
          })
        },
        fail(res) {
          reject(res)
        }
      })
    })
  }

  createBLEConnection(printer, mtu = 300) {
    return new Promise((resolve, reject) => {
      const that = this
      uni.showLoading({
        title: '正在连接...'
      })
      console.log('printer', printer)
      console.log('开始创建蓝牙连接')
      uni.createBLEConnection({
        deviceId: printer.deviceId,
        success(res) {
          console.log('创建连接的结果', res)
          uni.setBLEMTU({
            deviceId: printer.deviceId,
            mtu,
            success(MTURes) {
              console.log('setBLEMTU success', MTURes)
            },
            fail(MTURes) {
              console.log('setBLEMTU fail', MTURes)
            }
          })
          uni.getBLEDeviceServices({
            deviceId: printer.deviceId,
            async success(res) {
              console.log('获取服务的结果', res)
              const services = res // 根据 service 列表找到支持 write 的特征值

              var serviceId = null
              var SERVICEIDS = ['5343', 'FFF0', 'FF00'] // "49535343-FE7D-4AE5-8FA9-9FAFD205E455"
              // 根据 service 列表找到支持 write 的特征值

              for (var i = 0; i < services.services.length; i++) {
                if (
                  services.services[i].isPrimary == true &&
                  SERVICEIDS.indexOf(services.services[i].uuid.substr(4, 4)) > -1
                ) {
                  serviceId = services.services[i].uuid.toUpperCase()
                  break
                }
              }

              await uni.getBLEDeviceCharacteristics({
                deviceId: printer.deviceId,
                // 这里的 serviceId 需要在上面的 getBLEDeviceServices 接口中获取
                serviceId,
                async success(res) {
                  console.log('获取特征值的结果', res) // 遍历获取到的特征值，过滤支持 write 的特征值

                  let whiteCharacter = []
                  let notifyCharacter = []
                  console.log('要连接的设备', printer)
                  whiteCharacter = await res.characteristics.filter(char => char.properties.write)
                  notifyCharacter = await res.characteristics.filter(char => char.properties.notify)
                  console.log('支持 write 的特征值', whiteCharacter)

                  if (whiteCharacter && whiteCharacter.length > 0) {
                    await that.closeBL()
                    printer.serviceId = serviceId
                    printer.characteristic.write = whiteCharacter[whiteCharacter.length - 1].uuid

                    if (notifyCharacter && notifyCharacter.length > 0) {
                      printer.characteristic.notify = notifyCharacter[notifyCharacter.length - 1].uuid
                      that.notifyBLECharacteristicValueChange(
                        printer.deviceId,
                        printer.serviceId,
                        printer.characteristic.notify
                      )
                    }

                    console.log('连接蓝牙连接成功') // 保存连接信息到全局变量中

                    const userLastPrinter = {
                      ...printer,
                      deviceLabel: printer.deviceLabel || printer.name,
                      deviceId: printer.deviceId,
                      flag: 0
                    }
                    app.globalData.store.dispatch('setState', {
                      connectedPrinter: printer,
                      userLastPrinter
                    })
                    uni.setStorageSync('userLastPrinter', userLastPrinter) // 从附近列表中移除连接成功的打印机

                    const newPrinters = []
                    app.globalData.foundPrinters.forEach(function(e) {
                      if (e.deviceId != printer.deviceId) {
                        newPrinters.push(e)
                      }
                    })
                    app.globalData.foundPrinters = newPrinters
                    resolve(true)
                  }
                },
                fail(res) {
                  console.log('获取特征值的结果 fail', res)
                  reject(res)
                }
              })
            },
            fail(res) {
              console.log('获取服务的结果 fail', res)
              that.closeBL()
              reject(res)
            },
            complete(res) {
              console.log('获取服务的结果 complete', res)
            }
          })
        },
        fail(res) {
          console.log('获取蓝牙连接失败', res)
          reject(res)
        },
        complete: () => {
          uni.hideLoading()
        }
      })
    })
  }
  /**
   * 开启写和通知
   */

  async notifyBLECharacteristicValueChange(deviceId, serviceId, notifyCharacteristicId) {
    console.log(`启用notify${deviceId} / service:${serviceId} / char : ${notifyCharacteristicId}`)
    var that = this
    uni.notifyBLECharacteristicValueChange({
      state: true,
      // 启用 notify 功能
      deviceId,
      serviceId,
      characteristicId: notifyCharacteristicId,
      success(res) {
        console.log('notify启动成功', res.errMsg)
      }
    })
  }
  /**
   * 连接蓝牙打印机
   */

  async connect(printer) {
    await this.closeBL()
    this.createBLEConnection(printer)
  }
  /**
   * 关闭蓝牙打印机连接
   */

  async closeBL() {
    // 如果是蓝牙打印机，并且已经连接了蓝牙打印机，则关闭蓝牙连接
    const userLastPrinter = app.globalData.store.getters.userLastPrinter
    const connectedPrinter = app.globalData.store.getters.connectedPrinter
    if (userLastPrinter && userLastPrinter.flag == 0 && connectedPrinter) {
      console.log('closeBLEConnection')
      try {
        await this.bleWrapper.closeBLEConnection(connectedPrinter.deviceId)

        if (connectedPrinter) {
          app.globalData.foundPrinters.push(connectedPrinter)
          app.globalData.store.dispatch('setState', {
            connectedPrinter: null
          })
        }
      } catch (err) {
        console.log('断开蓝牙连接异常', err)
      }
    }
  }

  async print(order, isIOS, printer) {
    console.log(order, '打印数据') // return
    const target = printer || app.globalData.store.getters.connectedPrinter
    if (target == null) {
      return
    }

    const me = this

    if (isIOS) {
      console.log('调用了打印 IOS 系统订单')
      const cpclList = await me.createCPCLList(order)
      for (const instructSet of cpclList) {
        const buffer = uni.base64ToArrayBuffer(instructSet)
        // eslint-disable-next-line no-await-in-loop
        await me.bleWrapper.writeBLECharacteristicValue(
          target.deviceId,
          target.serviceId,
          target.characteristic ? target.characteristic.write : null,
          buffer
        )
      }
    } else {
      console.log('调用了打印Andriod系统订单')
      const cpclList = await me.buildCPCLListForAndroid(order)
      for (const item of cpclList) {
        const buffer = uni.base64ToArrayBuffer(item)
        // eslint-disable-next-line no-await-in-loop
        await this.bleWrapper.writeBLECharacteristicValue(
          target.deviceId,
          target.serviceId,
          target.characteristic ? target.characteristic.write : null,
          buffer
        )
      }
    }
  }

  /**
   * 将数据发送到蓝牙设备,会重复三次
   */
  async sendBufferToDeviceWithRetry(buffer, target) {
    let times = 3
    if (!buffer.byteLength) {
      return new Promise(resolve => {
        setTimeout(() => {
          resolve(true)
        }, 1000)
      })
    }
    while (times > 0) {
      try {
        await this.bleWrapper.writeBLECharacteristicValue(
          target.deviceId,
          target.serviceId,
          target.characteristic ? target.characteristic.write : null,
          buffer
        )
        return true
      } catch (e) {
        times--
      }
    }
    return false
  }

  async buildCPCLListForAndroid(orderList) {
    console.log('orderList', orderList)
    const me = this
    var instructOrders = []

    for (var i = 0; i < orderList.length; i++) {
      const order = orderList[i] // let instructs = this.createCPCLString(order)

      let instructs = order.printCPCLToBase64 || ''
      // let instructStr = await strUnicode2Ansi(instructs);
      console.log('instructs', instructs.length)

      while (instructs.length > 64) {
        instructOrders.push(instructs.substr(0, 64))
        instructs = instructs.substring(64, instructs.length)
      }
      instructOrders.push(instructs)
    }
    console.log('instructOrders', instructOrders.length)
    return instructOrders
  }

  async createCPCLList(order) {
    const lstResult = []
    console.log('order', order)

    let strCPCL = order.printCPCLToBase64 || ''
    while (strCPCL.length > 100) {
      lstResult.push(strCPCL.substr(0, 100))
      strCPCL = strCPCL.substring(100, strCPCL.length)
    }
    lstResult.push(strCPCL)
    console.log('lstResult', lstResult.length)
    return lstResult
  }
}

export { Printer, BleWrapper, BleUtil }
