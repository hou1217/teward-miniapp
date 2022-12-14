<template>
    <!-- pages/guide/bill-management/index.wxml -->
    <view style="background-color: #fff; height: 100vh">
        <image src="https://fscdn.zto.com/fs8/M02/90/8F/wKhBEF7pxNOAbyf0AAdvqOSD6WY883.png" class="guide-bill" mode="scaleToFill" />

        <view class="title">我的问题件</view>

        <view class="bill-desc">
            <view>
                <text>1</text>
                问题类型描述具体
            </view>
            <view>
                <text>2</text>
                直接回复，及时解决
            </view>
            <view>
                <text>3</text>
                问题信息公众号同步
                <view style="font-size: 24rpx; color: #999999; padding-left: 50rpx; line-height: 1">（关注中通快递管家公众号）</view>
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
        // wx.setStorageSync('olduser-problem', 1)
    },
    methods: {
        navagiteTo() {
            uni.redirectTo({
                url: '/pagesPackage/my-problem/index'
            });
            uni.setStorageSync('olduser-problem', 1);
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
    left: 140rpx;
}

.title::after {
    content: '';
    border-bottom: 1rpx solid #0699EE;
    width: 80rpx;
    position: absolute;
    top: 26rpx;
    right: 140rpx;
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
