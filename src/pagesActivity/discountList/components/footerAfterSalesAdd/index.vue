<template>
  <block>
    <view class="send-footer-submit" catchtouchmove="true">
      <view class="submit-box">
        <view class="right-containerFast">
          合计：<text class="boldtext">{{ total }}</text
          >笔
        </view>
        <view class="right-container" @click="onExport">
          <text class="txt">导出账单</text>
        </view>
      </view>
    </view>
  </block>
</template>

<script>
export default {
  name: 'footerAfterSalesAdd',
  props: {
    total: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {}
  },
  computed: {},

  mounted() {},
  methods: {
    onExport() {
      this.$emit('exportEvent')
    },
    addAfterSales() {
      this.$emit('addAfterSales')
    },
    addFastRefund() {
      getApp().globalData.zcatTrack('极速理赔', '极速理赔按钮')
      this.$emit('addFastRefund')
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';
.send-footer-submit {
  width: 100%;
  height: 180rpx;
  z-index: 50;
  background: #fff;
  position: fixed;
  bottom: 0;
  padding-bottom: env(safe-area-inset-bottom);
  display: flex;
  padding: 20rpx 32rpx 40rpx;
  box-sizing: border-box;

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
    justify-content: space-between;
    box-sizing: border-box;
    .right-containerFast {
      font-size: 24rpx;
      color: rgba(31, 40, 53, 1);
      .boldtext {
        font-size: 32rpx;
        color: rgba(0, 106, 255, 1);
        font-weight: bold;
      }
    }
    .right-container {
      width: 314rpx;
      height: 88rpx;
      background: #0659ee;
      border-radius: 44rpx;
      font-size: 32rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      &.disabled {
        opacity: 0.5;
      }
      .txt {
        margin-left: 7rpx;
      }
      &.onlyone {
        width: 100%;
      }
    }
  }
}
</style>
