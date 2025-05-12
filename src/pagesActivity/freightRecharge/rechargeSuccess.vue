<template>
  <view class="rechargeSuccess">
    <view class="applystate">
      <image
        src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/5632959d8f054711a93d36e62e78456e.png"
        mode="widthFix"
        lazy-load="false"
      ></image>
      <view class="money">￥{{ money }}</view>
    </view>
    <view class="backHome" @click="onBackHome">返回钱包首页</view>
    <view class="gongzhongaho">
      <view class="titel">👇关注“快递管家”及时获取充值进度👇</view>
      <image
        src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/c5db9dec1447428ca9d5f3c843a12977.png"
        mode="widthFix"
        :show-menu-by-longpress="true"
      ></image>
    </view>
  </view>
</template>

<script>
export default {
  name: 'rechargeSuccess',
  data() {
    return {
      isShowAccount: true,
      money: 0
    }
  },
  onLoad(options) {
    if (options.money) {
      this.money = options.money
    }
  },
  methods: {
    onBackHome() {
      uni.redirectTo({
        url: '/pagesActivity/walletDetail/index'
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.rechargeSuccess {
  width: 100%;
  padding-top: 158rpx;
  .applystate {
    width: 100%;
    font-size: 32rpx;
    color: #00162e;
    image {
      display: block;
      width: 132rpx;
      height: 132rpx;
      margin: 0 auto;
    }
    .money {
      width: 100%;
      text-align: center;
      font-size: 60rpx;
      color: #00162e;
      margin-top: 22rpx;
    }
  }
  .backHome {
    width: 610rpx;
    height: 92rpx;
    line-height: 88rpx;
    text-align: center;
    margin: 0 auto;
    border-radius: 46rpx;
    font-size: 32rpx;
    color: #006aff;
    border: 2rpx solid #004ab2;
    margin-top: 32rpx;
    box-sizing: border-box;
  }
  .gongzhongaho {
    width: 100%;
    .titel {
      width: 100%;
      font-size: 26rpx;
      line-height: 40rpx;
      text-align: center;
      letter-spacing: normal;
      color: #00162e;
      margin-top: 60rpx;
    }
    image {
      display: block;
      margin: 0 auto;
      width: 252rpx;
      height: 252rpx;
      margin-top: 28rpx;
    }
  }
}
</style>
