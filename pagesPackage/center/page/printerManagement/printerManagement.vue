<template>
    <block>
        <view class="container">
            <!-- 长连接设置 -->
            <view class="connect-mode-wap">
                <view class="tips-wap">
                    <view class="tips-title">打印机开启长连接模式</view>
                    <view class="tips-content">连接期间，他人无法连接上该打印机</view>
                </view>
                <switch class="switch" :checked="keepAlived" @change="onChange" size="24px" color="#0699EE" />
            </view>

            <!-- 当前打印机 -->
            <view class="added" v-if="userLastPrinter.deviceId">
                <view class="addedHeader">
                    <text class="addedTitle">已配对设备</text>
                </view>
                <view class="addedMain">
                    <view class="printerList" @tap="linkPrinter" :data-item="userLastPrinter">
                        <view class="left_item">
                            <view class="printer-name">
                                {{ userLastPrinter.flag == 0 ? '蓝' : '云' }} {{ userLastPrinter.deviceLabel || userLastPrinter.name }}
                                {{ userLastPrinter.flag == 0 ? (userLastPrinter.deviceMac ? '(' + userLastPrinter.deviceMac + ')' : '') : '' }}
                            </view>
                            <view class="template-name">{{ printTemplate.templateName }}</view>
                        </view>
                        <view class="right_item" style="color: #0699EE">
                            {{ userLastPrinter.isLink ? '已连接' : '未连接' }}
                            <image class="icon" src="/static/pages/images/info_circle.png" :data-printer="userLastPrinter" @tap.stop.prevent="printerSetting" />
                        </view>
                    </view>
                </view>
            </view>

            <!-- 已添加打印机 -->
            <view class="added">
                <view class="addedHeader">
                    <text class="addedTitle">添加设备</text>
                    <text class="connected-help" @tap="connectedHelp">连接帮助</text>
                </view>

                <view class="addedMain" v-if="userLastPrinter.deviceId !== item.deviceId" :data-printer="item" v-for="(item, index) in printerList" :key="index">
                    <view class="printerList" @tap.stop.prevent="linkPrinter" :data-item="item">
                        <view class="left_item">
                            <view class="printer-name">
                                {{ item.flag > 0 ? '云' : '蓝' }} {{ item.deviceLabel || item.name }} {{ item.flag == 0 ? '(' + item.deviceMac + ')' : '' }}
                            </view>
                            <view class="template-name" v-if="item.hasConnected">最近连接</view>
                        </view>
                        <text class="right_item" style="color: #666666">添加</text>
                    </view>
                </view>
            </view>

            <view class="loading" v-if="isSearch">
                <image src="/static/pages/images/loading.gif" />
                <text>搜索中</text>
            </view>

            <!-- 无打印机 -->
            <view class="tips" v-if="printerList.length > 0 || isSearch">
                <text class="tips_ps">你还没有添加打印机信息</text>
                <view class="tip_help">
                    <text>如何添加打印机?</text>
                    <text>蓝牙打印机：点击下方的【搜索添加打印机】，到添加蓝牙打印机界面，通过手机蓝牙搜索附近的蓝牙打印机，添加成功后使用。</text>
                    <text>云打印机：点击下方的【扫码添加云打印机】，扫描云打印机二维码，绑定添加成功后使用。</text>
                </view>
            </view>

            <!-- 云打印机说明 -->
            <view class="instructions" @tap.stop.prevent="jump">
                <image class="feedback" src="/static/pages/images/feedback.png"></image>
                <text>云打印机说明</text>
            </view>

            <!-- 底部按钮区 -->
            <view class="btn_bottom_fixed">
                <button @tap.stop.prevent="scanCodeToAddCloudPrinter" data-cloud-Print="1">扫码添加云打印机</button>
                <!-- <button catchtap='startScan'>搜索蓝牙打印机</button> -->
                <button v-if="!isSearch" @tap.stop.prevent="startScan">搜索蓝牙打印机</button>
                <button v-else @tap.stop.prevent="stopBluetoothDevicesDiscovery">停止搜索</button>
            </view>
        </view>

        <!-- 授权弹窗 -->
        <van-popup :show="authVisible" custom-class="popup" position="bottom" @touchmove.native.stop.prevent="touchmove" @close="closeAuthPopup" @click-overlay="closeAuthPopup">
            <view class="authPrinterTotol">
                <view class="closePopup" @tap="closeAuthPopup">x</view>
                <view class="authText">欢迎使用中通快递管家</view>
                <button class="authWxLogin" open-type="getUserInfo" @getuserinfo="getUserInfo" lang="zh_CN">
                    <image src="/static/images/wxIco.png" class="wxIco"></image>
                    <view>微信授权</view>
                </button>
            </view>
        </van-popup>
    </block>
</template>

<script>
import vanPopup from '../../../../components/popup/index';
import {
    queryDeviceDeploy,
    deleteDeviceDeploy,
    cloudPrintScan,
    updateDeviceLabel,
    wxGetUserInfo,
    login,
    miniappLogin,
    setBuriedPoint,
    wxLogin
} from '../../../../utils/service.js';
import { BleUtil } from '../../../../service/blePrinter';
import { isBlank, getQueryVariable } from '../../../../utils/util.js';
import regeneratorRuntime from '../../../../libs/regenerator';
const app = getApp();
var scanTimeout = null;
const bleUtil = new BleUtil();
export default {
    components: {
        vanPopup
    },
    data() {
        return {
            /**
             * 当前显示列表
             */
            printerList: [],

            /**
             * 搜索到的设备列表
             */
            foundDevices: [],

            /**
             * 已添加的打印机列表，通过接口查询
             */
            devices: [],

            setPrinterNameVisible: false,
            printerName: '',
            from: '',
            userLastPrinter: null,
            isSearch: false,

            printTemplate: {
                templateName: ''
            },

            /**
             * 保持蓝牙长连接
             */
            keepAlived: true,

            authVisible: false
        };
    },
	onBackPress(event){
		// #ifndef MP-WEIXIN
		let lastPage = getCurrentPages()[getCurrentPages().length - 2];
		lastPage.setData({
			refreshFlag: true
		});
		console.log(event)
		// #endif
	},

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        if (options.from) {
            this.setData({
                from: options.from
            });
        }

        this.setData({
            keepAlived: app.globalData.store.getters.keepAlived
        });

        if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
            return;
        }

        if (app.globalData.store.getters.connectedPrinter && app.globalData.store.getters.connectedPrinter.flag == 0) {
            bleUtil.getBluetoothDevices((devices) => {
                // 停止搜索变量赋值
                this.setData({
                    foundDevices: devices
                });
                this.refreshPrinter();
            });
        } else {
            this.doSearch();
        }
    },
    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload: function () {
		let lastPage = getCurrentPages()[getCurrentPages().length - 2];
		lastPage.setData({
			refreshFlag: true
		});
        this.stopBluetoothDevicesDiscovery();
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
        this.onShowClone3389();
    },
    methods: {
        /**
         * 生命周期函数--监听页面显示
         */
        onShowClone3389: function () {
            this.refreshUserLasePrinter();

            if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                return;
            }

            this.getPrinterList();
        },

        handleUserAuth: function () {
            if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                wxGetUserInfo().then((res) => {
                    if (!res) {
                        this.setData({
                            authVisible: true
                        });
                        return false;
                    } else {
                        wxLogin()
                            .then((res) => miniappLogin(res))
                            .then((res) => {
                                if (!res) {
                                    uni.showModal({
                                        title: '温馨提示',
                                        content: '登录后才可进行更多操作，请登录',
                                        cancelText: '暂不登录',
                                        confirmText: '立即登录',
                                        cancelColor: '#333333',
                                        confirmColor: '#0699EE',
                                        success: function (res) {
                                            uni.hideLoading();

                                            if (res.confirm) {
                                                uni.navigateTo({
                                                    url: '/pages/authorization/authorization'
                                                });
                                            } else if (res.cancel) {
                                                //
                                            }
                                        }
                                    });
                                    return false;
                                }

                                return true;
                            });
                    }
                });
                return false;
            }

            return true;
        },

        getUserInfo: function (e) {
            if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
                uni.hideLoading();
                this.closeAuthPopup();
                console.log('用户拒绝授权');
                return;
            }

            login().then(() => {
                wxGetUserInfo().then(() => {
                    this.onShowClone3389({});
                });
                this.closeAuthPopup();
                let params = {
                    eventId: '00002'
                };
                setBuriedPoint(params);
            });
        },

        // 关闭授权弹窗
        closeAuthPopup: function () {
            this.setData({
                authVisible: false
            });
        },

        doSearch: function () {
            const that = this; //判断用户微信版本是否支持蓝牙

            if (!app.globalData.supportBlue) {
                // 开始搜索变量赋值
                that.showModal('您当前微信版本太低，请升级到最新版本使用');
                return;
            }

            this.setData({
                isSearch: true
            });
            bleUtil
                .checkBluetoothAdapterAvailable()
                .then((res) => {
					console.log(res)
                    if (res.available) {
                        scanTimeout = setTimeout(function () {
                            that.stopBluetoothDevicesDiscovery();

                            if (that.foundDevices.length == 0) {
                                that.showModal('附近没有搜索到打印机，请尝试重启打印机');
                            }
                        }, 15000);
                        bleUtil.startDiscovery(
                            false,
                            (devices) => {
                                // 停止搜索变量赋值
                                that.setData({
                                    foundDevices: devices
                                });
                                that.refreshPrinter();
                            },
                            () => {
                                that.showModal('手机蓝牙未开启,请前往开启');
                                that.endSearch();
                                that.clearScanTimeout();
                            }
                        );
                    } else {
                        that.showModal('手机蓝牙未开启,请前往开启');
                        that.endSearch();
                    }
                })
                .catch((err) => {
					console.log(err)
                    that.showModal('手机蓝牙未开启,请前往开启');
                    that.endSearch();
                });
        },

        showModal: function (errMsg, title) {
            uni.showModal({
                showCancel: false,
                title: title ? title : '提示',
                content: errMsg,
                confirmColor: '#0699EE'
            });
        },

        /**
         * 设置打印机长连接开关
         */
        onChange: function (e) {
            // 需要手动对 keepAlived 状态进行更新
            this.setData({
                keepAlived: e.detail.value
            });
            uni.setStorageSync('keepAlived', {
                keepAlived: e.detail.value
            });
            app.globalData.store.dispatch('setState', {
                keepAlived: e.detail.value
            });
        },

        // 开始搜索
        startScan: async function (e) {
            app.mtj.trackEvent('scan_printer');
            await bleUtil.closeBL();
            this.doSearch();
        },

        /**
         * 停止搜索&更新状态
         */
        stopBluetoothDevicesDiscovery() {
            app.mtj.trackEvent('stop_scan_printer');

            if (this.isSearch) {
                this.clearScanTimeout();
                this.endSearch();
                uni.stopBluetoothDevicesDiscovery();
            }
        },

        // 结束搜索时更新状态
        endSearch: function () {
            this.setData({
                isSearch: false
            });
        },

        /**
         * 清除搜索定时器
         */
        clearScanTimeout: function () {
            if (scanTimeout != null) {
                clearTimeout(scanTimeout);
                scanTimeout = null;
            }
        },

        /**
         *  打印机设置
         */
        printerSetting: function (e) {
            uni.navigateTo({
                url: '../printerSetting/printerSetting'
            });
        },

        /**
         * 连接打印机
         */
        linkPrinter: async function (e) {
            if (!this.handleUserAuth()) {
                return;
            }

            let printer = (e.currentTarget && e.currentTarget.dataset.item) || e;

            if (printer.deviceId == (app.globalData.store.getters.connectedPrinter && app.globalData.store.getters.connectedPrinter.deviceId)) {
                return;
            }

            if (!printer.flag || printer.flag == 0) {
                this.stopBluetoothDevicesDiscovery(); // 生成连接蓝牙需要的参数

                printer['characteristic'] = {
                    indicate: null,
                    notify: null,
                    read: null,
                    write: null
                };
                printer['serviceId'] = null; // 连接蓝牙

                await bleUtil.closeBL();
                bleUtil
                    .createBLEConnection(printer)
                    .then((res) => {
                        this.saveDeviceDeploy(printer);
                        this.refreshPrinter(this.isFromNewOrder); // 监听蓝牙连接状态

                        uni.onBLEConnectionStateChange((res) => {
                            console.log('蓝牙连接状态变化', res);

                            if (!res.connected) {
                                app.globalData.store.dispatch('setState', {
                                    connectedPrinter: null
                                });
                                this.refreshUserLasePrinter();
                            }
                        });
                    })
                    .catch((err) => {
                        let errMsg = (err && err.errMsg) || '';
                        let errCode = (err && err.errCode) || '';

                        if (errCode === 10001 || (errMsg && errMsg.indexOf('10001') >= 0)) {
                            uni.showModal({
                                showCancel: false,
                                title: '连接失败',
                                content: '手机蓝牙未开启,请前往开启',
                                confirmColor: '#0699EE'
                            });
                        } else {
                            uni.showModal({
                                showCancel: false,
                                title: '连接失败',
                                content: '请检查蓝牙打印设备 ‘是否开启’ 或 ‘是否在通信范围内’ 或 ‘是否有可用的服务’...',
                                cancelColor: '#333333',
                                confirmColor: '#0699EE'
                            });
                        }

                        console.warn('连接蓝牙失败');
                    });
            } else {
                if (app.globalData.store.getters && app.globalData.store.getters.connectedPrinter && (app.globalData.store.getters.connectedPrinter.flag == 0 || !app.globalData.store.getters.connectedPrinter.flag)) {
                    await bleUtil.closeBL();
                } // 如果是云打印机，只是进行当前连接打印机与上次使用打印机进行同步，这样打印机状态就变成已连接的云打印机了

                app.globalData.store.dispatch('setState', {
                    userLastPrinter: printer,
                    connectedPrinter: printer
                });
                uni.setStorageSync('userLastPrinter', printer);
				this.refreshPrinter(this.isFromNewOrder);
            }
        },

        isFromNewOrder: function () {
            if (this.from === 'newOrder') {
				let lastPage = getCurrentPages()[getCurrentPages().length - 2];
				lastPage.setData({
				    refreshFlag: true
				});
                uni.navigateBack({
                    delta: 1
                });
				return false
            }
        },

        /**
         * 获取后台存储的已添加的打印机列表，并显示连接状态
         */
        getPrinterList: function () {
            if (!this.handleUserAuth()) {
                return;
            } // 查询已添加的打印机列表

            queryDeviceDeploy({}).then(
                (res) => {
                    if (res.status) {
                        this.setData({
                            devices: res.result
                        });
                        this.refreshPrinter();
                    } else {
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true
                        });
                    }
                },
                (err) => {
                    console.warn('查询打印机列表失败', err);
                }
            );
        },

        /**
         * 刷新打印机列表
         */
        refreshPrinter: function (callback) {
            let that = this;
            let newPrinters = []; //搜索到的设备列表

            that.refreshUserLasePrinter(); //搜索到的设备（无序）

            that.foundDevices.forEach(function (e) {
                //最近使用的设备
                const idx = that.inArray(that.devices, 'deviceId', e.deviceId);

                if (idx > -1) {
                    let printer = that.devices[idx];
                    printer['name'] = e['name'];
                    e = printer;
                } //连接过的设备作标识

                if (idx > -1) {
                    e['hasConnected'] = true;
                } else {
                    e['hasConnected'] = false;
                } //排序用

                if (idx > -1) {
                    e['idx'] = idx;
                } else {
                    e['idx'] = 10000;
                }

                newPrinters.push(e);
            });
            let cloudPrinter = that.devices.filter(function (item, index, array) {
                if (item.flag > 0) {
                    item['idx'] = index;
                    item['hasConnected'] = true;
                }

                return item.flag > 0;
            });
            newPrinters = newPrinters.concat(cloudPrinter); //排序，最近连接过的打印机排在前面

            newPrinters.sort(function (a, b) {
                return a.idx - b.idx;
            });
            that.setData(
                {
                    printerList: newPrinters
                },
                () => {
                    if (callback) {
                        callback();
                    }
                }
            );
        },

        refreshUserLasePrinter: function () {
            let userLastPrinter =
                uni.getStorageSync('userLastPrinter') && uni.getStorageSync('userLastPrinter').deviceId
                    ? (userLastPrinter = uni.getStorageSync('userLastPrinter'))
                    : (userLastPrinter = null);

            if ((app.globalData.store.getters.connectedPrinter && app.globalData.store.getters.connectedPrinter.deviceId) == (userLastPrinter && userLastPrinter.deviceId)) {
                if (userLastPrinter) {
                    userLastPrinter['isLink'] = true;
                }
            } else {
                if (userLastPrinter) {
                    userLastPrinter['isLink'] = false;
                }
            }

            const printTemplate = uni.getStorageSync('printTemplate');
            this.setData({
                userLastPrinter: userLastPrinter,
                printTemplate: printTemplate
            });
        },

        inArray(arr, key, val) {
            for (let i = 0; i < arr.length; i++) {
                if (arr[i][key] === val) {
                    return i;
                }
            }

            return -1;
        },

        /**
         * 跳转连接帮助
         */
        connectedHelp: function () {
            uni.navigateTo({
                url: '../connectedHelp/connectedHelp'
            });
        },

        /**
         * 跳转云打印说明
         */
        jump: function () {
            uni.navigateTo({
                url: '../cloud/cloudPrinterInstructions'
            });
        },

        /**
         * 跳转添加蓝牙打印机
         */
        jumpAddBluetoothPrinter: function () {
            if (!this.handleUserAuth()) {
                return;
            }

            uni.navigateTo({
                url: '../addPrinter/addPrinter'
            });
        },

        /**
         * 解析扫描二维码得到的数据
         */
        getQueryVariable: function (search, variable) {
            var vars = search.split('&');

            for (var i = 0; i < vars.length; i++) {
                var pair = vars[i].split('=');

                if (pair[0] == variable) {
                    return pair[1];
                }
            }

            return '';
        },

        // 保存打印机信息
        saveDeviceDeploy(printer) {
            const params = {
                deviceId: printer.deviceId,
                deviceLabel: printer.deviceLabel || printer.name,
                pFlag: 0
            };
            cloudPrintScan(params)
                .then((res) => {
                    console.log(res);

                    if (res.status) {
                        this.getPrinterList();
                    } else {
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((e) => {});
        },

        /**
         * 扫码添加云打印机
         */
        scanCodeToAddCloudPrinter: function () {
            app.mtj.trackEvent('add_cloud_printer');

            if (!this.handleUserAuth()) {
                return;
            } // 调用微信扫码接口

            uni.scanCode({
                success: (res) => {
                    if (res.errMsg == 'scanCode:ok') {
                        if (this.validateCloudPrinterUrl(res.result)) {
                            const qrcodeId = getQueryVariable(res.result, 'qrcode') || null;
                            const deviceLabel = getQueryVariable(res.result, 'tag');
                            const flag = qrcodeId ? 2 : 1;
                            const deviceId = qrcodeId ? getQueryVariable(res.result, 'pid') : getQueryVariable(res.result, 'ID');
                            cloudPrintScan({
                                deviceLabel: deviceLabel,
                                deviceId: deviceId,
                                pFlag: flag,
                                qrcodeId: qrcodeId
                            })
                                .then(async (res) => {
                                    if (res.status) {
                                        await this.getPrinterList();
                                        this.linkPrinter({
                                            deviceLabel,
                                            deviceId,
                                            flag,
                                            qrcodeId
                                        });
                                        uni.setStorageSync('userLastPrinter', {
                                            deviceLabel,
                                            deviceId,
                                            flag,
                                            qrcodeId
                                        });
                                        uni.showToast({
                                            title: '添加成功',
                                            icon: 'none',
                                            mask: true
                                        });
                                    } else {
                                        uni.showToast({
                                            title: '添加失败',
                                            icon: 'error'
                                        });
                                    }
                                })
                                .catch((err) => {
                                    console.warn('扫描添加云打印机失败', err);
                                });
                        } else {
                            uni.showToast({
                                title: '请扫描正确的二维码',
                                icon: 'none',
                                mask: true
                            });
                        }
                    }
                }
            });
        },

        validateCloudPrinterUrl(url) {
            if (url.indexOf('tag') == -1) {
                return false;
            }

            if (url.indexOf('ID') == -1) {
                if (url.indexOf('pid') == -1 || url.indexOf('qrcode') == -1) {
                    return false;
                }
            }

            return true;
        },

        /**
         * 拦截页面滑动
         */
        touchmove: function () {
            return;
        }
    }
};
</script>
<style>
.popup {
    background: rgba(0, 0, 0, 0) !important;
}

.connect-mode-wap {
    margin-top: 20rpx;
    padding: 30rpx;
    background-color: #fff;
    display: flex;
    align-items: center;
}

.tips-wap {
    flex: 1;
}

.tips-title {
    font-size: 30rpx;
    color: #333333;
    line-height: 24px;
}

.tips-content {
    font-size: 24rpx;
    color: #999;
    margin-top: 20rpx;
    line-height: 24rpx;
}

.authPrinterTotol {
    width: 100%;
    /* margin: 0 auto 10px; */
    background-color: #fff;
    position: relative;
    padding-top: 80rpx;
    text-align: center;
    overflow: hidden;
}

.closePopup {
    position: absolute;
    right: 20rpx;
    top: 20rpx;
    font-size: 60rpx;
    padding: 0 25rpx;
    color: #ccc;
}

.authText {
    font-size: 36rpx;
    color: #333;
    margin: 30rpx 0;
}

.authWxLogin {
    width: 630rpx;
    height: 88rpx;
    line-height: 88rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 32rpx;
    background: #00bd64;
    color: #fff;
    margin: 50rpx auto 80rpx;
}

.wxIco {
    width: 45rpx;
    height: 45rpx;
    margin-right: 20rpx;
}

.container {
    height: 100%;
    background: #f4f4f4;
    padding-bottom: 110rpx;
}

text {
    font-size: 14px;
}

.addedHeader {
    display: flex;
    justify-content: space-between;
    width: 100%;
    padding: 40rpx 30rpx 20rpx;
    box-sizing: border-box;
}

.addedTitle {
    box-sizing: border-box;
    display: block;
    color: #838383;
}

.connected-help {
    box-sizing: border-box;
    display: block;
    color: #0699EE;
}

.addedMain {
    /* height: 100rpx; */
    padding: 0 30rpx;
    background: #fff;
    border-bottom: 1px solid #e6e6e6;
}

.addedMain:last-child {
    border-bottom: 1px solid #f4f4f4;
}

.printerList {
    display: flex;
    align-items: center;
    justify-content: center;
}

.left_item {
    flex: 1;
    margin: 18rpx 0;
}

.template-name {
    font-size: 24rpx;
    color: #999;
    margin-top: 10rpx;
}

.printer-name {
    flex: 1;
    color: #333;
    margin: 10rpx 0;
    font-size: 30rpx;
}

.right_item {
    display: flex;
    flex: 0 1 auto;
    text-align: right;
    font-size: 15px;
    align-items: center;
}

.icon {
    vertical-align: middle;
    width: 36rpx;
    height: 36rpx;
    margin-left: 16rpx;
    padding: 4rpx;
}

.loading {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 140rpx;
}

.loading image {
    width: 48rpx;
    height: 48rpx;
}

.loading text {
    font-size: 24rpx;
    color: #999999;
    margin-top: 20rpx;
}

.btn_bottom_fixed {
    position: fixed;
    bottom: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #fff;
    border-top: 1px solid #d9d9d9;
    width: 100%;
    height: 100rpx;
}

.btn_bottom_fixed > button {
    width: 336rpx;
    height: 80rpx;
    line-height: 80rpx;
    border: 0;
    background-color: none;
    border-radius: 10rpx;
    font-size: 32rpx;
}

.btn_bottom_fixed > button:after {
    border: none;
}

.btn_bottom_fixed > button:nth-child(1) {
    background: #fff;
    color: #0699EE;
    border: 1px solid #0699EE;
}

.btn_bottom_fixed > button:nth-child(2) {
    background-color: #0699EE;
    color: #fff;
}

.instructions {
    padding: 60rpx 30rpx;
    display: flex;
    align-items: center;
}

.instructions > image {
    width: 26rpx;
    height: 26rpx;
}

.instructions > text {
    color: #ff9515;
    margin-left: 10rpx;
}

.tips {
    padding: 0 20rpx;
}

.tips_ps {
    padding: 155rpx 0;
    display: block;
    text-align: center;
    color: #999;
    font-size: 16px;
}

.tip_help > text {
    display: block;
    line-height: 2;
    margin-bottom: 20rpx;
    color: #666;
}
</style>
