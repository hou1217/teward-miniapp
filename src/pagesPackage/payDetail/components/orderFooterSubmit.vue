<template>
  <block>
    <view class="send-footer-submit" catchtouchmove="true">
      <view v-if="detail.status === 1" class="submit-box">
        <view class="left-container" @click.stop="concelOrders">
          <text>取消订单</text>
        </view>
        <view class="right-container" :class="submitDisable ? 'disabled' : ''" @click.stop="orderPay">
          <text>立即支付</text>
        </view>
      </view>
      <view v-if="detail.status === 4 && detail.payStatus === 8" class="submit-box">
        <view class="right-container" style="width: 686rpx;" @click.stop="confirmReceiveCash">
          <text>确认收到退款</text>
        </view>
      </view>
    </view>
  </block>
</template>

<script>
export default {
  name: 'sendFooterSubmit',
  props: {
    pro: {
      type: String,
      default: ''
    },
    authVisible: {
      type: Boolean,
      default: false
    },
    receivers: {
      type: Array,
      default: () => []
    },
    submitDisable: {
      type: Boolean,
      default: false
    },
    orderDetail: {
      type: Object,
      default() {
        return {}
      }
    }
  },
  data() {
    return {
      detail: {}
    }
  },
  computed: {},
  watch: {
    orderDetail: {
      handler(val) {
        this.detail = val || {}
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {
    // console.log('---submitDisable:', this.submitDisable)
  },
  methods: {
    concelOrders() {
      this.$emit('concelOrders')
    },
    orderPay() {
      this.$emit('orderPay')
    },
    confirmReceiveCash() {
      this.$emit('confirmReceiveCash')
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';
.send-footer-submit {
  width: 100%;
  height: $--send-footer-height;
  z-index: 50;
  background: #fff;
  position: fixed;
  bottom: 0;
  padding-bottom: env(safe-area-inset-bottom);
  display: flex;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: -1rpx;
    right: 0;
    height: 1rpx;
    background: #e7e7e7;
  }
  .submit-box {
    margin: 0;
    padding: 0;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    .left-container {
      width: 226rpx;
      height: 80rpx;
      box-sizing: border-box;
      background: #ffffff;
      border-radius: 44rpx;
      border: 2rpx solid #0659ee;

      font-size: 32rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #0659ee;
      margin-right: 30rpx;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .right-container {
      width: 434rpx;
      height: 80rpx;
      background: #0659ee;
      border-radius: 44rpx;

      font-size: 32rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #ffffff;

      display: flex;
      align-items: center;
      justify-content: center;
      &.disabled {
        opacity: 0.5;
        pointer-events: none;
      }
    }
  }
}
</style>
