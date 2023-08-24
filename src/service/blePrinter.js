import { queryAnsicodeUrl, queryUnicodeUrl } from '../utils/service.js';

const utils = require('@/utils/util.js');

const app = getApp(); // UnicodeAnsi.js文件
// 把Unicode转成Ansi和把Ansi转换成Unicode

const UnicodeChr = () => {
    return new Promise((resolve, reject) => {
        if (!app.globalData.unicodeChrData) {
            queryUnicodeUrl()
                .then((url) => {
                    uni.request({
                        url: url || '',
                        success: function (res) {
                            console.log('加载远端UnicodeChr成功:', res);
                            app.globalData.unicodeChrData = res.data;
                            resolve(app.globalData.unicodeChrData);
                        },
                        fail: function (res) {
                            console.log('加载远端UnicodeChr失败:', res);
                            resolve('');
                        }
                    });
                })
                .catch((err) => {
                    resolve('');
                });
        } else {
            resolve(app.globalData.unicodeChrData);
        }
    });
};

const AnsicodeChr = () => {
    return new Promise((resolve, reject) => {
        if (!app.globalData.ansicodeChrData) {
            queryAnsicodeUrl()
                .then((url) => {
                    uni.request({
                        url: url || '',
                        success: function (res) {
                            console.log('加载远端AnsicodeChr成功:', res);
                            app.globalData.ansicodeChrData = res.data;
                            resolve(app.globalData.ansicodeChrData || '');
                        },
                        fail: function (res) {
                            console.log('加载远端AnsicodeChr失败:', res);
                            resolve('');
                        }
                    });
                })
                .catch((err) => {
                    resolve('');
                });
        } else {
            resolve(app.globalData.ansicodeChrData);
        }
    });
};

const UnicodeToAnsi = async (chrCode) => {
    var chrHex = chrCode.toString(16);
    chrHex = '000' + chrHex.toUpperCase();
    chrHex = chrHex.substr(chrHex.length - 4);
    var unicodeChr = await UnicodeChr();
    var i = unicodeChr.indexOf(chrHex);

    if (i != -1) {
        var ansicodeChr = await AnsicodeChr();
        chrHex = ansicodeChr.substr(i, 4);
    }

    return parseInt(chrHex, 16);
};

const AnsiToUnicode = async (chrCode) => {
    var chrHex = chrCode.toString(16);
    chrHex = '000' + chrHex.toUpperCase();
    chrHex = chrHex.substr(chrHex.length - 4);
    var ansicodeChr = await AnsicodeChr();
    var i = ansicodeChr.indexOf(chrHex);

    if (i != -1) {
        var unicodeChr = await UnicodeChr();
        chrHex = unicodeChr.substr(i, 4);
    }

    return parseInt(chrHex, 16);
}; // 将Unicode编码的字符串，转换成Ansi编码的字符串

const strUnicode2Ansi = async (asContents) => {
    if (!asContents) {
        return '';
    }

    var len1 = asContents.length;
    var temp = '';
    for (var i = 0; i < len1; i++) {
        var varasc = asContents.charCodeAt(i);
        if (varasc < 0) varasc += 65536;
        if (varasc > 127) varasc = await UnicodeToAnsi(varasc);

        if (varasc > 255) {
            var varlow = varasc & 65280;
            varlow = varlow >> 8;
            var varhigh = varasc & 255;
            temp += String.fromCharCode(varlow) + String.fromCharCode(varhigh);
        } else {
            temp += String.fromCharCode(varasc);
        }
    }
    return temp;
}; // 将Ansi编码的字符串，转换成Unicode编码的字符串

const strAnsi2Unicode = async (asContents) => {
    var len1 = asContents.length;
    var temp = '';
    var chrcode;

    for (var i = 0; i < len1; i++) {
        var varasc = asContents.charCodeAt(i);

        if (varasc > 127) {
            chrcode = await AnsiToUnicode((varasc << 8) + asContents.charCodeAt(++i));
        } else {
            chrcode = varasc;
        }

        temp += String.fromCharCode(chrcode);
    }

    return temp;
}; // 将Ansi编码的字符串进行Base64编码

function encode64(input) {
    var keyStr = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
    var output = '';
    var chr1,
        chr2,
        chr3 = '';
    var enc1,
        enc2,
        enc3,
        enc4 = '';
    var i = 0;

    do {
        chr1 = input.charCodeAt(i++);
        chr2 = input.charCodeAt(i++);
        chr3 = input.charCodeAt(i++);
        enc1 = chr1 >> 2;
        enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
        enc3 = ((chr2 & 15) << 2) | (chr3 >> 6);
        enc4 = chr3 & 63;

        if (isNaN(chr2)) {
            enc3 = enc4 = 64;
        } else if (isNaN(chr3)) {
            enc4 = 64;
        }

        output = output + keyStr.charAt(enc1) + keyStr.charAt(enc2) + keyStr.charAt(enc3) + keyStr.charAt(enc4);
        chr1 = chr2 = chr3 = '';
        enc1 = enc2 = enc3 = enc4 = '';
    } while (i < input.length);

    return output;
} // 将Base64编码字符串转换成Ansi编码的字符串

function decode64(input) {
    var keyStr = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
    var output = '';
    var chr1,
        chr2,
        chr3 = '';
    var enc1,
        enc2,
        enc3,
        enc4 = '';
    var i = 0;

    if (input.length % 4 != 0) {
        return '';
    }

    var base64test = /[^A-Za-z0-9\+\/\=]/g;

    if (base64test.exec(input)) {
        return '';
    }

    do {
        enc1 = keyStr.indexOf(input.charAt(i++));
        enc2 = keyStr.indexOf(input.charAt(i++));
        enc3 = keyStr.indexOf(input.charAt(i++));
        enc4 = keyStr.indexOf(input.charAt(i++));
        chr1 = (enc1 << 2) | (enc2 >> 4);
        chr2 = ((enc2 & 15) << 4) | (enc3 >> 2);
        chr3 = ((enc3 & 3) << 6) | enc4;
        output = output + String.fromCharCode(chr1);

        if (enc3 != 64) {
            output += String.fromCharCode(chr2);
        }

        if (enc4 != 64) {
            output += String.fromCharCode(chr3);
        }

        chr1 = chr2 = chr3 = '';
        enc1 = enc2 = enc3 = enc4 = '';
    } while (i < input.length);

    return output;
}

class Printer {
    deviceId = null;
    serviceId = null;
    name = null;
    characteristic = {
        read: null,
        write: null,
        notify: null,
        indicate: null
    };
}

class BleWrapper {
    async invokeAsync(method, params) {
        return new Promise((resolve, reject) => {
            const context = {
                ...params,
                success: function (res) {
                    console.log(method, res);
                    resolve(res);
                },
                fail: function (err) {
                    reject(err);
                }
            };
            method(context);
        });
    }

    async request(url, value) {
        return await this.invokeAsync(uni.request, {
            url: url,
            method: 'POST'
        });
    } // 初始化小程序蓝牙模块，生效周期为调用wx.openBluetoothAdapter至调用wx.closeBluetoothAdapter或小程序被销毁为止
    // 在没有调用wx.openBluetoothAdapter的情况下调用小程序其它蓝牙模块相关API，API会返回错误，错误码为10000
    // 在用户蓝牙开关未开启或者手机不支持蓝牙功能的情况下，调用wx.openBluetoothAdapter会返回错误，错误码为10001

    async openBluetoothAdapter() {
        return await this.invokeAsync(uni.openBluetoothAdapter, {});
    } // 关闭蓝牙模块，使其进入未初始化状态。调用该方法将断开所有已建立的链接并释放系统资源

    async closeBluetoothAdapter() {
        return await this.invokeAsync(uni.closeBluetoothAdapter, {});
    } // 获取本机蓝牙适配器状态 success返回参数：
    // discovering	Boolean	是否正在搜索设备 available	Boolean	蓝牙适配器是否可用 errMsg	String	成功：ok，错误：详细信息

    async getBluetoothAdapterState() {
        return await this.invokeAsync(uni.getBluetoothAdapterState, {});
    } // 监听蓝牙适配器状态变化事件 CALLBACK参数说明：
    //available	Boolean	蓝牙适配器是否可用 discovering	Boolean	蓝牙适配器是否处于搜索状态

    async onBluetoothAdapterStateChange(params) {
        return await this.invokeAsync(uni.onBluetoothAdapterStateChange, params);
    } // 开始搜寻附近的蓝牙外围设备。注意，该操作比较耗费系统资源，请在搜索并连接到设备后调用 stop 方法停止搜索

    async startBluetoothDevicesDiscovery(params) {
        return await this.invokeAsync(uni.startBluetoothDevicesDiscovery, params);
    } // 停止搜寻附近的蓝牙外围设备。若已经找到需要的蓝牙设备并不需要继续搜索时，建议调用该接口停止蓝牙搜索。

    async stopBluetoothDevicesDiscovery() {
        return await this.invokeAsync(uni.stopBluetoothDevicesDiscovery, {});
    } // 获取在小程序蓝牙模块生效期间所有已发现的蓝牙设备，包括已经和本机处于连接状态的设备。

    async getBluetoothDevices() {
        return await this.invokeAsync(uni.getBluetoothDevices, {});
    } // 根据 uuid 获取处于已连接状态的设备

    async getConnectedBluetoothDevices(params) {
        return await this.invokeAsync(uni.getConnectedBluetoothDevices, params);
    } // 若小程序在之前已有搜索过某个蓝牙设备，并成功建立链接，可直接传入之前搜索获取的deviceId直接尝试连接该设备，无需进行搜索操作。

    async createBLEConnection(deviceId) {
        return await this.invokeAsync(uni.createBLEConnection, {
            deviceId: deviceId
        });
    } // 断开与低功耗蓝牙设备的连接

    async closeBLEConnection(deviceId) {
        return await this.invokeAsync(uni.closeBLEConnection, {
            deviceId: deviceId
        });
    } // 获取蓝牙设备所有 service（服务）

    async getBLEDeviceServices(deviceId) {
        return await this.invokeAsync(uni.getBLEDeviceServices, {
            deviceId: deviceId
        });
    } // 获取蓝牙设备所有 service（服务）

    async getBLEDeviceServices(deviceId, serviceId) {
        return await this.invokeAsync(uni.getBLEDeviceServices, {
            deviceId: deviceId,
            serviceId: serviceId
        });
    } // 获取蓝牙设备某个服务中的所有 characteristic（特征值）

    async getBLEDeviceCharacteristics(deviceId, serviceId) {
        return await this.invokeAsync(uni.getBLEDeviceCharacteristics, {
            deviceId: deviceId,
            serviceId: serviceId
        });
    } // 读取低功耗蓝牙设备的特征值的二进制数据值。注意：必须设备的特征值支持read才可以成功调用，具体参照 characteristic 的 properties 属性

    async readBLECharacteristicValue(deviceId, serviceId, characteristicId) {
        return await this.invokeAsync(uni.readBLECharacteristicValue, {
            deviceId: deviceId,
            serviceId: serviceId,
            characteristicId: characteristicId
        });
    } // 向低功耗蓝牙设备特征值中写入二进制数据。注意：必须设备的特征值支持write才可以成功调用，具体参照 characteristic 的 properties 属性

    async writeBLECharacteristicValue(deviceId, serviceId, characteristicId, value) {
        return await this.invokeAsync(uni.writeBLECharacteristicValue, {
            deviceId: deviceId,
            serviceId: serviceId,
            characteristicId: characteristicId,
            value: value,
			writeType: 'write'
        });
    } // 启用低功耗蓝牙设备特征值变化时的 notify 功能，订阅特征值。注意：必须设备的特征值支持notify或者indicate才可以成功调用，具体参照 characteristic 的 properties 属性

    async notifyBLECharacteristicValueChange(deviceId, serviceId, characteristicId, state) {
        return await this.invokeAsync(uni.notifyBLECharacteristicValueChange, {
            deviceId: deviceId,
            serviceId: serviceId,
            characteristicId: characteristicId,
            state: state
        });
    }

    onBluetoothDeviceFound(callback) {
        uni.onBluetoothDeviceFound(callback);
    }
}

class BleUtil {
    bleWrapper = new BleWrapper();

    async startDiscovery(autoConnect, callback, bluetoothErrorCallback) {
        console.log('自动连接蓝牙', autoConnect);
        app.globalData.foundPrinters = [];
        let thisMain = this;

        const deviceFoundCallback = (res) => {
            let printers = [];
            const devices = res.devices;
            devices.forEach(async function (device) {
                const name = device.name;
                if (name != undefined && name.length > 0) {
                    let supportFlag = false;
                    app.globalData.supportPrinters.forEach(function (e) {
                        if (name.indexOf(e) >= 0) {
                            supportFlag = true;
                        }
                    });
                    const printer = new Printer();
                    printer.name = device.name;
                    printer.deviceId = device.deviceId;

                    if (supportFlag) {
                        const userLastPrinter =app.globalData.store.getters.userLastPrinter;

                        if (
                            autoConnect &&
                            !app.globalData.store.getters.connectedPrinter &&
                            userLastPrinter &&
                            userLastPrinter.deviceLabel == printer.name &&
                            userLastPrinter.deviceId == printer.deviceId
                        ) {
                            await thisMain.stopDiscovery();
                            await thisMain.connect(printer);
                        } else {
                            printers.push(printer);
                        }
                    }
                }
            });
            if (printers.length > 0) {
                app.globalData.foundPrinters.push(...printers);
                const foundPrinters = app.globalData.foundPrinters;
                let newPrinterArray = new Array();

                for (var i = 0; i < foundPrinters.length; i++) {
                    let isRepeated = false;

                    for (var j = 0; j < newPrinterArray.length; j++) {
                        if (foundPrinters[i].name === newPrinterArray[j].name && foundPrinters[i].deviceId === newPrinterArray[j].deviceId) {
                            isRepeated = true;
                            break;
                        }
                    }

                    if (!isRepeated) {
                        newPrinterArray.push(foundPrinters[i]);
                    }
                }

                app.globalData.foundPrinters = newPrinterArray;

                if (callback) {
                    callback(newPrinterArray);
                }
            }
        }; // 先关闭适配器
		// let isIOS = false;
        //
		// if (app.globalData.userSystem.indexOf('IOS') >= 0) {
		//     isIOS = true;
		// }
		// if (!isIOS) {
		// 	await this.bleWrapper.closeBluetoothAdapter();
		// 	console.log('closeBluetoothAdapter end=======')
		// }
		await this.bleWrapper.closeBluetoothAdapter();
		// console.log('closeBluetoothAdapter end=======')
        // 初始化蓝牙模块
        await this.bleWrapper
            .openBluetoothAdapter()
            .then(async (res) => {
                // 监听寻找到新设备的事件
                await thisMain.bleWrapper.onBluetoothDeviceFound(deviceFoundCallback); // 开始搜寻附近的蓝牙外围设备

                await thisMain.bleWrapper
                    .startBluetoothDevicesDiscovery()
                    .then((res) => {})
                    .catch(bluetoothErrorCallback);
                app.globalData.foundPrinters.length = 0;
            })
            .catch(bluetoothErrorCallback);
    }

    async stopDiscovery() {
        await this.bleWrapper.stopBluetoothDevicesDiscovery();
    }

    async getConnectedBluetoothDevices(params) {
        return await this.bleWrapper.getConnectedBluetoothDevices(params);
    }

    async getBluetoothDevices(callBack) {
        const thisMain = this;
        const deviceFoundCallback = callBack;
        uni.getBluetoothDevices({
            success: function (res) {
                let printers = [];
                const devices = res.devices;
                devices.forEach(function (device) {
                    const name = device.name;

                    if (name != undefined && name.length > 0) {
                        let supportFlag = false;
                        app.globalData.supportPrinters.forEach(function (e) {
                            if (name.indexOf(e) >= 0) {
                                supportFlag = true;
                            }
                        });

                        if (supportFlag) {
                            printers.push(device);
                        }
                    }
                });
                if (deviceFoundCallback) {
                    deviceFoundCallback(printers);
                }
            }
        });
    }
    /**
     * 检测蓝牙是否可用
     */

    checkBluetoothAdapterAvailable() {
        return new Promise((resolve, reject) => {
            uni.openBluetoothAdapter({
                success: function (res) {
                    //检测蓝牙是否开启
                    uni.getBluetoothAdapterState({
                        success: function (res) {
                            console.log('检测蓝牙是否可用...', res.available);
                            resolve(res);
                        },
                        fail: function (res) {
                            reject(res);
                        }
                    });
                },
                fail: function (res) {
                    reject(res);
                }
            });
        });
    }

    createBLEConnection(printer) {
        return new Promise((resolve, reject) => {
            const that = this;
            uni.showLoading({
                title: '正在连接...'
            });
			console.log('printer', printer);
            console.log('开始创建蓝牙连接');
            uni.createBLEConnection({
                deviceId: printer.deviceId,
                success: function (res) {
                    console.log('创建连接的结果', res);
                    uni.getBLEDeviceServices({
                        deviceId: printer.deviceId,
                        success: async function (res) {
                            console.log('获取服务的结果', res);
                            const services = res; // 根据 service 列表找到支持 write 的特征值

                            var serviceId = null;
                            var SERVICEIDS = ['5343', 'FFF0', 'FF00']; //"49535343-FE7D-4AE5-8FA9-9FAFD205E455"
                            // 根据 service 列表找到支持 write 的特征值

                            for (var i = 0; i < services.services.length; i++) {
                                if (services.services[i].isPrimary == true && SERVICEIDS.indexOf(services.services[i].uuid.substr(4, 4)) > -1) {
                                    serviceId = services.services[i].uuid.toUpperCase();
                                    break;
                                }
                            }

                            await uni.getBLEDeviceCharacteristics({
                                deviceId: printer.deviceId,
                                // 这里的 serviceId 需要在上面的 getBLEDeviceServices 接口中获取
                                serviceId: serviceId,
                                success: async function (res) {
                                    console.log('获取特征值的结果', res); // 遍历获取到的特征值，过滤支持 write 的特征值

                                    let whiteCharacter = [];
                                    let notifyCharacter = [];
                                    console.log('要连接的设备', printer);
                                    whiteCharacter = await res.characteristics.filter((char) => char.properties.write);
                                    notifyCharacter = await res.characteristics.filter((char) => char.properties.notify);
                                    console.log('支持 write 的特征值', whiteCharacter);

                                    if (whiteCharacter.length > 0) {
                                        await that.closeBL();
                                        printer.serviceId = serviceId;
                                        printer.characteristic.write = whiteCharacter[whiteCharacter.length - 1].uuid;

                                        if (notifyCharacter.length > 0) {
                                            printer.characteristic.notify = notifyCharacter[notifyCharacter.length - 1].uuid;
                                            that.notifyBLECharacteristicValueChange(printer.deviceId, printer.serviceId, printer.characteristic.notify);
                                        }

                                        console.log('连接蓝牙连接成功'); // 保存连接信息到全局变量中

                                        const userLastPrinter = { ...printer, deviceLabel: printer.deviceLabel || printer.name, deviceId: printer.deviceId, flag: 0 };
                                        app.globalData.store.dispatch('setState', {
                                            connectedPrinter: printer,
                                            userLastPrinter: userLastPrinter
                                        });
                                        uni.setStorageSync('userLastPrinter', userLastPrinter); // 从附近列表中移除连接成功的打印机

                                        let newPrinters = [];
                                        app.globalData.foundPrinters.forEach(function (e) {
                                            if (e.deviceId != printer.deviceId) {
                                                newPrinters.push(e);
                                            }
                                        });
                                        app.globalData.foundPrinters = newPrinters;
                                        resolve(true);
                                    }
                                },
                                fail: function (res) {
                                    console.log('获取特征值的结果 fail', res);
                                    reject(res);
                                }
                            });
                        },
                        fail: function (res) {
                            console.log('获取服务的结果 fail', res);
                            that.closeBL();
                            reject(res);
                        },
						complete: function (res) {
                            console.log('获取服务的结果 complete', res);
                        },
                    });
                },
                fail: function (res) {
                    console.log('获取蓝牙连接失败', res);
                    reject(res);
                },
                complete: () => {
                    uni.hideLoading();
                }
            });
        });
    }
    /**
     * 开启写和通知
     */

    async notifyBLECharacteristicValueChange(deviceId, serviceId, notifyCharacteristicId) {
        console.log('启用notify' + deviceId + ' / service:' + serviceId + ' / char : ' + notifyCharacteristicId);
        var that = this;
        uni.notifyBLECharacteristicValueChange({
            state: true,
            // 启用 notify 功能
            deviceId: deviceId,
            serviceId: serviceId,
            characteristicId: notifyCharacteristicId,
            success: function (res) {
                console.log('notify启动成功', res.errMsg);
            }
        });
    }
    /**
     * 连接蓝牙打印机
     */

    async connect(printer) {
        await this.closeBL();
        this.createBLEConnection(printer);
    }
    /**
     * 关闭蓝牙打印机连接
     */

    async closeBL() {
        // 如果是蓝牙打印机，并且已经连接了蓝牙打印机，则关闭蓝牙连接
        const userLastPrinter =app.globalData.store.getters.userLastPrinter;
        const connectedPrinter =app.globalData.store.getters.connectedPrinter;
        if (userLastPrinter && userLastPrinter.flag == 0 && connectedPrinter) {
			console.log('closeBLEConnection')
            try {
                await this.bleWrapper.closeBLEConnection(connectedPrinter.deviceId);

                if (connectedPrinter) {
                    app.globalData.foundPrinters.push(connectedPrinter);
                    app.globalData.store.dispatch('setState',{
                        connectedPrinter: null
                    });
                }
            } catch (err) {
                console.log('断开蓝牙连接异常', err);
            }
        }
    }

    async print(order, isIOS, printer) {
        console.log(order, '打印数据'); // return

        const target = printer ||app.globalData.store.getters.connectedPrinter;

        if (null == target) {
            return;
        }

        const me = this;

        if (isIOS) {
            console.log('调用了打印 IOS 系统订单');
            // const buffer = uni.base64ToArrayBuffer(order.printCPCLToBase64);
            // await me.bleWrapper.writeBLECharacteristicValue(target.deviceId, target.serviceId, target.characteristic ? target.characteristic.write: null, buffer);
            let cpclList = await me.createCPCLList(order);
            cpclList.forEach(async function (instructSet) {
                const buffer = uni.base64ToArrayBuffer(instructSet);
                await me.bleWrapper.writeBLECharacteristicValue(target.deviceId, target.serviceId, target.characteristic ? target.characteristic.write: null, buffer);
            });
            utils.event.trigger('changeRepeatTag');
        } else {
            console.log('调用了打印Andriod系统订单');
            console.log('调用了打印Andriod系统订单 order===', order);
            let cpclList = await me.buildCPCLListForAndroid(order);
            console.log('cpclList======', cpclList)
            cpclList.forEach(async (item) => {
                const buffer = uni.base64ToArrayBuffer(item);
                console.log('cpclList buffer======', buffer)
                await this.bleWrapper.writeBLECharacteristicValue(target.deviceId, target.serviceId, target.characteristic ? target.characteristic.write : null, buffer);
            });
            utils.event.trigger('changeRepeatTag');
        }
    }

    async buildCPCLStringForAndroid(orderList) {
        console.log('orderList', orderList);
        const me = this;
        var instructOrders = [];

        for (var i = 0; i < orderList.length; i++) {
            let order = orderList[i]; //收件人地址处理

            let firstRecAddr = order.recAddress;
            let secondRecAddr = '';
            let thirdRecAddr = '';

            if (firstRecAddr != undefined) {
                console.log('firstRecAddr  000', firstRecAddr);

                if (firstRecAddr.length > 50) {
                    firstRecAddr = firstRecAddr.substr(0, 50);
                    console.log('firstRecAddr  111', firstRecAddr);
                }

                if (firstRecAddr.length > 18) {
                    secondRecAddr = firstRecAddr.substr(17, firstRecAddr.length - 16);
                    console.log('secondRecAddr  333', secondRecAddr);
                    firstRecAddr = firstRecAddr.substr(0, 17);
                    console.log('firstRecAddr  444', firstRecAddr);
                }

                if (secondRecAddr.length > 18) {
                    thirdRecAddr = secondRecAddr.substr(17, secondRecAddr.length - 16);
                    console.log('thirdRecAddr  555', thirdRecAddr);
                    secondRecAddr = secondRecAddr.substr(0, 17);
                    console.log('secondRecAddr  666', secondRecAddr);
                }
            }

            order.firstRecAddr = firstRecAddr;
            order.secondRecAddr = secondRecAddr;
            order.thirdRecAddr = thirdRecAddr; //发件人地址处理

            let firstSendAddr = order.sendAddress;
            let secondSendAddr = '';
            let thirdSendAddr = '';

            if (firstSendAddr != undefined) {
                if (firstSendAddr.length > 50) {
                    firstSendAddr = firstSendAddr.substr(0, 50);
                }

                if (firstSendAddr.length > 18) {
                    secondSendAddr = firstSendAddr.substr(17, firstSendAddr.length - 16);
                    firstSendAddr = firstSendAddr.substr(0, 17);
                }

                if (secondSendAddr.length > 18) {
                    thirdSendAddr = secondSendAddr.substr(17, secondSendAddr.length - 16);
                    secondSendAddr = secondSendAddr.substr(0, 17);
                }
            }

            order.firstSendAddr = firstSendAddr;
            order.secondSendAddr = secondSendAddr;
            order.thirdSendAddr = thirdSendAddr; //商品信息处理

            let firstGoodsName = order.goods;
            let secondGoodsName = '';
            let thirdGoodsName = '';

            if (firstGoodsName != undefined) {
                if (firstGoodsName.length > 20) {
                    firstGoodsName = firstGoodsName.substr(0, 20);
                }

                if (firstGoodsName.length > 8) {
                    secondGoodsName = firstGoodsName.substr(7, firstGoodsName.length - 6);
                    firstGoodsName = firstGoodsName.substr(0, 7);
                }

                if (secondGoodsName.length > 8) {
                    thirdGoodsName = secondGoodsName.substr(7, secondGoodsName.length - 6);
                    secondGoodsName = secondGoodsName.substr(0, 7);
                }
            } //备注处理

            let firstBuyerRemark = order.buyerRemark;
            let secondBuyerRemark = '';

            if (firstBuyerRemark != undefined) {
                if (firstBuyerRemark.length > 26) {
                    firstBuyerRemark = firstBuyerRemark.substr(0, 26);
                }

                if (firstBuyerRemark.length > 14) {
                    secondBuyerRemark = firstBuyerRemark.substr(13, firstBuyerRemark.length);
                    firstBuyerRemark = firstBuyerRemark.substr(0, 13);
                }
            } //运单号

            let billCode = order.billCode;
            let instructs =
                '! 0 560 560 1600 1\nGAP-SENSE\nLINE 0 96 560 96 1\nLINE 0 256 560 256 1\nLINE 0 336 560 336 1\nLINE 0 400 560 400 1\nLINE 0 520 560 520 1\nLINE 0 624 560 624 1\nLINE 64 400 64 768 1\nLINE 280 336 280 400 1\nLINE 280 624 280 768 1\n';

            if (order.collectionMoney) {
                instructs = instructs + 'SETMAG 3 4\nSETBOLD 0\nT 55 0 193 8 代收:￥' + order.collectionMoney + '\nINVERSE-LINE 193 8 559 8 63\n';
            } else {
                instructs = instructs + 'SETMAG 2 2\nSETBOLD 0\nT 55 0 260 8 ' + order.orderType + '\n';
            }

            instructs = instructs + 'SETMAG 1 1\nSETBOLD 0\nT 24 0 120 72 ' + order.tid;

            if (order.orderType == undefined || order.orderType.indexOf('普通订单') < 0) {
                instructs = instructs + '\nINVERSE-LINE 260 8 559 8 46';
            } //12位运单号

            if (billCode.length == 12) {
                instructs = instructs + '\nSETMAG 2 2\nSETBOLD 0\nT 40 0 118 210 ' + order.showBillCode;
            } else if (billCode.length == 14) {
                //14位
                instructs = instructs + '\nSETMAG 2 2\nSETBOLD 0\nT 40 0 84 210 ' + order.showBillCode;
            } else {
                //16位
                instructs = instructs + '\nSETMAG 2 2\nSETBOLD 0\nT 40 0 54 210 ' + order.showBillCode;
            }

            instructs =
                instructs +
                '\nSETMAG 1 1\nSETMAG 2 2\nSETBOLD 1\nT 40 0 118 272 ' +
                order.bigPen +
                ' \nSETMAG 1 1\nSETMAG 2 2\nSETBOLD 0\nT 55 0 12 345 ' +
                order.packgeName +
                ' \nSETMAG 1 1\nSETBOLD 1\nT 24 0 360 356 ' +
                order.printDate +
                ' \nSETBOLD 0\nT 24 0 20 412 收\nSETBOLD 0\nT 24 0 20 436 件\nSETBOLD 0\nT 24 0 20 460 信\nSETBOLD 0\nT 24 0 20 484 息\nSETBOLD 1\nT 24 0 76 424 ' +
                order.recMan +
                ' \nSETBOLD 1\nT 24 0 280 424 ' +
                order.recPhone +
                ' \nSETBOLD 1\nT 24 0 76 453 ' +
                order.firstRecAddr +
                ' \nSETBOLD 1\nT 24 0 76 477 ' +
                order.secondRecAddr +
                '\nSETBOLD 1\nT 24 0 76 501 ' +
                order.thirdRecAddr +
                ' \nSETBOLD 0\nT 24 0 20 524 寄\nSETBOLD 0\nT 24 0 20 548 件\nSETBOLD 0\nT 24 0 20 572 信\nSETBOLD 0\nT 24 0 20 596 息\nSETBOLD 0\nT 20 0 72 536 ' +
                order.sendMan +
                '\nSETBOLD 0\nT 20 0 280 536 ' +
                order.sendPhone +
                ' \nSETBOLD 0\nT 20 0 72 566 ' +
                order.firstSendAddr +
                ' \nSETBOLD 0\nT 20 0 72 586 ' +
                order.secondSendAddr +
                ' \nSETBOLD 0\nT 20 0 72 606 ' +
                order.thirdSendAddr +
                ' \nSETBOLD 0\nT 24 0 20 688 服\nSETBOLD 0\nT 24 0 20 712 务\nSETBOLD 0\nT 55 0 76 654 内容品名：\nSETBOLD 0\nT 55 0 150 654 ' +
                order.goods +
                ' \nSETBOLD 0\nT 55 0 76 678 计费重量：' +
                order.weight +
                '（kg）\nSETBOLD 0\nT 55 0 76 702 声明价值：￥\nSETBOLD 0\nT 55 0 76 726 代收金额：￥' +
                order.collectionMoney +
                '\nSETBOLD 0\nT 24 0 304 636 签收人/ 签收时间\nSETBOLD 1\nT 32 0 440 720 已验视'; //12位运单号

            if (billCode.length == 12) {
                instructs = instructs + '\nBARCODE 128 3 1 90 80 112 ' + billCode;
            } else if (billCode.length == 14) {
                //14位
                instructs = instructs + '\nBARCODE 128 3 1 90 64 112 ' + billCode;
            } else {
                //16位
                instructs = instructs + '\nBARCODE 128 3 1 90 38 112 ' + billCode;
            }

            instructs =
                instructs +
                '\nLINE 0 904 560 904 1\nLINE 0 972 560 972 1\nLINE 0 1092 560 1092 1\nLINE 0 1120 560 1120 1\nLINE 280 904 280 1092 1\nLINE 224 1092 224 1168 1\nLINE 336 1092 336 1168 1\nLINE 448 1092 448 1168 1\nSETBOLD 0\nT 55 0 58 955 ' +
                order.showBillCode +
                '\nSETBOLD 0\nT 55 0 288 928 ' +
                order.tid +
                ' \nSETBOLD 0\nT 55 0 8 982 收件方信息\nSETBOLD 0\nT 55 0 8 1003 ' +
                order.recMan +
                order.recPhone +
                ' \nSETBOLD 0\nT 55 0 8 1024 ' +
                order.firstRecAddr +
                ' \nSETBOLD 0\nT 55 0 8 1040 ' +
                order.secondRecAddr +
                ' \nSETBOLD 0\nT 55 0 8 1056 ' +
                order.thirdRecAddr +
                ' \nSETBOLD 0\nT 55 0 288 982 寄件方信息\nSETBOLD 0\nT 55 0 288 1003 ' +
                order.sendMan +
                order.sendPhone +
                ' \nSETBOLD 0\nT 55 0 288 1024 ' +
                order.firstSendAddr +
                ' \nSETBOLD 0\nT 55 0 288 1040 ' +
                order.secondSendAddr +
                ' \nSETBOLD 0\nT 55 0 288 1056 ' +
                order.thirdSendAddr +
                ' \nSETBOLD 0\nT 55 0 80 1098 备注\nSETBOLD 0\nT 55 0 8 1138 ' +
                firstBuyerRemark +
                ' \nSETBOLD 0\nT 55 0 8 1154 ' +
                secondBuyerRemark +
                ' \nSETBOLD 0\nT 55 0 234 1098 计费重量(kg) \nSETBOLD 0\nT 55 0 240 1138 ' +
                order.weight +
                '\nSETBOLD 0\nT 55 0 346 1098 声明价值(￥) \nSETBOLD 0\nT 55 0 458 1098 代收金额(￥) \nSETBOLD 0\nT 55 0 464 1138 ' +
                order.collectionMoney +
                '\nSETBOLD 0\nSETBOLD 0\nSETBOLD 0\nBARCODE 128 1 1 40 8 910 ' +
                billCode +
                '\nLINE 0 1272 560 1272 1\nLINE 0 1392 560 1392 1\nLINE 0 1440 560 1440 1\nLINE 0 1508 560 1508 1\nLINE 280 1168 280 1392 1\nLINE 112 1392 112 1508 1\nLINE 224 1392 224 1508 1\nLINE 336 1392 336 1508 1\nLINE 448 1392 448 1508 1\nLINE 280 1508 280 1600 1\nSETBOLD 0\nT 55 0 40 1246 ' +
                order.showBillCode +
                '\nSETBOLD 0\nT 55 0 8 1280 收件方信息\nSETBOLD 0\nT 55 0 8 1304 ' +
                order.recMan +
                order.recPhone +
                ' \nSETBOLD 0\nT 55 0 8 1328 ' +
                order.firstRecAddr +
                ' \nSETBOLD 0\nT 55 0 8 1344 ' +
                order.secondRecAddr +
                ' \nSETBOLD 0\nT 55 0 8 1360 ' +
                order.thirdRecAddr +
                ' \nSETBOLD 0\nT 55 0 288 1280 寄件方信息\nSETBOLD 0\nT 55 0 288 1304 ' +
                order.sendMan +
                order.sendPhone +
                ' \nSETBOLD 0\nT 55 0 288 1328 ' +
                order.firstSendAddr +
                ' \nSETBOLD 0\nT 55 0 288 1344 ' +
                order.secondSendAddr +
                ' \nSETBOLD 0\nT 55 0 288 1360 ' +
                order.thirdSendAddr +
                ' \nSETBOLD 0\n  T 55 0 20 1408 内容品名\nSETBOLD 0\nT 55 0 8 1448 ' +
                firstGoodsName +
                ' \nSETBOLD 0\nT 55 0 8 1464 ' +
                secondGoodsName +
                ' \nSETBOLD 0\nT 55 0 8 1480 ' +
                thirdGoodsName +
                ' \nSETBOLD 0\nT 55 0 122 1408 计费重量(kg) \nSETBOLD 0\nT 55 0 128 1448 ' +
                order.weight +
                '\nSETBOLD 0\nT 55 0 234 1408 声明价值(￥) \nSETBOLD 0\nT 55 0 346 1408 代收金额(￥) \nSETBOLD 0\nT 55 0 352 1448 ' +
                order.collectionMoney +
                '\nSETBOLD 0\nT 55 0 458 1408 运费(￥) \nSETBOLD 0\nSETBOLD 0\nSETBOLD 0\nSETBOLD 0\nSETBOLD 0\nSETBOLD 0\nT 55 0 8 1518 打印时间\nSETBOLD 0\nT 55 0 8 1542 ' +
                order.printTime +
                ' \nSETBOLD 0\nT 55 0 288 1518 快递员签名/ 签名时间\nSETBOLD 0\nT 55 0 412 1552        月       日\nBARCODE 128 1 1 60 8 1184 ' +
                billCode +
                '\nFORM\nPRINT\n';
            console.log('instructs', instructs.length);
            let instructStr = await strUnicode2Ansi(instructs);
            console.log('instructStr', instructStr.length);

            while (instructStr.length > 20) {
                instructOrders.push(instructStr.substr(0, 20));
                instructStr = instructStr.substring(20, instructStr.length);
            }

            instructOrders.push(instructStr);
        }

        console.log('instructOrders', instructOrders.length);
        return instructOrders.map((instructSet, index) => {
            const result = encode64(instructSet);
            return result;
        });
    }

    async buildCPCLListForAndroid(orderList) {
            console.log('orderList', orderList);
            const me = this;
            var instructOrders = [];

            for (var i = 0; i < orderList.length; i++) {
                let order = orderList[i]; // let instructs = this.createCPCLString(order)

                let instructs = order.printCPCLToBase64;
                // let instructStr = await strUnicode2Ansi(instructs);
                console.log('instructs', instructs.length);

                while (instructs.length > 64) {
                    instructOrders.push(instructs.substr(0, 64));
                    instructs = instructs.substring(64, instructs.length);
                }
                instructOrders.push(instructs);
            }
        console.log('instructOrders', instructOrders.length);
            return instructOrders

            // return instructOrders.map((instructSet, index) => {
            //     const result = encode64(instructSet);
            //     return result;
            // });
        }


    async createCPCLList(order) {
        let lstResult = [];
        console.log('order', order); // let strCPCL = this.createCPCLString(order);

        let strCPCL = order.printCPCLToBase64;
        // let strAnsi = await strUnicode2Ansi(strCPCL);
        // let strResult = encode64(strAnsi);
        while (strCPCL.length > 100) {
            lstResult.push(strCPCL.substr(0, 100));
            strCPCL = strCPCL.substring(100, strCPCL.length);
        }
        lstResult.push(strCPCL);
        console.log('lstResult', lstResult.length);
        return lstResult;
    }

    createCPCLString(order) {
        //收件人地址处理
        let firstRecAddr = order.recAddress;
        let secondRecAddr = '';
        let thirdRecAddr = '';
        console.log('firstRecAddr  ', firstRecAddr);

        if (firstRecAddr != undefined) {
            if (firstRecAddr.length > 50) {
                firstRecAddr = firstRecAddr.substr(0, 50);
                console.log('firstRecAddr  000', firstRecAddr);
            }

            if (firstRecAddr.length > 18) {
                secondRecAddr = firstRecAddr.substr(17, firstRecAddr.length - 16);
                console.log('secondRecAddr  111', secondRecAddr);
                firstRecAddr = firstRecAddr.substr(0, 17);
                console.log('firstRecAddr  222', firstRecAddr);
            }

            if (secondRecAddr.length > 18) {
                thirdRecAddr = secondRecAddr.substr(17, secondRecAddr.length - 16);
                console.log('thirdRecAddr  333', thirdRecAddr);
                secondRecAddr = secondRecAddr.substr(0, 17);
                console.log('secondRecAddr  444', secondRecAddr);
            }
        }

        order.firstRecAddr = firstRecAddr;
        order.secondRecAddr = secondRecAddr;
        order.thirdRecAddr = thirdRecAddr; //发件人地址处理

        let firstSendAddr = order.sendAddress;
        let secondSendAddr = '';
        let thirdSendAddr = '';

        if (firstSendAddr != undefined) {
            if (firstSendAddr.length > 50) {
                firstSendAddr = firstSendAddr.substr(0, 50);
            }

            if (firstSendAddr.length > 18) {
                secondSendAddr = firstSendAddr.substr(17, firstSendAddr.length - 16);
                firstSendAddr = firstSendAddr.substr(0, 17);
            }

            if (secondSendAddr.length > 18) {
                thirdSendAddr = secondSendAddr.substr(17, secondSendAddr.length - 16);
                secondSendAddr = secondSendAddr.substr(0, 17);
            }
        }

        order.firstSendAddr = firstSendAddr;
        order.secondSendAddr = secondSendAddr;
        order.thirdSendAddr = thirdSendAddr; //商品信息处理

        let firstGoodsName = order.goods;
        let secondGoodsName = '';
        let thirdGoodsName = '';

        if (firstGoodsName != undefined) {
            if (firstGoodsName.length > 20) {
                firstGoodsName = firstGoodsName.substr(0, 20);
            }

            if (firstGoodsName.length > 8) {
                secondGoodsName = firstGoodsName.substr(7, firstGoodsName.length - 6);
                firstGoodsName = firstGoodsName.substr(0, 7);
            }

            if (secondGoodsName.length > 8) {
                thirdGoodsName = secondGoodsName.substr(7, secondGoodsName.length - 6);
                secondGoodsName = secondGoodsName.substr(0, 7);
            }
        } //备注处理

        let firstBuyerRemark = order.buyerRemark;
        let secondBuyerRemark = '';

        if (firstBuyerRemark != undefined) {
            if (firstBuyerRemark.length > 26) {
                firstBuyerRemark = firstBuyerRemark.substr(0, 26);
            }

            if (firstBuyerRemark.length > 14) {
                secondBuyerRemark = firstBuyerRemark.substr(13, firstBuyerRemark.length);
                firstBuyerRemark = firstBuyerRemark.substr(0, 13);
            }
        } //运单号

        let billCode = order.billCode;
        const me = this;
        let instructs = `! 0 560 560 1600 1\n`;
        instructs += `GAP-SENSE\n`;
        instructs += `LINE 0 96 560 96 1\n`;
        instructs += `LINE 0 256 560 256 1\n`;
        instructs += `LINE 0 336 560 336 1\n`;
        instructs += `LINE 0 400 560 400 1\n`;
        instructs += `LINE 0 520 560 520 1\n`;
        instructs += `LINE 0 624 560 624 1\n`;
        instructs += `LINE 64 400 64 768 1\n`;
        instructs += `LINE 280 336 280 400 1\n`;
        instructs += `LINE 280 624 280 768 1\n`;

        if (order.collectionMoney) {
            instructs += `SETMAG 3 4\n`;
            instructs += `SETBOLD 0\n`;
            instructs += `T 55 0 193 8 代收:￥${order.collectionMoney}\n`;
            instructs += `INVERSE-LINE 193 8 559 8 63\n`;
        } else {
            if (order.orderType == undefined || order.orderType.indexOf('普通订单') < 0) {
                instructs += `SETMAG 3 4\n`;
                instructs += `SETBOLD 0\n`;
                instructs += `T 55 0 260 8 ${order.orderType}\n`;
                instructs += `INVERSE-LINE 260 8 559 8 63\n`;
            } else {
                instructs += `SETMAG 2 2\n`;
                instructs += `SETBOLD 0\n`;
                instructs += `T 55 0 260 8 ${order.orderType}\n`;
            }
        }

        instructs += `SETMAG 1 1\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 24 0 120 72 ${order.tid}\n`; //12位运单号

        if (billCode.length == 12) {
            instructs += `SETMAG 2 2\n`;
            instructs += `SETBOLD 0\n`;
            instructs += `T 40 0 118 210 ${order.showBillCode}\n`;
        } else if (billCode.length == 14) {
            //14位
            instructs += `SETMAG 2 2\n`;
            instructs += `SETBOLD 0\n`;
            instructs += `T 40 0 84 210 ${order.showBillCode}\n`;
        } else {
            //16位
            instructs += `SETMAG 2 2\n`;
            instructs += `SETBOLD 0\n`;
            instructs += `T 40 0 54 210 ${order.showBillCode}\n`;
        } // instructs += `SETMAG 1 1\n`;

        instructs += `SETMAG 2 2\n`;
        instructs += `SETBOLD 1\n`;
        instructs += `T 40 0 118 272 ${order.bigPen}\n`; // instructs += `SETMAG 1 1\n`;

        instructs += `SETMAG 2 2\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 12 345 ${order.packgeName}\n`;
        instructs += `SETMAG 1 1\n`;
        instructs += `SETBOLD 1\n`;
        instructs += `T 24 0 360 356 ${order.printDate}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 24 0 20 412 收\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 24 0 20 436 件\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 24 0 20 460 信\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 24 0 20 484 息\n`;
        instructs += `SETBOLD 1\n`;
        instructs += `T 24 0 76 424 ${order.recMan}\n`;
        instructs += `SETBOLD 1\n`;
        instructs += `T 24 0 280 424 ${order.recPhone}\n`;
        instructs += `SETBOLD 1\n`;
        instructs += `T 24 0 76 453 ${order.firstRecAddr}\n`;
        instructs += `SETBOLD 1\n`;
        instructs += `T 24 0 76 477 ${order.secondRecAddr}\n`;
        instructs += `SETBOLD 1\n`;
        instructs += `T 24 0 76 501 ${order.thirdRecAddr}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 24 0 20 524 寄\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 24 0 20 548 件\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 24 0 20 572 信\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 24 0 20 596 息\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 20 0 72 536 ${order.sendMan}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 20 0 280 536 ${order.sendPhone}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 20 0 72 566 ${order.firstSendAddr}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 20 0 72 586 ${order.secondSendAddr}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 20 0 72 606 ${order.thirdSendAddr}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 24 0 20 688 服\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 24 0 20 712 务\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 76 654 内容品名：\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 146 654 ${order.goods} \n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 76 678 计费重量：${order.weight}（kg）\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 76 702 声明价值：￥\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 76 726 代收金额：￥${order.collectionMoney}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 24 0 304 636 签收人/签收时间\n`;
        instructs += `SETBOLD 1\n`;
        instructs += `T 32 0 440 720 已验视\n`; //12位运单号

        if (billCode.length == 12) {
            instructs += `BARCODE 128 3 1 90 80 112 ${billCode}\n`;
        } else if (billCode.length == 14) {
            //14位
            instructs += `BARCODE 128 3 1 90 64 112 ${billCode}\n`;
        } else {
            //16位
            instructs += `BARCODE 128 3 1 90 38 112 ${billCode}\n`;
        }

        instructs += `LINE 0 904 560 904 1\n`;
        instructs += `LINE 0 972 560 972 1\n`;
        instructs += `LINE 0 1092 560 1092 1\n`;
        instructs += `LINE 0 1120 560 1120 1\n`;
        instructs += `LINE 280 904 280 1092 1\n`;
        instructs += `LINE 224 1092 224 1168 1\n`;
        instructs += `LINE 336 1092 336 1168 1\n`;
        instructs += `LINE 448 1092 448 1168 1\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 58 955 ${order.showBillCode}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 288 928 ${order.tid}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 8 982 收件方信息\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 8 1003 ${order.recMan} ${order.recPhone}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 8 1024 ${order.firstRecAddr}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 8 1040 ${order.secondRecAddr}\n`;
        instructs += `T 55 0 8 1056 ${order.thirdRecAddr}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 288 982 寄件方信息\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 288 1003 ${order.sendMan} ${order.sendPhone}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 288 1024 ${order.firstSendAddr}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 288 1040 ${order.secondSendAddr}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 288 1056 ${order.thirdSendAddr}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 80 1098 备注\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 8 1138 ${firstBuyerRemark}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 8 1154 ${secondBuyerRemark}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 234 1098 计费重量(kg) \n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 240 1138 ${order.weight} \n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 346 1098 声明价值(￥)\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 458 1098 代收金额(￥) \n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 464 1138 ${order.collectionMoney} \n`; // instructs += `SETBOLD 0\n`;
        // instructs += `SETBOLD 0\n`;

        instructs += `SETBOLD 0\n`;
        instructs += `BARCODE 128 1 1 40 8 910 ${billCode}\n`;
        instructs += `LINE 0 1272 560 1272 1\n`;
        instructs += `LINE 0 1392 560 1392 1\n`;
        instructs += `LINE 0 1440 560 1440 1\n`;
        instructs += `LINE 0 1508 560 1508 1\n`;
        instructs += `LINE 280 1168 280 1392 1\n`;
        instructs += `LINE 112 1392 112 1508 1\n`;
        instructs += `LINE 224 1392 224 1508 1\n`;
        instructs += `LINE 336 1392 336 1508 1\n`;
        instructs += `LINE 448 1392 448 1508 1\n`;
        instructs += `LINE 280 1508 280 1600 1\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 40 1246 ${order.showBillCode}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 8 1280 收件方信息\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 8 1304 ${order.recMan} ${order.recPhone}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 8 1328 ${order.firstRecAddr}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 8 1344 ${order.secondRecAddr}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 8 1360 ${order.thirdRecAddr}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 288 1280 寄件方信息\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 288 1304 ${order.sendMan} ${order.sendPhone}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 288 1328 ${order.firstSendAddr}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 288 1344 ${order.secondSendAddr}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 288 1360 ${order.thirdSendAddr}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 20 1408 内容品名\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 8 1448 ${firstGoodsName}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 8 1464 ${secondGoodsName} \n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 8 1480 ${thirdGoodsName}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 122 1408 计费重量(kg) \n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 128 1448 ${order.weight} \n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 234 1408 声明价值(￥)\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 346 1408 代收金额(￥) \n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 352 1448 ${order.collectionMoney} \n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 458 1408 运费(￥)\n`; // instructs += `SETBOLD 0\n`;
        // instructs += `SETBOLD 0\n`;
        // instructs += `SETBOLD 0\n`;
        // instructs += `SETBOLD 0\n`;
        // instructs += `SETBOLD 0\n`;

        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 8 1518 打印时间\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 8 1542 ${order.printTime}\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 288 1518 快递员签名/签名时间\n`;
        instructs += `SETBOLD 0\n`;
        instructs += `T 55 0 412 1552        月       日\n`;
        instructs += `BARCODE 128 1 1 60 8 1184 ${billCode}\n`;
        instructs += `FORM\n`;
        instructs += `PRINT\n`;
        return instructs;
    }
}

export { Printer, BleWrapper, BleUtil };
