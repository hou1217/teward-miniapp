<template>
  <view class="createwrap">
    <view class="typewraps">
      <view class="typetitle">
        <view class="typeinline"></view>
        <text>售后类型</text>
      </view>
      <view class="typelist">
        <text>退回</text>
        <text>催件</text>
        <text>改地址/电话</text>
        <text>查重量</text>
        <text>签到未收到</text>
        <text>签收证明</text>
        <text>派件上门</text>
        <text>皮损少短袖是</text>
      </view>
    </view>
    <view class="typewraps">
      <view class="typetitle">
        <view class="typeinline"></view>
        <text>退回类型</text>
      </view>
      <view class="typelist">
        <text>退回寄件人</text>
        <text>退回寄件网点</text>
      </view>
    </view>
    <change-adress-or-phone />
    <view class="submitbtnwrap">
      <view class="submitbtn">提交</view>
    </view>
  </view>
</template>

<script>
import ChangeAdressOrPhone from './component/changeAdressOrPhone'

export default {
  name: 'createAfterSale',
  comments: {
    ChangeAdressOrPhone
  }
}
</script>

<style lang="scss">
.createwrap {
  width: 100%;
  height: 100%;
  padding: 20rpx;
  padding-bottom: 200rpx;
  box-sizing: border-box;
  .typewraps {
    width: 100%;
    border-radius: 24rpx;
    background: #ffffff;
    padding: 24rpx 0;
    margin-bottom: 20rpx;
    .typetitle {
      display: flex;
      justify-content: flex-start;
      align-items: center;
      width: 100%;
      .typeinline {
        width: 8rpx;
        height: 32rpx;
        background: #006aff;
        margin-right: 20rpx;
      }
      text {
        font-size: 28rpx;
        line-height: 40rpx;
        color: #232b3a;
      }
    }
    .typelist {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-start;
      align-items: center;
      width: 100%;
      margin-top: 24rpx;
      text {
        display: inline-block;
        width: 200rpx;
        line-height: 64rpx;
        height: 64rpx;
        border-radius: 32rpx;
        text-align: center;
        background: #f2f3f5;
        font-size: 26rpx;
        color: #232b3a;
        margin-bottom: 28rpx;
        margin-left: 28rpx;
        &:nth-child(3n) {
          margin-right: 0;
        }
        &:nth-last-child(1) {
          margin-bottom: 0;
        }
        &:nth-last-child(2) {
          margin-bottom: 0;
        }
        &:nth-last-child(3) {
          margin-bottom: 0;
        }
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
