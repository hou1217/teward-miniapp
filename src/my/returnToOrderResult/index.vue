<template>
  <view class="return-to-order-Result">
    <view class="result-wrap">
      <view class="result-area">
        <image src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/clock.png" class="clock-icon" />
        <view class="result-status">待商家确认</view>
        <view class="result-tips">您已下单，需等待商家确认下单</view>
        <!--        <view class="result-tips">您可到【查快递-寄出】中查看相关下单</view>-->
        <view class="primary-btn" @tap="onNavigatevigateZtoMini">去查看</view>
      </view>
    </view>
  </view>
</template>
<script>
import { env } from '@/config/env'

export default {
  name: 'index',
  methods: {
    onNavigatevigateZtoMini() {
      uni.openEmbeddedMiniProgram({
        appId: env.env !== 'pro' && env.env !== 'pre' ? 'wx2c0544a2707d8550' : 'wx7ddec43d9d27276a',
        path: 'pages/check/check',
        envVersion: env.env !== 'pro' && env.env !== 'pre' ? 'trial' : 'release',
        extraData: {
          from: 'kdgj'
        }
      })
    }
  }
}
</script>

<style scoped lang="scss">
.return-to-order-Result {
  width: 100%;
  height: 100vh;
  background: #f5f8fc;
  .result-wrap {
    padding: 24rpx;
    text-align: center;
    .result-area {
      padding: 60rpx 32rpx 40rpx 32rpx;
      background-color: #ffffff;
      .primary-btn {
        background-color: #2989ff;
        border-radius: 48rpx;
        padding: 24rpx 0;
        font-size: 32rpx;
        font-weight: 600;
        color: #ffffff;
        margin-top: 40rpx;
      }
      .result-tips {
        color: #00162e;
        font-size: 28rpx;
      }
      .result-status {
        padding-top: 16rpx;
        padding-bottom: 40rpx;
        font-size: 40rpx;
        font-weight: 600;
        color: #00162e;
      }
      .clock-icon {
        width: 112rpx;
        height: 112rpx;
      }
    }
  }
}
</style>
