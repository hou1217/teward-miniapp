<template>
  <uni-popup ref="pricePopup" type="bottom" :mask-click="true" :returnClose="true" zIndex="9" @close="closeEmit">
    <view class="sheet-popup">
      <view class="sheet-popup-close" @tap="btnClose"></view>
      <view class="sheet-popup-header">费用明细</view>
      <view class="price-list">
        <view class="price-item">
          <text>面单费</text>
          <text
            >￥{{
              !sheetAmount ||
              sheetAmount.payFee === underfind ||
              sheetAmount.payFee === null ||
              sheetAmount.payFee === ''
                ? '-'
                : sheetAmount.payFee
            }}</text
          >
        </view>
        <view class="price-item">
          <text>手续费</text>
          <view class="sheetAmount">
            <!-- #ifdef MP-ALIPAY -->
            <text class="underline"
              >￥{{
                !sheetAmount ||
                sheetAmount.originalServiceFee === underfind ||
                sheetAmount.originalServiceFee === null ||
                sheetAmount.originalServiceFee === ''
                  ? '-'
                  : sheetAmount.originalServiceFee
              }}</text
            >
            <!-- #endif -->
            <text class="serviceFee"
              >￥{{
                !sheetAmount ||
                sheetAmount.serviceFee === underfind ||
                heetAmount.serviceFee === null ||
                heetAmount.serviceFee === ''
                  ? '-'
                  : sheetAmount.serviceFee
              }}</text
            >
          </view>
        </view>
      </view>
    </view>
  </uni-popup>
</template>
<script>
import uniPopup from '@/components/uni-popup/uni-popup'

export default {
  components: {
    uniPopup
  },
  props: {
    sheetAmount: {
      type: Object,
      default() {
        return {}
      }
    }
  },
  data() {
    return {}
  },
  methods: {
    // 打开弹框
    open() {
      this.$refs.pricePopup.open()
      console.log('----newVal:', this.sheetAmount)
    },
    // 关闭弹框
    close() {
      this.$refs.pricePopup.close()
    },
    // 关闭上报
    closeEmit() {
      this.$emit('pricePopupClose')
    },
    // 按钮关闭
    btnClose() {
      this.close()
      this.closeEmit()
    }
  }
}
</script>
<style scoped lang="scss">
.sheet-popup {
  position: relative;
  background: #fff;
  border-top-left-radius: 24rpx;
  border-top-right-radius: 24rpx;
  padding-bottom: calc(148rpx + env(safe-area-inset-bottom));
  .sheet-popup-close {
    width: 28rpx;
    height: 28rpx;
    background: url('https://fscdn.zto.com/fs41/M08/8F/B4/CgRReWQSfXiASxhRAAACRPMyPPk730.png') no-repeat;
    background-size: 100%;
    position: absolute;
    right: 30rpx;
    top: 30rpx;
  }
  .sheet-popup-header {
    line-height: 90rpx;
    font-size: 32rpx;
    color: #333;
    text-align: center;
  }
  .price-list {
    .price-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 38rpx 28rpx;
      font-size: 28rpx;
      line-height: 36rpx;
      &:last-child {
        border-bottom: 1px solid #eee;
      }
    }
  }
  .sheetAmount {
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }

  .underline {
    text-decoration: line-through;
    margin-right: 15rpx;
  }
  .serviceFee {
    color: #f75259;
  }
}
</style>
