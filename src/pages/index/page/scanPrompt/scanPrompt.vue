<template>
    <!-- pages/index/page/scanPrompt/scanPrompt.wxml -->
    <view class="scanPrompt">
        <view class="title">扫码说明</view>
        <view class="scanPromptCon">1.扫（寄件码）的二维码，跳转到下单页面</view>
        <view class="scanPromptCon">2.运单条形码，查询对应的包裹物流详情（仅支持中通快递）</view>
        <view class="scanPromptCon">3.打印机二维码，扫码添加打印机</view>
        <view class="scanPromptCon">4.扫码快递员，跳转到协议快递员申请</view>
        <view class="scanPromptCon">5.共享面单账号和协议快递员的二维码</view>
    </view>
</template>

<script>
// pages/index/page/scanPrompt/scanPrompt.js
export default {
    data() {
        return {};
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {},
    methods: {}
};
</script>
<style>
/* pages/index/page/scanPrompt/scanPrompt.wxss */

.scanPrompt {
    color: #333;
    padding: 30rpx;
    margin-top: 20rpx;
    background: #fff;
}

.scanPrompt .title {
    font-size: 40rpx;
    font-weight: 600;
    margin-bottom: 30rpx;
}

.scanPromptCon {
    font-size: 28rpx;
    line-height: 40rpx;
}
</style>
