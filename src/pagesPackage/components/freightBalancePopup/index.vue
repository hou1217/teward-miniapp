<template>
  <uni-popup ref="frieghtpopup" class="freightBalance" type="center">
    <view class="container">
      <view class="content">
        <view class="title">“优惠寄运费”余额不足</view>
        <view class="subTitle"
          >钱包“优惠寄运费”余额充足才可打单发货<br />当前余额 <text class="money-text">¥{{ money }}</text></view
        >
      </view>

      <view class="actionView">
        <view class="actionItem blueTxt" @click="recharge">立即充值</view>
        <view v-if="orderType !== 'returnOrder'" class="actionItem" @click="createOrder">
          <view>先下单后充值</view>
          <text class="warn-tip">下单后订单先保存至待打印中，待充值后可分配业务员</text>
        </view>
        <view class="actionItem" @click="close">取消</view>
      </view>
    </view>
  </uni-popup>
</template>

<script>
// 逻辑代码
const app = getApp()
export default {
  components: {},
  props: {
    orderType: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      money: 0,
      showOrderBtn: true
    }
  },
  methods: {
    // 打开弹框
    open(num = 0, showOrderBtn = true) {
      this.money = num
      this.showOrderBtn = showOrderBtn
      this.$refs.frieghtpopup.open()
    },
    close() {
      this.money = 0
      this.showOrderBtn = true
      this.$refs.frieghtpopup.close()
    },
    recharge() {
      this.$emit('recharge')
    },
    createOrder() {
      this.$emit('createOrder')
      this.close()
    }
  }
}
</script>

<style scoped lang="scss">
.freightBalance {
  .container {
    width: 640rpx;
    background-color: #fff;
    border-radius: 20rpx;
    .content {
      padding: 40rpx 32rpx;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;

      .title {
        color: #1f2835;
        font-size: 36rpx;
        font-weight: 600;
      }
      .subTitle {
        color: #1f2835;
        font-size: 30rpx;
        margin-top: 30rpx;
        .money-text {
          color: #eb2a33;
          padding-left: 8rpx;
        }
      }
    }
  }
  .actionView {
    margin-top: 1rpx;
    .actionItem {
      min-height: 109rpx;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      border-top: 2rpx solid #eef0f6;
      color: #999da3;
      font-size: 36rpx;
      font-weight: normal;
    }
    .blueTxt {
      color: #006aff;
      font-weight: 500;
    }
    .warn-tip {
      font-size: 24rpx;
      color: #999da3;
    }
  }
  .redTxt {
    color: #eb2a33;
  }
}
</style>
