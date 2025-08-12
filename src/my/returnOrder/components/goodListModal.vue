<template>
  <view v-if="visible" class="modal-mask" @click="handleClose">
    <view class="modal-container">
      <!-- 头部 -->
      <view class="modal-header">
        <text class="title">商品信息</text>
        <cover-image
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:cfb224b0962449d68ead5487f7cf5bb1.png"
          class="del-icon"
          @click="handleClose"
        />
      </view>

      <!-- 主体内容 -->
      <view class="content-wrapper">
        <!-- 订单信息 -->
        <view class="info-group">
          <view class="flexBetween">
            <view class="info-item">
              <text class="label boldTxt">运单号：</text>
              <text class="value boldTxt">{{ goods.returnBillCode || '' }}</text>
            </view>
            <view v-if="goods.aftersaleId" class="info-item">
              <text class="label boldTxt">退款金额：</text>
              <text class="price boldTxt">¥{{ goods.aftersaleAmount || '' }}</text>
            </view>
            <view v-else class="info-item">
              <text class="label boldTxt">订单金额：</text>
              <text class="price boldTxt">¥{{ goods.orderAmount || '' }}</text>
            </view>
          </view>

          <view v-if="goods.aftersaleId" class="info-item">
            <text class="label">售后状态：</text>
            <text class="value">{{ goods.aftersaleStatusDesc || '' }}</text>
          </view>
          <view v-if="goods.aftersaleId" class="info-item">
            <text class="label">售后编号：</text>
            <text class="value">{{ goods.aftersaleId || '' }}</text>
          </view>
          <view v-else class="info-item">
            <text class="label">订单编号：</text>
            <text class="value">{{ goods.orderId || '' }}</text>
          </view>
        </view>

        <!-- 商品列表 -->
        <scroll-view
          scroll-y
          class="goods-list"
          :style="{
            height: goods.isShowRejectRefundBtn || goods.isShowApproveRefundBtn ? '36vh' : '900rpx'
          }"
        >
          <view class="good-list-container">
            <view v-for="(item, index) in goods.aftersaleGoodsList" :key="index" class="goods-item">
              <image :src="item.picPath" class="goods-image" mode="aspectFill" />
              <view class="goods-info">
                <text class="goods-title">{{ item.title }}</text>
                <text class="goods-quantity">×{{ item.num }}</text>
              </view>
            </view>
          </view>
        </scroll-view>
      </view>

      <!-- 底部按钮 -->
      <view v-if="goods.isShowRejectRefundBtn || goods.isShowApproveRefundBtn" class="action-buttons">
        <view v-if="goods.isShowRejectRefundBtn" class="btn refuse-btn" @click="handleReject">拒绝退款</view>
        <view v-if="goods.isShowApproveRefundBtn" class="btn agree-btn" @click="handleRefund">同意退款</view>
      </view>
    </view>
  </view>
</template>

<script>
import { PLATFORM_BTN_OPTIONS } from '../constant'

export default {
  props: {
    visible: Boolean,
    goods: {
      // 商品数据
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      PLATFORM_BTN_OPTIONS
    }
  },
  computed: {
    footerBtns() {
      const btns = this.PLATFORM_BTN_OPTIONS.find(item => item.platform === this.goods.platformId)
      if (btns) {
        return btns.footerBtns
      }
      return []
    },
    btn() {
      const btns = this.PLATFORM_BTN_OPTIONS.find(item => item.platform === this.goods.platformId)
      if (btns) {
        return btns.btn
      }
      return []
    }
  },
  methods: {
    handleClose() {
      this.$emit('close')
    },
    handlerRemark() {
      this.$emit('handlerRemark', [this.goods])
    },
    handleReject() {
      this.$emit('handleReject', [this.goods])
    },
    handleRefund() {
      this.$emit('handleRefund', [this.goods])
    }
  }
}
</script>

<style lang="scss" scoped>
.modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-container {
  width: 100%;
  height: 1061rpx;
  background: #fff;
  border-radius: 16rpx;
  position: absolute;
  bottom: 0;
}

.modal-header {
  height: 100rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1rpx solid #eee;
  position: relative;

  .title {
    font-size: 34rpx;
    color: #333;
    font-weight: 500;
  }

  .del-icon {
    position: absolute;
    right: 30rpx;
    width: 28rpx;
    height: 28rpx;
  }
}

.content-wrapper {
  height: calc(950rpx - env(safe-area-inset-bottom));
  background: #f2f3f5;
}

.info-group {
  background: #ffffff;
  padding: 24rpx;
  .flexBetween {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .boldTxt {
    font-size: 28rpx;
    font-weight: bold;
    color: #1f2835;
  }
  .info-item {
    display: flex;

    margin-bottom: 4rpx;
    font-size: 24rpx;

    .label {
      color: #1f2835;
    }
    .value {
      color: #1f2835;
    }
    .price {
      font-weight: bold;
    }
  }
}

.goods-list {
  .good-list-container {
    padding-bottom: calc(180rpx + env(safe-area-inset-bottom));
  }
  .goods-item {
    display: flex;
    padding: 16rpx;
    margin: 16rpx 24rpx;
    background: #ffffff;
    border-radius: 24rpx;

    .goods-image {
      width: 124rpx;
      height: 124rpx;
      border-radius: 20rpx;
      margin-right: 20rpx;
    }

    .goods-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      white-space: normal;
    }

    .goods-title {
      font-size: 28rpx;
      color: #1f2835;
      font-weight: bold;
      line-height: 1.4;
      margin-top: 6rpx;
    }

    .goods-quantity {
      font-size: 28rpx;
      align-self: flex-end;
      color: #1f2835;
      font-weight: bold;
      position: absolute;
      bottom: 0;
    }
  }
}

.action-buttons {
  display: flex;
  padding: 30rpx;
  flex-direction: row;
  justify-content: flex-end;

  .btn {
    height: 88rpx;
    border-radius: 44rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28rpx;
    padding: 0 40rpx;
    margin-right: 32rpx;

    &.remark-btn {
      color: #666;
      border: 2rpx solid #e0e1e3;
    }

    &.refuse-btn {
      border: 1rpx solid #e64340;
      color: #e64340;
      margin: 0 30rpx;
    }

    &.agree-btn {
      background: #007aff;
      color: #fff;
    }
  }
}
</style>
