<template>
  <view class="container">
    <view class="orderStatus">
      <image class="trendsImg"
             :src="successimage"></image>
      <view class="orderStatusText">
        <view class="successSubmit">提交成功 {{submitNum}} 条</view>
        <view class="waitsend">等待邀请人确认发货</view>
      </view>
      <view class="btnwraps">
        <view class="btnd"
              @click="onAddAgain">再下一单</view>
        <view class="btndagain"
              @click="onViewOrder">查看订单</view>
      </view>

    </view>
    <view class="wxcode">
      <view class="wxcode-left">
        <view class="wxcode-left-text1">长按二维码关注管家公众号</view>
        <view class="wxcode-left-text2">实时物流跟踪及一键拦截</view>
        <view class="wxcode-left-text3">www.yundadan.com</view>
      </view>
      <view class="wxcode-right">
        <image :show-menu-by-longpress="true"
               class="qrcode-image"
               src="https://fscdn.zto.com/fs8/M01/B0/FF/CgRfYWMbFpaABYzFAAK9ZfTI3mE696.png"></image>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      successimage: 'https://fscdn.zto.com/fs8/M00/AE/4E/CgRfYWONpFuAN1hYAAEzpw0p7hk313.png',
      submitNum: 0
    }
  }
    /**
     * 生命周期函数--监听页面加载
     */,
  onLoad: function (options) {
    this.submitNum = options.submitNum
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () { },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () { },
  methods: {
    onAddAgain() {
      let lastPage = getCurrentPages()[getCurrentPages().length - 2]
      lastPage.setData({
        receive: []
      })
      uni.navigateBack({
        delta: 1
      });
    },
    onViewOrder() {
      uni.navigateTo({
        url: '/pagesPackage/myOrderList/index?from=setcode'
      })
    }
  }
};
</script>
<style lang="scss">
.container {
  width: 100%;
  padding: 20rpx;
  box-sizing: border-box;
}
.orderStatus {
  width: 100%;
  background-color: #ffffff;
  padding: 16rpx 60rpx 32rpx;
  border-radius: 24rpx;
  box-sizing: border-box;
}

.orderStatusText {
  width: 100%;
  text-align: center;
}
.successSubmit {
  height: 48rpx;
  line-height: 48rpx;
  font-size: 32rpx;
  font-weight: bold;
  color: #333333;
}
.waitsend {
  width: 100%;
  height: 38rpx;
  font-size: 28rpx;
  color: #666666;
  line-height: 38rpx;
  margin-top: 6rpx;
}
.trendsImg {
  display: block;
  width: 218rpx;
  height: 210rpx;
  margin: 0 auto;
}
.btnwraps {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 32rpx;
}
.btnd {
  width: 280rpx;
  height: 88prx;
  border-radius: 44rpx;
  line-height: 84rpx;
  font-size: 32rpx;
  color: #0659ee;
  border: 2rpx solid #0659ee;
  text-align: center;
}
.btndagain {
  width: 280rpx;
  height: 88prx;
  background: #0659ee;
  border-radius: 44rpx;
  line-height: 88rpx;
  font-size: 32rpx;
  color: #ffffff;
  text-align: center;
}
.wxcode {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 40rpx 20rpx;
  background-color: #ffffff;
  margin: 20rpx 0;
  border-radius: 24rpx;
  .wxcode-left {
    .wxcode-left-text1 {
      font-size: 28rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #333;
    }
    .wxcode-left-text2 {
      padding-top: 10rpx;
      font-size: 26rpx;
      font-weight: 400;
      color: #999999;
    }
    .wxcode-left-text3 {
      padding-top: 20rpx;
      font-size: 26rpx;
      font-weight: 400;
      color: #999999;
    }
  }
  .wxcode-right {
    .qrcode-image {
      width: 160rpx;
      height: 160rpx;
    }
  }
}
</style>
