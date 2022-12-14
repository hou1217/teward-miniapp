<template>
    <!-- pages/remind-courier/remind-courier.wxml -->
    <view class="main-wap">
        <view>
            <image src="/static/images/notice.png"></image>
            <view>
                已提醒，可联系快递员
                <text class="phone" @tap="callUp" data-phone="18767736788">18767736788</text>
            </view>
            <view>2小时12分后，可再次提醒</view>
        </view>
    </view>
</template>

<script>
// pages/remind-courier/remind-courier.js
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
        callUp(e) {
            uni.makePhoneCall({
                phoneNumber: e.target.dataset.phone
            });
        }
    }
};
</script>
<style>
/* pages/remind-courier/remind-courier.wxss */
.main-wap {
    text-align: center;
    margin-top: 260rpx;
    color: #999999;
    font-size: 28rpx;
    line-height: 44rpx;
}
.main-wap image {
    width: 280rpx;
    height: 280rpx;
    margin-bottom: 20rpx;
}
.phone {
    color: #0659EE;
}
</style>
