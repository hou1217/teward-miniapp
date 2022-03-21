<template>
    <!-- pages/center/page/cloud/identity.wxml -->
    <view class="container">
        <view class="main">
            <text selectable space="ensp">
                中通快递管家使用说明： 1、云打印机是指：中通推出的云打印产品所支持的打印机，可以支持蓝牙便携打印机（云打印APP连接）、台式打印机（需连电脑）、和云打印一体机；
                2、蓝牙打印机连接方式：下载云打印 APP，下载地址：https://eprint.zto.com/official，安装好连接上蓝牙打印机，并截屏云打印 APP
                里的二维码，用中通快递管家小程序扫码绑定；
                3、台式云打印机连接方式：下载云打印电脑版，下载地址：https://eprint.zto.com/official，安装好之后，生成对应打印机的二维码，用中通快递管家小程序扫码绑定；
                4、云打印一体机，打开设备中的云打印 APP，按步骤进行设置，用中通快递管家小程序扫描设备上的二维码即可绑定； 使用中有任何疑问，可以加入 QQ 群: 291634496
            </text>
        </view>
    </view>
</template>

<script>
// pages/center/page/cloud/identity.js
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
    methods: {}
};
</script>
<style>
.container {
    height: 100%;
    background: #f4f4f4;
}
/* F2F4F7 */

.main {
    margin: 50rpx 20rpx;
    background: #f2f4f7;
    padding: 20rpx;
}
.main > text {
    display: block;
    font-size: 14px;
    line-height: 1.8;
    margin-bottom: 20rpx;
}
</style>
