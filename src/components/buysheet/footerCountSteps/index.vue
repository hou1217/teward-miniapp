<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2023-12-18 09:41:23
-->
<template>
  <block>
    <view class="send-footer-submit" catchtouchmove="true">
      <view class="submit-box">
        <view class="total-count" :class="totalCount ? 'total-count-active' : ''" @click.stop="addAfterSales">
          已选{{ totalCount }}
          <image
            v-if="totalCount > 0"
            class="total-count-img"
            src="https://fscdn.zto.com/pubucket/dfs1407360564386406401/named/6dbdec752fb44a86a4255a892128b8a7.png"
            mode="aspectFit"
          />
        </view>
        <view class="right-container" :class="totalCount === 0 ? 'disabled' : ''" @click.stop="steps">
          <span class="txt">下一步</span>
        </view>
      </view>
    </view>
  </block>
</template>

<script>
import { showTip } from '@/utils/util'

export default {
  name: 'footerAfterSalesAdd',
  props: {
    selectMulList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      totalCount: 0
    }
  },
  computed: {},
  watch: {
    selectMulList: {
      handler(newValue, oldValue) {
        this.totalCount = Number(newValue.length)
      },

      immediate: true,
      deep: true
    }
  },
  mounted() {},
  methods: {
    addAfterSales() {
      if (!this.totalCount) return
      this.$emit('confirmSteps')
    },
    steps() {
      if (!this.totalCount) {
        showTip('请选择充值的面单', '', 2000)
        return
      }
      this.$emit('steps')
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';
.send-footer-submit {
  width: 100%;
  // height: $--send-footer-height;
  z-index: 10;
  background: #fff;
  position: fixed;
  padding-top: 20rpx;
  bottom: 0;
  // padding-bottom: 20rpx;
  // padding-bottom: env(safe-area-inset-bottom);
  // padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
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
    padding: 0 32rpx;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .total-count {
      color: #1f2835;
      font-size: 28rpx;
      display: flex;
      align-items: center;
      &.total-count-active {
        color: #006aff;
      }
      .total-count-img {
        width: 36rpx;
        height: 36rpx;
      }
    }
    .right-container {
      width: 200rpx;
      height: 88rpx;
      border-radius: 44rpx;
      background: #006aff;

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
      // .txt {
      //   margin-left: 7rpx;
      // }
    }
  }
}
</style>
