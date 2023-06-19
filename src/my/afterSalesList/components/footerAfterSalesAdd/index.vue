<template>
  <block>
    <view class="send-footer-submit" catchtouchmove="true">
      <view class="submit-box">
        <view class="right-container" @click.stop="addAfterSales">
          +
          <text class="txt">发起售后</text>
        </view>
      </view>
    </view>
  </block>
</template>

<script>
export default {
  name: 'footerAfterSalesAdd',
  props: {},
  data() {
    return {}
  },
  computed: {},

  mounted() {},
  methods: {
    addAfterSales() {
      uni.navigateTo({
        url: this.$urls.CREATE_AFTER_SALE
      })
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
    .right-container {
      width: 600rpx;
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
      .txt {
        margin-left: 7rpx;
      }
    }
  }
}
</style>
