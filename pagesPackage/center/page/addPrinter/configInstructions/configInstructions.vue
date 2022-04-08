<template>
    <view class="configInstructions">
        <view class="list" v-for="(item, index) in configList" :key="index">
            <view class="titel">{{ item.machine }}</view>

            <view class="body">{{ item.manual }}</view>

            <view class="image">
                <image :src="item.picPath"></image>
            </view>
        </view>
    </view>
</template>

<script>
// pagesPackage/center/page/addPrinter/configInstructions/configInstructions.js
export default {
    data() {
        return {
            configList: []
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        if (options.details) {
            this.setData({
                configList: JSON.parse(decodeURIComponent(options.details))
            });
        }
    },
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
    methods: {}
};
</script>
<style>
/* pagesPackage/center/page/addPrinter/configInstructions/configInstructions.wxss */

.configInstructions {
    padding: 20rpx 30rpx;
}

.list {
    margin-bottom: 30rpx;
    font-size: 32rpx;
}

.title {
    color: #333;
}

.body {
    color: #666;
}

.image {
    padding: 20rpx;
    text-align: center;
}
</style>
