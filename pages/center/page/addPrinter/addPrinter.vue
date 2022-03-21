<template>
    <view class="container">
        <!-- 已添加打印机 -->
        <view class="added">
            <text class="addedTitle">附近的打印机</text>

            <view
                class="addedMain"
                :data-device-id="item.deviceId"
                @tap="createCtion"
                :data-item="item"
                :data-name="item.name || item.localName"
                v-for="(item, index) in devices"
                :key="index"
            >
                <text class="left_item">{{ item.name }}</text>

                <text class="right_item">点击添加</text>
            </view>
            <view class="search">{{ tip }}</view>
        </view>

        <view class="nowInstructions">
            <view class="title">现支持多个品牌打印机，如：</view>
            <view class="scrollViewBox">
                <scroll-view class="scrollView" scroll-x style="width: 100%; height: 200rpx; padding: 10rpx 20rpx">
                    <image :src="item" v-for="(item, index) in swiper" :key="index"></image>
                </scroll-view>
            </view>
        </view>

        <view class="instructions">
            <text>温馨提示:</text>
            <text>{{ title }}</text>
            <view class="configInstructions" @tap="configInstructions">
                <image class="feedback" src="/static/pages/images/feedback.png"></image>
                <text>配置说明</text>
            </view>
        </view>
        <view class="btnAddTap">
            <button type="default" v-if="!isSearch" @tap.stop.prevent="doSearch">重新搜索打印机</button>
            <button type="default" v-else @tap.stop.prevent="stopBluetoothDevicesDiscovery">停止搜索</button>
        </view>
    </view>
</template>

<script>
import { cloudPrintScan, queryUserLastPrinter, queryDeviceDeploy, getPrinterConfig } from '../../../../utils/service.js';
import util from '../../../../utils/util.js';
import { Printer, BleWrapper, BleUtil } from '../../../../service/blePrinter';
import regeneratorRuntime from '../../../../libs/regenerator';
const app = getApp();
export default {
    data() {
        return {
            devices: [],
            connected: false,
            chs: [],
            isSearch: false,
            isSearchText: '',
            tip: '',
            swiper: [],
            title: '',
            details: [],
            isSearchError: false,
            currentPrinter: {}
        };
    },
    onLoad: function () {
        getPrinterConfig({}).then((res) => {
            if (res.status) {
                this.setData({
                    swiper: res.result.titlePics,
                    title: res.result.title,
                    details: res.result.details
                });
            }
        });
        this.doSearch();
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    methods: {
        doSearch: function () {
            const that = this; //判断用户微信版本是否支持蓝牙

            if (!app.globalData.supportBlue) {
                // 开始搜索变量赋值
                that.setData({
                    isSearchError: true,
                    tip: '您当前微信版本太低，请升级到最新版本使用'
                });
                return;
            } //检测蓝牙是否开启

            uni.getBluetoothAdapterState({
                success: function (res) {
                    if (res.available) {
                        that.startSearch();
                        const ble = new BleUtil();
                        setTimeout(function () {
                            that.stopBluetoothDevicesDiscovery();
                            that.endSearch();

                            if (that.devices.length == 0) {
                                that.setData({
                                    tip: '未搜索到打印设备'
                                });
                            }
                        }, 10000);
                        ble.startDiscovery(
                            false,
                            (devices) => {
                                // 停止搜索变量赋值
                                that.setData({
                                    devices: devices
                                });
                            },
                            (res) => {
                                let errMsg = res.errMsg;
                                let errCode = res.errCode;

                                if (errMsg.indexOf('fail') >= 0 || (errCode && errCode.indexOf('10001') >= 0)) {
                                    errMsg = '蓝牙开关未开启或者手机不支持蓝牙功能';
                                } else if (errMsg.indexOf('10000') >= 0 || (errCode && errCode.indexOf('10000') >= 0)) {
                                    errMsg = '初始化小程序蓝牙模块失败,请打开蓝牙后重新操作';
                                }

                                if (errCode != undefined && errCode === 10008) {
                                    errMsg = '开启蓝牙适配器失败，请关闭蓝牙后重新打开连接';
                                }

                                that.setData({
                                    tip: errMsg
                                });
                            }
                        );
                    } else {
                        that.setData({
                            tip: '蓝牙开关未开启或者手机不支持蓝牙功能'
                        });
                    }
                },
                fail: function (res) {
                    that.setData({
                        tip: '蓝牙开关未开启或者手机不支持蓝牙功能'
                    });
                }
            });
        },

        // 添加
        createCtion(e) {
            const params = {
                deviceId: e.currentTarget.dataset.deviceId,
                deviceLabel: e.currentTarget.dataset.name,
                pFlag: 0
            };
            uni.showLoading({
                title: '加载中',
                mask: true
            });
            cloudPrintScan(params)
                .then((res) => {
                    console.log(res);

                    if (res.status) {
                        this.stopBluetoothDevicesDiscovery();
                        const lastPage = getCurrentPages()[getCurrentPages().length - 2];
                        lastPage.setData(
                            {
                                currentPrinter: {
                                    deviceId: e.currentTarget.dataset.deviceId,
                                    deviceLabel: e.currentTarget.dataset.name,
                                    flag: 0
                                }
                            },
                            async () => {
                                await lastPage.getPrinterList();
                                lastPage.linkPrinter();
                            }
                        );
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true
                        });
                        uni.navigateBack({
                            delta: -1
                        });
                    } else {
                        uni.hideLoading();
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((e) => {
                    uni.hideLoading();
                    reject(false);
                });
        },

        stopBluetoothDevicesDiscovery() {
            uni.stopBluetoothDevicesDiscovery();
            this.endSearch();

            if (this.devices.length == 0) {
                this.setData({
                    tip: '未搜索到打印设备'
                });
            }
        },

        closeBluetoothAdapter() {
            uni.closeBluetoothAdapter();
            this._discoveryStarted = false;
        },

        // 开始搜索
        startSearch: function () {
            this.setData({
                isSearch: true,
                tip: '搜索中...'
            });
            app.globalData.printerIsSearch = true;
        },

        // 停止搜索
        endSearch: function () {
            this.setData({
                isSearch: false,
                tip: ''
            });
            app.globalData.printerIsSearch = true;
        },

        //配置说明
        configInstructions: function () {
            uni.navigateTo({
                url: './configInstructions/configInstructions?details=' + encodeURIComponent(JSON.stringify(this.details))
            });
        }
    }
};
</script>
<style>
.container {
    height: 100%;
    background: #f4f4f4;
    padding-bottom: 110rpx;
}

text {
    font-size: 14px;
}
.added {
    height: 60%;
    margin-bottom: 120rpx;
}
.added .addedTitle {
    padding: 20rpx 0 20rpx 30rpx;
    box-sizing: border-box;
    display: block;
    color: #838383;
}

.addedMain {
    padding: 33rpx 30rpx;
    background: #fff;
    display: flex;
    border-bottom: 1px solid #d9d9d9;
}
.addedMain:active {
    opacity: 0.7;
}

.addedMain:last-child {
    border-bottom: 1px solid #f4f4f4;
}

.left_item {
    flex: 1;
}

.right_item {
    flex: 0 0 30%;
    text-align: right;
    color: #4f95f1;
}

.search {
    display: block;
    width: 100%;
    text-align: center;
    padding: 50rpx 0;
    font-size: 15px;
    color: #333333;
}
.instructions {
    padding: 0 20rpx;
}
.instructions > text {
    display: block;
    line-height: 2;
    color: #666666;
}

.btnAddTap {
    width: 100%;
    height: 100rpx;
    background: #fff;
    position: fixed;
    bottom: 0;
    border-top: 1px solid #d9d9d9;
}
.btnAddTap > button {
    background: #4f95f1;
    color: #fff;
    position: fixed;
    height: 80rpx;
    line-height: 80rpx;
    width: 90%;
    bottom: 10rpx;
    left: 0;
    right: 0;
}

.nowInstructions {
    background: #fff;
    color: #999;
    font-size: 28rpx;
    padding: 10rpx 0;
}

.nowInstructions .title {
    padding: 0 20rpx;
    border-bottom: 2rpx solid #999;
    line-height: 50rpx;
}

.nowInstructions image {
    width: 180rpx;
    height: 180rpx;
    margin-right: 20rpx;
    display: inline-block;
}

.configInstructions {
    /* font-size: 28rpx; */
    display: flex;
    align-items: center;
}

.configInstructions > image {
    width: 26rpx;
    height: 26rpx;
}

.configInstructions > text {
    color: #ff9515;
    margin-left: 10rpx;
}

.scrollViewBox {
    overflow: hidden;
    white-space: nowrap;
    width: 750rpx;
}
</style>
