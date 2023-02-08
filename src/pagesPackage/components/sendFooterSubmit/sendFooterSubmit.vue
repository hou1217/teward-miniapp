<template>
  <block>
    <view class="send-footer-submit"
          catchtouchmove="true">
      <view class="submit-box">
        <view class="left-container"
              @click.stop="myOrders">
          <text>我的订单</text>
        </view>
        <view class="right-container"
              :class="submitDisable?'disabled':''"
              @click.stop="orderFunc">
          <text>立即下单</text>
          <text v-if="!authVisible">&nbsp;{{''}}({{totalNum}})</text>
        </view>
      </view>
    </view>
  </block>
</template>

<script>
import { isAllEmpty } from '@/utils/validateInfo'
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
      default: true
    },
  },
  data() {
    return {

    }
  },
  computed: {
    totalNum() {
      const { receivers } = this
      if (receivers.length < 1 || receivers.length === 1 && isAllEmpty(receivers[0])) {
        return 0
      }
      return Number(receivers.length)
    },
  },

  mounted() {
    console.log('---submitDisable:', this.submitDisable)
  },
  methods: {
    myOrders() {
      this.$emit('myOrders')
    },
    orderFunc() {
      this.$emit('orderFunc')
    }
  }
}
</script>

<style lang="scss" scoped>
@import "@/scss/themeVar.scss";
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
    content: "";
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
      }
    }
  }
}
</style>
