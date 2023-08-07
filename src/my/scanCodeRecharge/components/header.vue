<!--扫码充值顶部header组件-->
<template>
  <view class="scan-code-recharge-header-wrap">
    <view class="scan-code-recharge-header__title">【{{ siteName }}】邀请您使用面单自助充值功能</view>
    <view class="scan-code-recharge-header__desc">随充随用，面单余额实时到账</view>
  </view>
</template>

<script>
export default {
  name: 'ScanCodeRechargeHeader',
  props: {
    siteName: {
      type: String,
      default: '',
      required: true
    }
  },
  data() {
    return {}
  },
  onLoad() {},
  onUnload() {},
  methods: {}
}
</script>

<style scoped lang="scss">
.scan-code-recharge-header-wrap {
  width: 100vw;
  height: 216rpx;
  background: linear-gradient(234deg, #e6fffc 11%, #fbfdff 45%);
  box-sizing: border-box;
  padding: 40rpx 40rpx 20rpx 20rpx;
  letter-spacing: 0;
  .scan-code-recharge-header__title {
    font-size: 38rpx;
    font-weight: 500;
    line-height: 56rpx;
    margin-bottom: 28rpx;
  }
  .scan-code-recharge-header__desc {
    font-size: 28rpx;
    font-weight: normal;
    line-height: 42rpx;
    color: #999DA3;
    box-sizing: border-box;
    padding-left: 20rpx;
  }
}
</style>
