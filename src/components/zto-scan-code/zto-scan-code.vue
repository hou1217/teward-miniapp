<template>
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
</template>
<script>
export default {
  name: 'ztoScanCode',
  props: {
  },
  computed: {
  },
  methods: {
  }
}
</script>

<style scoped lang="scss">
.wxcode {
  display: flex;
  padding: 20rpx 38rpx 20rpx 28rpx;
  background-color: #ffffff;
  border-radius: 24rpx;
  box-sizing: border-box;
  .wxcode-left {
    flex: 1;
    height: 100%;
    display: flex;
    justify-content: center;
    flex-direction: column;
    .wxcode-left-text1 {
      height: 48rpx;
      font-size: 28rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #333333;
      line-height: 48rpx;
    }
    .wxcode-left-text2 {
      height: 38rpx;
      font-size: 26rpx;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #999999;
      line-height: 38rpx;
      margin-top: 12rpx;
    }
    .wxcode-left-text3 {
      height: 38rpx;
      font-size: 26rpx;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #999999;
      line-height: 38rpx;
      margin-top: 4rpx;
    }
  }
  .wxcode-right {
    width: 164rpx;
    height: 164rpx;
    .qrcode-image {
      width: 100%;
      height: 100%;
    }
  }
}
</style>
