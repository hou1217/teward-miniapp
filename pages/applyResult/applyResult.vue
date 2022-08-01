<template>
    <block>
        <view class="img">
            <image src="/static/pages/images/success-big.png" />
        </view>
        <view class="tip">协议申请提交成功</view>
        <view class="btn-group">
            <view class="btn btn1" @tap="onSwitchHome">中通快递管家首页</view>
            <view class="btn btn2" @tap="onApplyStatus">查看申请状态</view>
        </view>
    </block>
</template>

<script>
export default {
    data() {
        return {
            staffCode: ''
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        this.setData({
            staffCode: decodeURIComponent(options.staffCode)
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
        onSwitchHome: function () {
            uni.switchTab({
                url: '../index/index'
            });
        },

        onApplyStatus: function () {
            uni.redirectTo({
                url: `/pagesPackage/auditingDetail/auditingDetail?staffCode=${encodeURIComponent(this.staffCode)}&status=0`
            });
        }
    }
};
</script>
<style>
.img {
    margin-top: 70rpx;
    margin-bottom: 30rpx;
    text-align: center;
}

.img image {
    width: 200rpx;
    height: 200rpx;
}

.tip {
    color: #000;
    font-size: 36rpx;
    text-align: center;
}

.btn-group {
    display: flex;
    align-items: center;
    justify-content: space-around;
    margin-top: 118rpx;
}

.btn {
    width: 330rpx;
    height: 88rpx;
    line-height: 88rpx;
    text-align: center;
    box-sizing: border-box;
    border-radius: 8rpx;
    font-size: 32rpx;
}

.btn:active {
    background-color: rgba(0, 0, 0, 0.1);
    opacity: 0.7;
}

.btn1 {
    border: 2rpx solid #3b95fa;
    color: #3b95fa;
}

.btn2 {
    background-color: #3b95fa;
    color: #fff;
}
</style>
