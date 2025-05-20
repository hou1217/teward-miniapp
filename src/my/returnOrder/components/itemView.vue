<template>
  <!-- 售后卡片容器 -->
  <view class="after-sale-card">
    <!-- 头部信息 -->
    <view class="card-header">
      <view class="serial-info" @click="onChecked">
        <img
          class="checked-icon"
          :src="
            item.checked
              ? 'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:30822eb4483b4dbeafe91a879051f8a7.png'
              : 'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:de1eb5b074ae46a68d7175fb3b9d3a4d.png'
          "
        />
        <text class="serial-number"
          >{{ splitNumber.prefix }}<text class="boldTxt">{{ splitNumber.suffix }}</text></text
        >
        <img
          class="plat-logo"
          :src="
            item.platformLogo ||
              'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:d4cd107c24b94a829a53277fac252679.png'
          "
        />
      </view>
      <text v-if="item.aftersaleStatusDesc" class="status-tag orange">{{ item.aftersaleStatusDesc }}</text>
      <text class="close-btn" @tap="onDelItem">×</text>
    </view>

    <!-- 商品信息区 -->
    <view class="product-info" @click="handleProductList">
      <!-- 商品图片 -->
      <view class="picture-container">
        <img
          :src="
            item.aftersaleGoodsList.length > 0
              ? item.aftersaleGoodsList[0].picPath
              : 'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:d4cd107c24b94a829a53277fac252679.png'
          "
          class="product-thumb"
          mode="aspectFill"
        />
        <view
          v-if="item.aftersaleGoodsList && item.aftersaleGoodsList.length > 0"
          class="product-count"
          @click="handleProductList"
        >
          {{ item.aftersaleGoodsList.length }}个商品
          <img
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:47d44085e8a7468dbce4d7e14e9e9c2a.png"
            style="width: 24rpx;height: 24rpx;"
          />
        </view>
      </view>

      <!-- 文字信息 -->
      <view class="text-info">
        <view class="product-name">{{
          item.shopName && item.shopName.length > 20 ? item.shopName.slice(0, 20) + '...' : item.shopName
        }}</view>
        <view class="meta-info">
          <text class="after-sale-no">售后编号：{{ item.aftersaleId || '' }}</text>
        </view>
        <view v-if="item.aftersaleRemark" class="remark-tag">已备注</view>
      </view>
    </view>

    <!-- 底部操作栏 -->
    <view class="action-bar">
      <text class="refund-amount">退款金额：￥{{ item.aftersaleAmount || '' }}</text>
      <view class="flexRow">
        <view v-if="btns.includes('reject') && item.isShowRejectRefundBtn" class="reject-btn" @click="onRejectRefund">
          <text class="btn-text">拒绝退款</text>
        </view>
        <view v-if="btns.includes('refund') && item.isShowApproveRefundBtn" class="refuse-btn" @click="onApproveRefund">
          <text class="btn-text">同意退款</text>
        </view>
      </view>
    </view>
  </view>
</template>
<script>
import { PLATFORM_BTN_OPTIONS } from '../constant'

export default {
  props: {
    item: {
      type: Object,
      default: null
    },
    curPlatform: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      PLATFORM_BTN_OPTIONS
    }
  },
  computed: {
    btns() {
      const btns = this.PLATFORM_BTN_OPTIONS.find(item => item.platform === this.item.platformId)
      if (btns && btns.btn) {
        return btns.btn
      }
      return []
    },
    splitNumber(splitFromEnd = 4) {
      if (!this.item.returnBillCode) {
        return {
          prefix: '',
          suffix: ''
        }
      }
      const splitIndex = this.item.returnBillCode.length - 4

      const firstPart = this.item.returnBillCode.slice(0, splitIndex) // "321432"
      const lastFour = this.item.returnBillCode.slice(splitIndex)

      return {
        prefix: firstPart || '',
        suffix: lastFour || ''
      }
    }
  },
  methods: {
    handleProductList() {
      if (this.item.aftersaleGoodsList && this.item.aftersaleGoodsList.length > 0) {
        this.$emit('onOpenGoodListModal', this.item)
      }
    },
    onDelItem() {
      this.$emit('onDelete', [this.item])
    },
    onChecked() {
      this.$emit('onChecked', this.item)
    },
    onApproveRefund() {
      this.$emit('onClickRefund', [this.item])
    },
    onRejectRefund() {
      this.$emit('onClickReject', [this.item])
    }
  }
}
</script>

<style lang="scss" scoped>
.after-sale-card {
  background: #ffffff;
  border-radius: 24rpx;
  padding: 16rpx 24rpx;
  margin: 0 20rpx 16rpx 20rpx;

  .card-header {
    display: flex;
    align-items: center;
    margin-bottom: 16rpx;
    position: relative;

    .close-btn {
      position: absolute;
      font-size: 56rpx;
      right: 0;
      color: #999da3;
    }
    .serial-info {
      display: flex;
      align-items: center;

      .blue-cert {
        background: #1890ff;
        color: #fff;
        font-size: 20rpx;
        padding: 4rpx 12rpx;
        border-radius: 4rpx;
        margin-right: 16rpx;
      }

      .serial-number {
        color: 000a19;
        font-size: 28rpx;
        margin-left: 10rpx;
      }
      .boldTxt {
        font-weight: bold;
        margin-left: 10rpx;
      }
      .plat-logo {
        width: 34rpx;
        height: 34rpx;
        border-radius: 17rpx;
        margin: 0 10rpx;
      }
    }

    .status-tag {
      /* 自动布局子元素 */
      /* 自动布局 */
      display: flex;
      flex-direction: column;
      padding: 2rpx 12rpx;
      border-radius: 4rpx;
      font-size: 24rpx;

      &.orange {
        color: #d74f00;
        background: #fbede6;
      }
    }
  }

  .product-info {
    display: flex;
    margin-bottom: 32rpx;

    .picture-container {
      width: 126rpx;
      height: 126rpx;
      position: relative;
      display: flex;
      justify-content: center;
      margin-right: 16rpx;
    }
    .product-count {
      height: 30rpx;

      background: #007aff;
      position: absolute;
      bottom: 9rpx;
      border-radius: 40rpx;
      padding: 0rpx 6rpx;
      display: flex;
      flex-direction: row;
      align-items: center;
      color: #fff;
      font-size: 20rpx;

      .arrow {
        margin-left: 10rpx;
        font-size: 24rpx;
      }
    }

    .product-thumb {
      width: 126rpx;
      height: 126rpx;
      border-radius: 20rpx;
    }

    .text-info {
      flex: 1;
      height: 124rpx;
      box-sizing: border-box;
      background-color: #f2f3f5;
      padding: 20rpx;
      border-radius: 20rpx;
      position: relative;
      .product-name {
        font-size: 28rpx;
        font-weight: bold;
        color: #1f2835;
        line-height: 1.4;
        display: -webkit-box;

        overflow: hidden;

        white-space: nowrap; /* 禁止换行 */
        text-overflow: ellipsis;
      }

      .meta-info {
        margin-top: 10rpx;
        display: flex;
        align-items: center;
        .after-sale-no {
          color: #999;
          font-size: 24rpx;
          margin-right: 16rpx;
        }
      }
      .remark-tag {
        color: #006aff;
        font-size: 24rpx;
        text-align: right;
        position: absolute;
        bottom: 20rpx;
        right: 20rpx;
      }
    }
  }

  .action-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .refund-amount {
      color: #333333;
      font-size: 24rpx;
    }

    .flexRow {
      display: flex;
      flex-direction: row;
    }
    .reject-btn {
      /* 尺寸与形状 */
      width: 166rpx;
      height: 56rpx;
      border-radius: 44rpx; /* 椭圆形参数 */

      /* 边框与背景 */
      border: 2rpx solid #e0e0e0; /* 浅灰边框 */
      background-color: #ffffff;

      /* 文字样式 */
      display: flex;
      justify-content: center;
      align-items: center;

      /* 交互效果 */
      transition: all 0.3s;
      box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08); /* 立体阴影 */

      .btn-text {
        color: #1f2835;
        font-size: 26rpx;
      }
    }
    .refuse-btn {
      /* 尺寸与形状 */
      width: 166rpx;
      height: 56rpx;
      border-radius: 44rpx; /* 椭圆形参数 */

      /* 边框与背景 */
      border: 2rpx solid #006aff; /* 浅灰边框 */
      background-color: #ffffff;
      margin-left: 32rpx;
      /* 文字样式 */
      display: flex;
      justify-content: center;
      align-items: center;

      /* 交互效果 */
      transition: all 0.3s;
      box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08); /* 立体阴影 */

      .btn-text {
        color: #006aff;
        font-size: 26rpx;
      }
    }
  }
}
</style>
