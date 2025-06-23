<template>
  <view class="navigate-to-zto">
    <image src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/invite.png" class="invite-image" />
    <view class="text-wrap">
      <view class="text-area">
        <view class="text-content">您的好友邀请您下单</view>
        <view class="text-content-sub">请下单并告诉我们您的收货地址和联系方式，我们会尽快处理</view>
        <view class="navigate" @tap="onNavigatevigateZtoMini">去下单</view>
      </view>
    </view>
  </view>
</template>
<script>
export default {
  name: 'index',
  data() {
    return {
      options: {}
    }
  },
  async onLoad(options) {
    console.log('options===>', options)
    this.options = options
    await this.$handleUserLogin()
  },
  methods: {
    async onNavigatevigateZtoMini() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) {
        return
      }
      uni.navigateToMiniProgram({
        appId: 'wxfc9b372e215fef80',
        path: 'send/invite/inviteFirends/index',
        extraData: {
          mode: 'invitation',
          inviteId: this.options.shevlesCode
        }
      })
    }
  }
}
</script>

<style scoped lang="scss">
.navigate-to-zto {
  background-color: #e2faff;
  width: 100%;
  height: 100vh;
  text-align: center;
  .invite-image {
    width: 266rpx;
    height: 203rpx;
    padding-top: 76rpx;
  }
  .text-wrap {
    position: relative;
    top: -22rpx;
    padding: 0 24rpx;
    .text-area {
      border-radius: 24rpx;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.76) 0%, #ffffff 29%, #ffffff 100%);
      box-sizing: border-box;
      border: 2rpx solid;
      border-image: linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0) 100%);
      backdrop-filter: blur(24rpx);
      padding: 70rpx 32rpx 78rpx 32rpx;
      text-align: center;
      .text-content {
        font-size: 40rpx;
        font-weight: 600;
        color: #00162e;
      }
      .text-content-sub {
        padding: 32rpx 109rpx 72rpx 109rpx;
        font-size: 28rpx;
        color: #4d5c6d;
      }
      .navigate {
        border-radius: 48rpx;
        background-color: #2989ff;
        padding: 24rpx;
        text-align: center;
        font-size: 32rpx;
        font-weight: 600;
        color: #ffffff;
      }
    }
  }
}
</style>
