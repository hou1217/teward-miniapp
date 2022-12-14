<template>
    <block>
        <!-- pages/printer-setting/printer-setting.wxml -->
        <view class="page-wap">
            <!-- 打印机名称 -->
            <view class="container-view">
                <view class="item">
                    <text style="color: #333333">
                        {{ userLastPrinter.flag == 0 ? '蓝' : '云' }} {{ userLastPrinter.deviceLabel || userLastPrinter.name }}
                        {{ userLastPrinter.flag == 0 ? (userLastPrinter.deviceMac ? '(' + userLastPrinter.deviceMac + ')' : '') : '' }}
                    </text>
                    <image class="edit-icon" @tap="editPrinterName" src="/static/pages/images/bianji@3x.png"></image>
                </view>
            </view>

            <!-- 设置模版 -->
<!--            <view class="containerTitle">使用模版</view>

            <view class="container-view" v-for="(item, index) in templateArray" :key="index">
                <view class="item" @tap="setTemplate" :data-item="item" :data-index="index">
                    <view>
                        <view>
                            <text style="color: #333333">{{ item.templateName }}</text>
                        </view>
                        <view v-if="item.templateType === 74">
                            <text class="template-notice">星联件将按标快业务运输，中通标快产品使用后会收取额外费用，请与合作网点确认收费标准。</text>
                        </view>
                    </view>
                    <image class="icon" v-if="selectedIndex == index" src="/static/pages/images/icon_list_radio@3x.png"></image>
                    <image class="icon" v-else src="/static/pages/images/icon_list_nochoice@3x.png"></image>
                </view>
            </view> -->
        </view>

        <view class="button-wap">
            <button class="disConnectedBtn" @tap="disConnected">{{ userLastPrinter.isLink ? '断开连接' : '连接打印机' }}</button>
            <button class="deleBtn" @tap="delePrinter">删除打印机</button>
        </view>

        <!-- 设置打印机弹窗 -->
        <van-popup
            :show="setPrinterNameVisible"
            position="center"
            @touchmove.native.stop.prevent="touchmove"
            @close="cancelSetPrinterName"
            @click-overlay="cancelSetPrinterName"
            custom-class="setupPinterPoput"
        >
            <view class="setupPrinterTotol">
                <text>设置打印机名称</text>
                <input placeholder="请输入打印机名称" type="text" maxlength="16" :value="printerName" @input="listenPrinterName" />
            </view>
            <view class="setupPrinterTotol_btn">
                <text @tap.stop.prevent="cancelSetPrinterName">取消</text>
                <text @tap.stop.prevent="confirmSetPrinterName">确认</text>
            </view>
        </van-popup>
    </block>
</template>

<script>
import vanPopup from '../../../../components/popup/index';
// pages/printer-setting/printer-setting.js
import { queryDeviceDeploy, deleteDeviceDeploy, updateDeviceLabel, queryMiniTemplates, setBuriedPoint, cloudPrintScan } from '../../../../utils/service.js';
import { isBlank } from '../../../../utils/util.js';
import { BleUtil } from '../../../../service/blePrinter';
import regeneratorRuntime from '../../../../libs/regenerator';
const bleUtil = new BleUtil();
const app = getApp();
export default {
    components: {
        vanPopup
    },
    data() {
        return {
            templateArray: [],
            selectedIndex: 0,
            printerName: '',
            printerId: '',
            setPrinterNameVisible: false,
            userLastPrinter: {
                flag: 0,
                deviceLabel: '',
                name: '',
                deviceMac: false,
                isLink: false
            }
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        this.getTemplate();
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {},
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
        this.refreshPrinter();
    },
    /**
     * 生命周期函数--监听页面隐藏
     */
    onHide: function () {},
    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload: function () {},
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {},
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {},
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {},
    methods: {
        /**
         * 设置打印模版
         */
        setTemplate(e) {
            let printTemplate = e.currentTarget.dataset.item;

            if (printTemplate.templateName.indexOf('一联单') !== -1) {
                let params = {
                    eventId: '45002'
                };
                setBuriedPoint(params);
            }

            uni.setStorageSync('printTemplate', printTemplate);
            this.setData({
                selectedIndex: e.currentTarget.dataset.index
            });
        },

        /**
         * 获取打印模版
         */
        getTemplate() {
            queryMiniTemplates({})
                .then((res) => {
                    if (res.status) {
                        this.setData({
                            templateArray: res.result
                        });
                        const printTemplate = uni.getStorageSync('printTemplate');

                        for (let i = 0; i < res.result.length; i++) {
                            if ((printTemplate && res.result[i].templateId === printTemplate.templateId) || (!printTemplate && res.result[i].systemDefault)) {
                                this.setData({
                                    selectedIndex: i
                                });
                            }
                        }
                    } else {
                        uni.showToast({
                            title: res.message,
                            icon: 'error',
                            duration: 1500
                        });
                    }

                    console.log(res);
                })
                .catch((err) => {
                    console.log(err);
                });
        },

        /**
         * 连接打印机
         */
        linkPrinter: async function () {
            let printer = this.userLastPrinter;

            if (!printer.flag || printer.flag == 0) {
                // 生成连接蓝牙需要的参数
                printer['characteristic'] = {
                    indicate: null,
                    notify: null,
                    read: null,
                    write: null
                };
                printer['serviceId'] = null;
                printer['name'] = printer.deviceLabel || printer.name; // 连接蓝牙

                await bleUtil.closeBL();
                await bleUtil
                    .createBLEConnection(printer)
                    .then((res) => {
                        // 监听蓝牙连接状态
                        uni.onBLEConnectionStateChange((res) => {
                            console.log('蓝牙连接状态变化', res);

                            if (!res.connected) {
                                app.globalData.store.dispatch('setState', {
                                    connectedPrinter: null
                                });
                            }
                        });
                    })
                    .catch((err) => {
                        let errMsg = (err && err.errMsg) || '';
                        let errCode = (err && err.errCode) || '';

                        if (errMsg.indexOf('fail') >= 0 || (errCode && errCode.indexOf('10001') >= 0)) {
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
                }

                app.globalData.store.dispatch('setState', {
                    userLastPrinter: printer,
                    connectedPrinter: printer
                });
                uni.setStorageSync('userLastPrinter', printer);
            }

            this.refreshPrinter();
        },

        /**
         * 断开打印机连接
         */
        disConnected(e) {
            if (this.userLastPrinter.isLink) {
                this.unlinkPrinter();
            } else {
                this.linkPrinter();
            }
        },

        /**
         * 断开打印机连接
         */
        unlinkPrinter: function () {
            if (this.userLastPrinter.flag == 0) {
                bleUtil.closeBL().then((res) => {
                    uni.navigateBack();
                });
            } else {
                app.globalData.store.dispatch('setState', {
                    connectedPrinter: null
                });
                uni.navigateBack();
            }
        },

        /**
         * 删除打印机
         */
        delePrinter(e) {
            uni.showModal({
                title: '提示',
                content: '确认删除该打印机？',
                success: (res) => {
                    if (res.confirm) {
                        bleUtil.closeBL().then((res) => {});
                        this.deletePrinter();
                    } else if (res.cancel) {
                        console.log('用户点击取消');
                    }
                }
            });
        },

        /**
         * 删除打印机
         */
        deletePrinter: async function () {
            const res = await deleteDeviceDeploy({
                deviceId: this.userLastPrinter ? this.userLastPrinter.deviceId : ''
            });

            if (!res.status) {
                uni.showToast({
                    title: '操作失败'
                });
            } else {
                if (app.globalData.store.getters.connectedPrinter && app.globalData.store.getters.connectedPrinter.deviceId == this.userLastPrinter.deviceId) {
                    this.unlinkPrinter();
                }

                app.globalData.store.dispatch('setState', {
                    userLastPrinter: null
                });
                uni.removeStorage({
                    key: 'userLastPrinter'
                });
                this.setData({
                    userLastPrinter: null
                });
                uni.showToast({
                    title: '删除成功',
                    icon: 'none',
                    mask: true
                });
                uni.navigateBack();
            }
        },

        /**
         * 监听打印机名称输入
         */
        listenPrinterName(e) {
            this.setData({
                printerName: e.detail.value
            });
        },

        /**
         * 确认修改打印机名称
         */
        confirmSetPrinterName: function () {
            if (isBlank(this.printerName)) {
                return;
            }

            updateDeviceLabel({
                request: JSON.stringify({
                    deviceID: this.userLastPrinter.deviceId,
                    deviceLabel: this.printerName
                })
            })
                .then((res) => {
                    if (res.status) {
                        uni.showToast({
                            title: '更新成功',
                            icon: 'none',
                            mask: true
                        });
                        const userLastPrinter = this.userLastPrinter;
                        userLastPrinter.deviceLabel = this.printerName;
                        this.setData({
                            setPrinterNameVisible: false,
                            printerName: '',
                            userLastPrinter: userLastPrinter
                        });
                        uni.setStorage({
                            key: 'userLastPrinter',
                            data: userLastPrinter
                        });
                    } else {
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((res) => {
                    console.warn('更新打印机名称失败', res);
                });
        },

        /**
         * 修改打印机名称
         */
        editPrinterName(e) {
            this.setData({
                setPrinterNameVisible: true,
                printerName: this.userLastPrinter.deviceLabel
            });
        },

        /**
         * 取消修改打印机名称
         */
        cancelSetPrinterName: function () {
            this.setData({
                setPrinterNameVisible: false
            });
        },

        refreshPrinter: function () {
            let userLastPrinter = uni.getStorageSync('userLastPrinter') && uni.getStorageSync('userLastPrinter').deviceId ? uni.getStorageSync('userLastPrinter') : null;

            if (app.globalData.store.getters.connectedPrinter && app.globalData.store.getters.connectedPrinter.deviceId == userLastPrinter.deviceId) {
                userLastPrinter['isLink'] = true;
            } else {
                userLastPrinter['isLink'] = false;
            }

            this.setData({
                userLastPrinter: userLastPrinter
            });
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style>
/* pages/printer-setting/printer-setting.wxss */

.page-wap {
    padding-top: 40rpx;
}

.edit-icon {
    width: 36rpx;
    height: 36rpx;
}

.containerTitle {
    font-size: 24rpx;
    color: #666666;
    padding: 40rpx 0 20rpx 30rpx;
}

.container-view {
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    font-size: 30rpx;
    font-weight: 400;
    box-sizing: border-box;
    padding: 20rpx 30rpx;
}

.item {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    width: 100%;
}

.icon {
    width: 40rpx;
    height: 40rpx;
    flex-shrink: 0;
    margin-left: 20rpx;
}
.template-notice {
    color: #ff9515;
    font-size: 24rpx;
    margin-top: 6rpx;
}

.button-wap {
    margin: 70rpx 30rpx;
}

.button-wap button {
    width: 100%;
    font-weight: normal;
    font-size: 32rpx;
    height: 88rpx;
    line-height: 88rpx;
    border-radius: 10rpx;
    padding: 0px 20px;
}

.button-wap .disConnectedBtn {
    background-color: #0699EE;
    color: #fff;
}

.deleBtn {
    border: 1px solid #ff7e00;
    color: #ff7e00;
    margin-top: 30rpx;
}

.setupPinterPoput {
    width: 70%;
    background-color: #fff !important;
    border-radius: 10px;
}

.setupPrinterTotol {
    padding: 37rpx 40rpx 0 40rpx;
    text-align: center;
}

.setupPrinterTotol > input {
    margin-top: 47rpx;
    border-bottom: 1px solid #d2d3d5;
    text-align: left;
    font-size: 15px;
    padding: 5px 0;
    margin-bottom: 47rpx;
}

.setupPrinterTotol_btn {
    display: flex;
    height: 103rpx;
    line-height: 103rpx;
    margin-top: 30rpx;
    border-top: 1px solid #d2d3d5;
}

.setupPrinterTotol_btn > text {
    flex: 1;
    text-align: center;
}

.setupPrinterTotol_btn > text:nth-child(2) {
    color: #4f95f1;
    border-left: 1px solid #d2d3d5;
}
</style>
