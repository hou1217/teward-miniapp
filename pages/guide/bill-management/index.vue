<template>
    <!-- pages/guide/bill-management/index.wxml -->
    <view style="background-color: #fff; height: 100vh">
        <image src="https://fscdn.zto.com/fs8/M03/90/93/wKhBD17pxNOAApazAAdhPtxRT_E581.png" class="guide-bill" mode="scaleToFill" />

        <view class="title">对账管理一目了然</view>

        <view class="bill-desc">
            <view>
                <text>1</text>
                订单重量、金额可显示
            </view>
            <view>
                <text>2</text>
                时间可筛选
            </view>
            <view>
                <text>3</text>
                账单可下载
            </view>
        </view>

        <view @tap="navagiteTo" class="bill-btn">点击体验</view>
    </view>
</template>

<script>
// pages/guide/bill-management/index.js
export default {
    data() {
        return {};
    },
    onLoad() {
        // wx.setStorageSync('olduser-bill', 1)
    },
    methods: {
        navagiteTo() {
            uni.redirectTo({
                url: '/pagesPackage/bill-management/bill-management'
            });
            uni.setStorageSync('olduser-bill', 1);
        }
    }
};
</script>
<style>
.guide-bill {
    width: 100%;
    height: 576rpx;
}

.title {
    font-size: 48rpx;
    font-weight: bold;
    color: #0699EE;
    line-height: 50rpx;
    text-align: center;
    margin-top: 50rpx;
    position: relative;
}

.title::before {
    content: '';
    border-bottom: 1rpx solid #0699EE;
    width: 80rpx;
    position: absolute;
    top: 26rpx;
    left: 85rpx;
}

.title::after {
    content: '';
    border-bottom: 1rpx solid #0699EE;
    width: 80rpx;
    position: absolute;
    top: 26rpx;
    right: 85rpx;
}

.bill-desc {
    width: 390rpx;
    margin: 50rpx auto;
    font-size: 30rpx;
    color: #666666;
}

.bill-desc view {
    line-height: 52rpx;
    margin-bottom: 15rpx;
}

.bill-desc text {
    height: 36rpx;
    width: 36rpx;
    display: inline-block;
    margin-right: 30rpx;
    border-radius: 18rpx;
    background-color: #0699EE;
    color: #fff;
    line-height: 36rpx;
    text-align: center;
}

.bill-btn {
    width: 260rpx;
    height: 80rpx;
    border: 2rpx solid rgba(59, 149, 250, 1);
    border-radius: 40rpx;
    margin: 0 auto;
    text-align: center;
    line-height: 80rpx;
    font-size: 32rpx;
    font-weight: 500;
    color: rgba(59, 149, 250, 1);
    margin-top: 100rpx;
}
</style>
