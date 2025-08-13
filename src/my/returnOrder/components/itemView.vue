<template>
  <!-- 售后卡片容器 -->
  <view class="after-sale-card">
    <!-- 头部信息 -->
    <view class="card-header">
      <view class="serial-info" @click="onChecked">
        <image
          v-if="showOperatBtn"
          class="checked-icon"
          :src="
            item.checked
              ? 'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:30822eb4483b4dbeafe91a879051f8a7.png'
              : 'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:de1eb5b074ae46a68d7175fb3b9d3a4d.png'
          "
        />
        <text v-if="item.billType && [1, 2, 3, 4].includes(item.billType)" class="billType">{{
          BILL_TYPE_OPTIONS[item.billType]
        }}</text>
        <text v-if="item.returnBillCode" class="serial-number"
          >{{ splitNumber.prefix }}<text class="boldTxt">{{ splitNumber.suffix }}</text></text
        >
        <image v-if="item.platformLogo" class="plat-logo" :src="item.platformLogo" />
      </view>
      <text v-if="item.aftersaleStatusDesc" class="status-tag orange">{{ item.aftersaleStatusDesc }}</text>
      <image
        v-if="showOperatBtn"
        src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:cfb224b0962449d68ead5487f7cf5bb1.png"
        class="del-icon"
        @tap="onDelItem"
      />
    </view>

    <!-- 商品信息区 -->
    <view class="product-info" @click="handleProductList">
      <!-- 商品图片 -->
      <view class="picture-container">
        <image
          :src="
            item.aftersaleGoodsList && item.aftersaleGoodsList.length > 0
              ? item.aftersaleGoodsList[0].picPath
              : 'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:6c3d4036f98f4c149ae371e860b9702d.png'
          "
          class="product-thumb"
          mode="aspectFill"
        />
        <view
          v-if="item.aftersaleGoodsList && item.aftersaleGoodsList.length > 1"
          class="product-count"
          @click="handleProductList"
        >
          {{ item.aftersaleGoodsList.length }}种商品
          <image
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:47d44085e8a7468dbce4d7e14e9e9c2a.png"
            style="width: 24rpx;height: 24rpx;"
          />
        </view>
      </view>

      <!-- 文字信息 -->
      <view class="text-info">
        <view class="product-name">{{ item.aftersaleGoodsList | goodName }}</view>
        <view v-if="item.aftersaleGoodsList" class="meta-info">
          <text v-if="item.aftersaleId || item.orderId" class="after-sale-no"
            >{{ item.aftersaleGoodsList | skuPropertiesName }} x{{
              item.aftersaleGoodsList[0] ? item.aftersaleGoodsList[0].num : 0
            }}</text
          >
          <text v-if="item.aftersaleId" class="after-sale-no">售后编号：{{ item.aftersaleId || '' }}</text>
          <text v-else-if="item.orderId" class="after-sale-no">订单编号：{{ item.orderId || '' }}</text>
        </view>
        <view v-if="item.aftersaleRemark" class="remark-tag">已备注</view>
      </view>
    </view>
    <view v-if="item.aftersaleId || item.orderId" class="afterSale-info">
      <view v-if="item.verifyGoodsStatus">
        <text class="gray-txt">验货结果：</text>
        <text
          >收货商品数({{
            item.aftersaleGoodsList && item.aftersaleGoodsList.length > 0
              ? item.aftersaleGoodsList[0].returnGoodsNum
              : 0
          }})</text
        >
        <text class="ml10"
          >次品数({{
            item.aftersaleGoodsList && item.aftersaleGoodsList.length > 0
              ? item.aftersaleGoodsList[0].defectiveGoodsNum
              : 0
          }})</text
        >
      </view>
    </view>
    <!-- 底部操作栏 -->
    <view v-if="item.aftersaleId" class="action-bar">
      <text v-if="item.aftersaleAmount != null" class="refund-amount gray-txt"
        >退款金额：￥{{ item.aftersaleAmount }}</text
      >
      <view class="flexRow">
        <view v-if="showOperatBtn && item.isShowRejectRefundBtn" class="reject-btn" @click="onRejectRefund">
          <text class="btn-text">拒绝退款</text>
        </view>
        <view v-if="showOperatBtn && item.isShowApproveRefundBtn" class="refuse-btn" @click="onApproveRefund">
          <text class="btn-text">同意退款</text>
        </view>
        <view v-if="item.aftersaleId || item.orderId" class="refuse-btn" @click="onVerifyGoods">
          <text class="btn-text">{{ item.verifyGoodsStatus ? '重新验货' : '去验货' }}</text>
        </view>
      </view>
    </view>
    <view v-else class="action-bar">
      <text v-if="item.orderAmount != null" class="refund-amount gray-txt">订单金额：￥{{ item.orderAmount }}</text>
      <view class="flexRow">
        <view
          v-if="
            (item.aftersaleId || item.orderId) &&
              item.aftersaleGoodsList &&
              item.aftersaleGoodsList[0] &&
              item.aftersaleGoodsList[0].verifyGoodsId
          "
          class="refuse-btn"
          @click="onVerifyGoods"
        >
          <text class="btn-text">{{ item.verifyGoodsStatus ? '重新验货' : '去验货' }}</text>
        </view>
      </view>
    </view>
    <img
      v-if="item.verifyGoodsStatus"
      src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:cd6f3217f5c141bbb8246c7aa8e408c3.png"
      class="hasChecked"
    />
  </view>
</template>
<script>
import { PLATFORM_BTN_OPTIONS, BILL_TYPE_OPTIONS } from '../constant'

export default {
  filters: {
    goodName(val) {
      if (val && val.length) {
        return val && val[0].title && val[0].title.length > 17 ? `${val[0].title.slice(0, 17)}...` : val[0].title
      }
      return '未知商品'
    },
    skuPropertiesName(val) {
      if (val && val.length) {
        return val && val[0].skuPropertiesName
      }
      return ''
    }
  },
  props: {
    item: {
      type: Object,
      default: null
    },
    curPlatform: {
      type: String,
      default: ''
    },
    showOperatBtn: {
      type: Boolean,
      default: false
    },
    goodCheckSwitch: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      PLATFORM_BTN_OPTIONS,
      BILL_TYPE_OPTIONS
    }
  },
  computed: {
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
      if (this.item.aftersaleGoodsList && this.item.aftersaleGoodsList.length > 1) {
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
    },
    onVerifyGoods() {
      this.$emit('onClickCheck', this.item)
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
  position: relative;

  .hasChecked {
    width: 112rpx;
    height: 112rpx;
    position: absolute;
    top: 40rpx;
    right: 42rpx;
  }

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
        color: #666;
        font-size: 28rpx;
        margin-left: 10rpx;
      }
      .billType {
        font-size: 26rpx;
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
    .del-icon {
      width: 28rpx;
      height: 28rpx;
      position: absolute;
      right: 0;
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
      }

      .meta-info {
        margin-top: 10rpx;
        display: flex;
        flex-direction: column;

        align-items: flex-start;
        .after-sale-no {
          color: #999;
          font-size: 24rpx;
          margin-right: 16rpx;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          width: 420rpx;
        }
      }
      .remark-tag {
        width: 100rpx;
        height: 50rpx;
        line-height: 50rpx;
        color: #006aff;
        font-size: 24rpx;
        text-align: right;
        position: absolute;
        text-align: center;
        bottom: 0rpx;
        right: 0rpx;
        border-radius: 20px 0px 20px 0px;
        /* 蓝色/B10-浅色、白底悬浮、tag */
        background: #e6f0ff;
      }
    }
  }
  .gray-txt {
    color: #999da3;
    font-size: 24rpx;
  }
  .ml10 {
    margin-left: 10rpx;
  }
  .afterSale-info {
    display: flex;
    justify-content: space-between;
    font-size: 22rpx;
    color: #333333;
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
      /* 文字样式 */

      .btn-text {
        color: #eb2a33;
        font-size: 26rpx;
      }
    }
    .refuse-btn {
      margin-left: 24rpx;

      .btn-text {
        color: #006aff;
        font-size: 26rpx;
      }
    }
  }
}
</style>
