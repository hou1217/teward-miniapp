<template>
  <block>
    <view class="send-footer-submit" catchtouchmove="true">
      <view v-if="grayForNewFastClaimValid" class="submit-box">
        <view class="right-container right-containerFast" @click.stop="addFastRefund">
          <text class="txt">极速理赔</text>
        </view>
        <view class="right-container" @click.stop="addAfterSales">
          <text class="txt">发起售后</text>
        </view>
      </view>
      <view v-else class="submit-box">
        <view class="right-container onlyone" @click.stop="addAfterSales">
          <text class="txt">发起售后</text>
        </view>
      </view>
    </view>
  </block>
</template>

<script>
const app = getApp()
export default {
  name: 'footerAfterSalesAdd',
  props: {},
  data() {
    return {
      grayForNewFastClaimValid:
        app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForNewFastClaimValid
    }
  },
  computed: {},

  mounted() {},
  methods: {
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
  padding: 20rpx 50rpx 40rpx;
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
      &.right-containerFast {
        background: #ffffff;
        border: 2rpx solid #0659ee;
        color: #0659ee;
      }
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
