<template>
  <block>
    <view class="send-footer-submit" catchtouchmove="true">
      <view v-if="status === 1" class="submit-box">
        <view class="left-container" @click.stop="concelBack">
          <text>{{ cancelText(afterSalesDetail) }}</text>
        </view>
        <view v-if="afterSalesDetail.isArbPseudoData !== '1'" class="right-container" @click.stop="replySite">
          <text>回复网点</text>
        </view>
      </view>
      <view v-if="status === 2 && afterSalesDetail.isArbPseudoData !== '1'" class="submit-box">
        <view v-if="!isClaim" class="middle-container" @click.stop="replySite">
          <text>回复网点</text>
        </view>
        <view v-if="isClaim" class="left-container half-width" @click.stop="concelBack">
          <text>回复网点</text>
        </view>
        <view v-if="isClaim" class="right-container half-width" @click.stop="goUploadClaim">
          <text>上传理赔证明</text>
        </view>
      </view>
      <view v-if="status === 3" class="submit-box">
        <view class="middle-container" @click.stop="regainActive">
          <text>重新激活</text>
        </view>
      </view>
      <view v-if="status === 4" class="submit-box">
        <view class="left-container" @click.stop="concelBack">
          <text>{{ cancelText(afterSalesDetail) }}</text>
        </view>
        <view class="right-container" @click.stop="regainActive">
          <text>重新激活</text>
        </view>
      </view>
    </view>
  </block>
</template>

<script>
import { afterSalesCommon } from '@/my/mixins/afterSalesCommon'

export default {
  name: 'footerBtns',
  mixins: [afterSalesCommon],
  props: {
    afterSalesDetail: {
      type: Object,
      default() {
        return {}
      }
    }
  },
  data() {
    return {}
  },
  computed: {
    isClaim() {
      return ['claim_damaged', 'claim_shortage', 'claim_loss'].includes(this.afterSalesDetail.orderType)
    },
    status() {
      const { afterSalesDetail, typeCodes } = this
      const isFlag = typeCodes.includes(afterSalesDetail.orderType)
      if (afterSalesDetail.orderStatusCode !== 'third_finished' && isFlag) {
        return 1
      }
      if (afterSalesDetail.orderStatusCode !== 'third_finished' && !isFlag) {
        return 2
      }
      if (afterSalesDetail.orderStatusCode === 'third_finished' && !isFlag) {
        return 3
      }
      if (afterSalesDetail.orderStatusCode === 'third_finished' && isFlag) {
        return 4
      }
      return 1
    }
  },

  mounted() {},
  methods: {
    goUploadClaim() {
      this.$emit('goUploadClaim')
    },
    concelBack() {
      this.$emit('concelBack')
    },
    replySite() {
      this.$emit('replySite')
    },
    regainActive() {
      this.$emit('regainActive')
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
      font-weight: 400;
      color: #0659ee;
      margin-right: 30rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      &.half-width {
        width: 330rpx;
      }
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
      &.half-width {
        width: 330rpx;
      }
    }
    .middle-container {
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
