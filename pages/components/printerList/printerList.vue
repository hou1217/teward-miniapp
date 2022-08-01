<template>
    <!-- pages/components/printerList/printerList.wxml -->

    <view class="wap">
        <view class="title">
            <view style="position: relative; text-align: center">请选择打印机</view>
            <i-icon type="close" color="#333" :size="40" @tap.native.stop.prevent="closePrintShow" style="position: absolute; right: 30rpx; top: 30rpx" />
        </view>

        <view class="loading" v-if="devices.length == 0 && isSearch">
            <image src="/static/pages/images/loading.gif" />
            <view>搜索中</view>
        </view>

        <scroll-view scroll-y class="cont_box" v-else>
            <view class="cont" :data-item="item" @tap.stop.prevent="onPrinterLink" v-for="(item, index) in devices" :key="index">{{ item.name }}</view>
        </scroll-view>
    </view>
</template>

<script>
import iIcon from '@/components/icon/index';
// pages/components/printerList/printerList.js
import { BleUtil } from '../../../service/blePrinter';
import regeneratorRuntime from '../../../libs/regenerator';
const bleUtil = new BleUtil();
var scanTimeout = null;
export default {
    components: {
        iIcon
    },
    data() {
        return {
            devices: [],
            isSearch: false
        };
    },
    /**
     * 组件的属性列表
     */
    props: {},
    mounted() {
        this.doSearch();
    },
    /**
     * 组件的方法列表
     */
    methods: {
        doSearch: function () {
            let that = this;
            that.setData({
                isSearch: true
            });
            scanTimeout = setTimeout(function () {
                that.clearScanTimeout();
                uni.stopBluetoothDevicesDiscovery();
                that.setData({
                    isSearch: false
                });

                if (that.devices.length == 0) {
                    //关闭弹窗
                    that.$emit('close');
                    uni.showModal({
                        title: '温馨提示',
                        content: '附近没有搜索到打印机，请尝试重启打印机',
                        cancelText: '设备管理',
                        confirmText: '我知道了',
                        cancelColor: '#3B95FA',
                        confirmColor: '#999999',
                        success: function (res) {
                            uni.hideLoading();

                            if (res.confirm) {
                            } else if (res.cancel) {
                                uni.navigateTo({
                                    url: '/pagesPackage/center/page/printerManagement/printerManagement'
                                });
                            }
                        }
                    });
                }
            }, 10000);
            bleUtil.startDiscovery(
                false,
                (devices) => {
                    // 停止搜索变量赋值
                    that.setData({
                        devices: devices
                    });
                },
                () => {
                    that.clearScanTimeout();
                    that.setData({
                        isSearch: false
                    });
                }
            );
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
        closePrintShow: function (e) {
            this.setData({
                isSearch: false
            });
            this.$emit('close');
        },
        onPrinterLink: function (e) {
            const ds = e.currentTarget.dataset.item;
            this.$emit('linkPrinter', {
                detail: ds
            });
        }
    }
};
</script>
<style>
/* pages/components/printerList/printerList.wxss */

.wap {
    width: 300px;
    border-radius: 20rpx;
    background-color: white;
    padding-bottom: 40rpx;
}

.title {
    display: inline-block;
    width: 100%;
    justify-content: space-between;
    font-size: 34rpx;
    font-weight: bold;
    color: #333;
    border-bottom: 2rpx solid #dcdcdc;
    padding: 32rpx 0;
}

.cont_box {
    max-height: 480rpx;
    min-height: 288rpx;
}

.cont {
    width: 100%;
    height: 96rpx;
    line-height: 96rpx;
    color: #666;
    font-size: 30rpx;
    text-align: center;
    border-bottom: 1px solid #dcdcdc;
}

/* .cont:not(:last-child) {
   border-bottom: 1px solid #DCDCDC;
} */

.loading {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 288rpx;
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
</style>
