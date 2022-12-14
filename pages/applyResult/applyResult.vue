<template>
    <block>
        <view class="img">
            <image src="/static/pages/images/success-big.png" />
        </view>
        <view class="tip">您的申请已提交成功，长按识别<text class="qrcode-text">中通快递管家公众号</text>，第一时间向您反馈审核结果，也可联系快递员咨询审核情况。</view>
		<view class="qrcode-image-area">
			<image :show-menu-by-longpress="true" class="qrcode-image" src="https://fscdn.zto.com/fs8/M01/B0/FF/CgRfYWMbFpaABYzFAAK9ZfTI3mE696.png"></image>
		</view>
		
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
<style scoped lang="scss">
	.qrcode-image-area {
		padding: 10rpx;
		text-align: center;
	}
	.qrcode-text {
		color: #2f75ff;
	}
	.qrcode-image {
		width: 400rpx;
		height: 400rpx;
		text-align: center;
	}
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
    font-size: 28rpx;
    text-align: center;
	padding: 0 20rpx;
}

.btn-group {
    display: flex;
    align-items: center;
    justify-content: space-around;
    margin-top: 80rpx;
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
    border: 2rpx solid #0659EE;
    color: #0659EE;
}

.btn2 {
    background-color: #0659EE;
    color: #fff;
}
</style>
