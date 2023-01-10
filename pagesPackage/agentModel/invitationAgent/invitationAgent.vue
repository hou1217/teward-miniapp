<template>
    <!-- pagesPackage/agentModel/invitationAgent/invitationAgent.wxml -->
    <view class="invitationAgent">
        <view class="invitationAgentUser">
            <image :src="QRInfo.supplierInfoVo.wxAvatar"></image>
            <view class="userName">
                <text class="blueColor">{{ QRInfo.supplierInfoVo.wxNickname }}</text>
                <text>邀请您申请代理</text>
            </view>
            <view class="company">公司：{{ QRInfo.supplierInfoVo.companyName }}</view>
        </view>

        <view class="invitationPromt">
            <view>只需简单的3步，就可以让我帮您发货啦</view>
            <view>1、填写基本信息完成代理申请</view>
            <view>2、将您待发货的订单，提交给供货商</view>
            <view>3、供货商发货，同步获取发货物流信息</view>
        </view>

        <view class="invitationBtnBox">
            <button class="invitationBtn" @tap="toApplyAgent">立即申请</button>
        </view>
    </view>
</template>

<script>
// pagesPackage/agentModel/invitationAgent/invitationAgent.js
export default {
    data() {
        return {
            // 二维码信息
            QRInfo: null,

            wxAvatar: '',
            wxNickname: '',
            companyName: ''
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        if (options.QRInfo) {
            this.setData({
                QRInfo: JSON.parse(options.QRInfo)
            });
        }
    },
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
        // 申请代理
        toApplyAgent() {
            const qrCode = this.QRInfo.code;
            const supplierName = this.QRInfo.supplierInfoVo.wxNickname;
            console.log(qrCode);
            uni.navigateTo({
                url: `/pagesPackage/agentModel/applyAgent/applyAgent?qrCode=${qrCode}&supplierName=${supplierName}`
            });
        }
    }
};
</script>
<style>
/* pagesPackage/agentModel/invitationAgent/invitationAgent.wxss */

.invitationAgentUser {
    background: #fff;
    margin-bottom: 40rpx;
    text-align: center;
    padding: 30rpx;
    color: #333;
}

.invitationAgentUser image {
    width: 160rpx;
    height: 160rpx;
    margin-bottom: 20rpx;
}

.blueColor {
    color: #0659EE;
}

.invitationAgentUser .userName {
    font-size: 34rpx;
    font-weight: 600;
    margin-bottom: 20rpx;
}

.invitationAgentUser .company {
    font-size: 28rpx;
    color: #666;
}

.invitationPromt {
    font-size: 34rpx;
    color: #666;
    line-height: 60rpx;
    padding: 20rpx 30rpx;
}

.invitationBtnBox {
    position: absolute;
    bottom: 0;
    width: 100%;
    padding: 20rpx 20rpx 40rpx;
    box-sizing: border-box;
}

.invitationBtn {
    background: #0659EE;
    color: #fff;
    font-size: 32rpx;
    height: 88rpx;
    line-height: 88rpx;
    margin-bottom: 20rpx;
}

.invitationBtn::after {
    border-color: #0659EE;
}

.invitationHelpBtn {
    background: transparent;
    color: #0659EE;
    font-size: 32rpx;
    height: 88rpx;
    line-height: 88rpx;
    border: none;
}

.invitationHelpBtn::after {
    border: none;
}
</style>
