<template>
  <view class="codereview">
    <image
      class="codedue"
      mode="widthFix"
      src="https://fscdn.zto.com/fs41/M09/6D/47/CgRRbWPYpbSAVD8wAAAxAfnLWgM878.png"
    />
    <view class="codetitle">{{ errorMessage }}</view>
  </view>
</template>
<script>
export default {
  props: {
    errorMessage: {
      type: String,
      default: '网络开小差，请稍后再试'
    }
  }
}
</script>

<style lang="scss" scoped>
.codereview {
  width: 100%;
  padding: 120rpx 80rpx 0;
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
