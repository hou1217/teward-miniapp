<template>
    <block>
        <i-cell-group title="请选择反馈类型" wux-class="content">
            <i-cell title="问题求助" is-link open-type="contact">
                <i-icon slot="header" class="footer-tip" type="customerservice" :size="44" color="#0699EE" />
                <view slot="footer">
                    <text class="footer-tip">前往中通快递管家客服</text>
                    <i-icon type="enter" :size="30" color="#999" />
                </view>
            </i-cell>
            <i-cell title="意见反馈" is-link open-type="feedback">
                <i-icon slot="header" class="footer-tip" type="activity" :size="44" color="#0699EE" />
                <view slot="footer">
                    <text class="footer-tip">功能异常</text>
                    <i-icon type="enter" :size="30" color="#999" />
                </view>
            </i-cell>
        </i-cell-group>
    </block>
</template>

<script>
import iCellGroup from '../../components/cellGroup/index';
import iCell from '../../components/cell/index';
import iIcon from '../../components/icon/index';
// pages/feedback/feedback.js
export default {
    components: {
        iCellGroup,
        iCell,
        iIcon
    },
    data() {
        return {};
    },
    /**
     * 生命周期函数--监听页面加载
     */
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
.content {
    color: #333;
    font-size: 30rpx;
}

.footer-tip {
    font-size: 24rpx;
    color: #999;
    margin-right: 28rpx;
}
</style>
