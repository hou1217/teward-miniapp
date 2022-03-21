<template>
    <view class="container">
        <view class="title">如何使用寄件码?</view>
        <view class="content">1.首次使用寄件码需要设置寄件信息，寄件地址可以设置为商家的地址，也可以让客户自己填写;</view>
        <image class="helpImg" src=""></image>
        <view class="content">2.商户可向客户展示该二维码，客户扫码给商户下单;</view>
        <image class="helpImg" src=""></image>
        <view class="content">3.更该寄件地址设置，寄件二维码也会更新，同时商户下单给你的寄件地址也会修改。</view>
        <image class="helpImg"></image>
    </view>
</template>

<script>
// pages/deployFunctions/queryOrderNum.js
const app = getApp();
export default {
    data() {
        return {};
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {},
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {},
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    methods: {}
};
</script>
<style>
.container {
    position: fixed;
    left: 0;
    top: 0;
    box-sizing: border-box;
    width: 750rpx;
    height: 100%;
    padding: 0 65rpx;
    background-color: #ffffff;
}

.title {
    font-size: 36rpx;
    font-weight: 500;
    color: #000033;
    margin: 50rpx 0 30rpx 0;
}

.content {
    font-size: 30rpx;
    font-weight: 400;
    color: rgba(51, 51, 51, 1);
    line-height: 40rpx;
}

.helpImg {
    width: 620rpx;
    height: 200rpx;
    border-radius: 20rpx;
    background-color: #f2f2f2;
    margin: 10rpx 0 59rpx 0;
}
</style>
