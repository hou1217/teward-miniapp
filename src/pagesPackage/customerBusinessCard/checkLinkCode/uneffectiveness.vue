<template>
  <view class="codereview">
    <image
      class="codedue"
      mode="widthFix"
      src="https://fscdn.zto.com/fs41/M02/04/BF/CgRRbWPWIaSAPZ4hAAAxTc7MW3A348.png"
    />
    <view class="codetitle">授权已过期</view>
    <view class="codetdetail">该授权已过期，请联系中通{{ siteInfoCO.siteName }}网点重新获取新的链接</view>
    <view v-if="siteInfoCO.contactNumber" class="codebtn" @tap="onPhoneCall">联系网点</view>
  </view>
</template>
<script>
export default {
  props: {
    siteInfoCO: {
      type: Object,
      default: () => {
        return {}
      }
    }
  },
  data() {
    return {
      status: 10
    }
  },
  methods: {
    onPhoneCall() {
      const phoneNumber = this.siteInfoCO?.contactNumber
      uni.makePhoneCall({
        phoneNumber
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.codereview {
  width: 100%;
  padding: 60rpx 80rpx 0;
  box-sizing: border-box;
  .codedue {
    display: block;
    width: 240rpx;
    height: 240rpx;
    margin: 0 auto;
  }
  .codetitle {
    width: 100%;
    text-align: center;
    font-size: 32rpx;
    font-weight: bold;
    color: #666666;
    line-height: 50rpx;
    margin-top: 16rpx;
  }
  .codetdetail {
    width: 100%;
    text-align: center;
    font-size: 32rpx;
    color: #999999;
    line-height: 50rpx;
    margin-top: 16rpx;
  }
  .codebtn {
    width: 400rpx;
    height: 88rpx;
    background: #0a59ee;
    border-radius: 44rpx;
    text-align: center;
    line-height: 88rpx;
    font-size: 32rpx;
    color: #ffffff;
    margin: 80rpx auto 0;
  }
}
</style>
