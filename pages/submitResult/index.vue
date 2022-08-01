<template>
    <block>
        <!-- pages/submitResult/index.wxml -->
        <view class="result_wap">
            <image v-if="errorMessage && errorMessage.length > 0" class="result_image" src="/static/images/submit_fail.png"></image>
            <image v-else class="result_image" src="/static/images/print_success.png"></image>

            <text class="title">{{ title }}</text>
            <view class="message">
                提交成功
                <text class="successNum">{{ successNum }}</text>
                条，失败
                <text class="failNum">{{ failNum }}</text>
                条
            </view>
            <view v-if="errorMessage && errorMessage.length > 0" class="errorMessage">{{ errorMessage }}</view>
        </view>

        <!-- 底部按钮区 -->
        <view class="btn_bottom_fixed">
            <button @tap.stop.prevent="showOrder">查看订单</button>
            <button @tap.stop.prevent="againSend">继续寄件</button>
        </view>
    </block>
</template>

<script>
// pages/submitResult/index.js
export default {
    data() {
        return {
            title: '',
            errorMessage: '0',
            successNum: '0',
            failNum: ''
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        const { navigationTitle, title, errorMessage, successNum, failNum } = options;
        const index = '../submitResult/index';
        this.setData({
            title: title ? title : '',
            errorMessage: errorMessage ? errorMessage : '',
            successNum: successNum ? successNum : '0',
            failNum: failNum ? failNum : '0'
        });
        uni.setNavigationBarTitle({
            title: navigationTitle
        });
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
    methods: {
        //查看订单
        showOrder() {
            uni.switchTab({
                url: '../printing/printing'
            });
        },

        //继续寄件
        againSend() {
            uni.navigateTo({
                url: '/pagesPackage/newOrder/newOrder'
            });
        }
    }
};
</script>
<style>
/* pages/submitResult/index.wxss */

.result_wap {
    padding: 0 40rpx;
    display: flex;
    flex-flow: column;
    align-items: center;
    background-color: #fff;
    height: 100vh;
}

.result_image {
    width: 240rpx;
    height: 160rpx;
    margin-top: 176rpx;
}

.title {
    color: #333333;
    font-size: 34rpx;
    margin-top: 80rpx;
    text-align: center;
    font-weight: bold;
}

.message {
    color: #999999;
    font-size: 28rpx;
    margin-top: 23rpx;
    text-align: center;
}

.errorMessage {
    color: #ff8a00;
    font-size: 28rpx;
    margin-top: 23rpx;
    text-align: center;
}

.message text {
    font-size: 28rpx;
}

.successNum {
    color: #3b95fa;
}

.failNum {
    color: #ff7e00;
}

.btn_bottom_fixed {
    position: fixed;
    bottom: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: transparent;
    /* border-top: 1px solid #d9d9d9; */
    width: 100%;
    height: 100rpx;
}

.btn_bottom_fixed > button {
    width: 336rpx;
    height: 80rpx;
    line-height: 80rpx;
    border: 0;
    background-color: none;
    border-radius: 10rpx;
    font-size: 32rpx;
}

.btn_bottom_fixed > button:after {
    border: none;
}

.btn_bottom_fixed > button:nth-child(1) {
    background: #fff;
    color: #3b95fa;
    border: 1px solid #3b95fa;
}

.btn_bottom_fixed > button:nth-child(2) {
    background-color: #3b95fa;
    color: #fff;
}
</style>
