<template>
  <block>
    <view
      class="send-footer-submit"
      :class="isFFF ? 'line' : ''"
      catchtouchmove="true"
      :style="{ background: bgColor }"
    >
      <view class="submit-box">
        <view class="left-container" :class="submitDisable ? 'disabled' : ''" @click.stop="concel">
          <text>{{ concelTxt }}</text>
        </view>
        <view class="right-container" :class="submitDisable ? 'disabled' : ''" @click.stop="submit">
          <text>{{ submitTxt }}</text>
        </view>
      </view>
    </view>
  </block>
</template>

<script>
export default {
  name: 'supplementBottomSubmit',
  props: {
    pro: {
      type: String,
      default: ''
    },
    submitDisable: {
      type: Boolean,
      default: true
    },
    submitTxt: {
      type: String,
      default: '确定'
    },
    concelTxt: {
      type: String,
      default: '取消'
    },
    bgColor: {
      type: String,
      default: '#fff'
    }
  },
  data() {
    return {}
  },
  computed: {
    isFFF() {
      return this.bgColor === '#fff'
    }
  },

  mounted() {},
  methods: {
    concel() {
      this.$emit('concel')
    },
    submit() {
      this.$emit('submit')
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';
.send-footer-submit {
  width: 100%;
  // height: 160rpx;
  padding-left: 40rpx;
  padding-right: 40rpx;
  box-sizing: border-box;
  z-index: 50;
  position: fixed;
  bottom: 0;
  left: 0;
  padding-bottom: env(safe-area-inset-bottom);
  display: flex;
  &.line {
    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: -1rpx;
      right: 0;
      height: 1rpx;
      background: #e7e7e7;
    }
  }
  .submit-box {
    // margin: 0 auto;
    padding-top: 20rpx;
    padding-bottom: 20rpx;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    .left-container {
      width: 300rpx;
      height: 88rpx;
      box-sizing: border-box;
      background: #ffffff;
      border-radius: 44rpx;
      border: 2rpx solid #0659ee;

      font-size: 32rpx;
      font-weight: 400;
      color: #0659ee;
      margin-right: 30rpx;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .right-container {
      width: 300rpx;
      height: 88rpx;
      line-height: 88rpx;
      background: #006aff;
      border-radius: 44rpx;
      font-size: 32rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: bold;
      text-align: center;
      color: #ffffff;
      // margin: 0 auto;
      &.disabled {
        opacity: 0.5;
      }
    }
  }
}
</style>
