<template>
  <view class="batchwrap">
    <view class="batchinner">
      <view class="batchtitle">
        <text>如何高效批量发起售后，快来看一看</text>
        <image src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"></image>
      </view>
      <view class="batchtext">
        <textarea placeholder="多个售后用“；”间隔或换行" placeholder-class="placeholderClass"></textarea>
      </view>
    </view>
    <view class="submitbtnwrap">
      <!-- <view class="submitbtn">提交</view> -->
      <view class="submitbtn cannotSubmit">提交</view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'batchAfterSale'
}
</script>

<style lang="scss">
page {
  width: 100%;
  height: 100%;
}
.batchwrap {
  width: 100%;
  height: 100%;
  padding: 20rpx;
  padding-bottom: 200rpx;
  box-sizing: border-box;
  .batchinner {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    .batchtitle {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      height: 130rpx;
      background: #e6f0ff;
      padding: 0 38rpx 50rpx 28rpx;
      box-sizing: border-box;
      text {
        font-size: 28rpx;
        font-weight: normal;
        line-height: 36rpx;
        color: #576176;
      }
      image {
        width: 30rpx;
        height: 30rpx;
      }
    }
    .batchtext {
      width: 100%;
      height: auto;
      border-radius: 24rpx;
      background: #ffffff;
      padding: 38rpx 28rpx;
      flex: 1 auto;
      margin-top: -50rpx;
      box-sizing: border-box;
      textarea {
        width: 100%;
        height: 100%;
        font-size: 28rpx;
        color: #232b3a;
      }
      .placeholderClass {
        font-size: 28rpx;
        color: #8b93a4;
      }
    }
  }
  .submitbtnwrap {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 180rpx;
    padding-top: 20rpx;
    background: #ffffff;
    box-sizing: border-box;
    z-index: 10;
    .submitbtn {
      width: 600rpx;
      height: 88rpx;
      border-radius: 44rpx;
      line-height: 88rpx;
      text-align: center;
      margin: 0 auto;
      font-size: 32rpx;
      background: #006aff;
      color: #ffffff;
    }
    .cannotSubmit {
      background: #99c3ff;
    }
  }
}
</style>
