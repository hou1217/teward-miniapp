<template>
  <view class="guidewrap">
    <view class="title">活动报名成功, 您可开始打单发货</view>
    <view class="guideList">
      <view class="guideone">
        <view class="onetext">
          <view class="dato"></view>
          <text>线下订单可在移动端直接下单、打单</text>
        </view>
        <view class="jumpurl" @tap="onMakeOrder">
          <view class="go-order-btn">去下单</view>
        </view>
      </view>
      <view class="guideone">
        <view class="onetext">
          <view class="dato"></view>
          <text>线下订单可在电脑端下单、打单</text>
        </view>
        <view class="jumpurl" @tap="onCopyCode">
          <text>复制链接</text>
          <image src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/copy-blue.png" class="copy-icon" />
        </view>
      </view>
      <view class="guideone">
        <view class="onetext">
          <view class="dato"></view>
          <text>电商平台订单需在电脑端打单发货</text>
        </view>
        <view class="jumpurl" @tap="onCopyCodeShop">
          <text>复制链接</text>
          <image src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/copy-blue.png" class="copy-icon" />
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { copyInfo } from '@/utils/util'

export default {
  name: 'orderGuideSuccess',
  methods: {
    onCopyCode() {
      copyInfo('https://vip.zto.com/customPrint/v4/shop-version/print?tab=add', '复制成功，请到电脑端粘贴打开')
    },
    onCopyCodeShop() {
      copyInfo('https://vip.zto.com/e-business-version/order-list', '复制成功，请到电脑端粘贴打开')
    },
    onMakeOrder() {
      uni.navigateTo({
        url: '/pagesPackage/newOrder/newOrder'
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.guidewrap {
  width: 100%;
  border-radius: 20rpx;
  margin-top: 20rpx;
  background: linear-gradient(180deg, #e7f4ff 10%, #ffffff 88%);
  padding: 32rpx;
  box-sizing: border-box;
  border-image: linear-gradient(180deg, #ffffff 1%, rgba(255, 255, 255, 0) 100%);
  .title {
    font-size: 28rpx;
    color: #3c5c86;
  }
  .guideList {
    .guideone {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 30rpx;
      .onetext {
        display: flex;
        align-items: center;
        .dato {
          width: 14rpx;
          height: 14rpx;
          border-radius: 50%;
          background: #006aff;
          margin-right: 12rpx;
        }
        text {
          font-size: 24rpx;
          color: #1f2835;
        }
      }
      .jumpurl {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        .go-order-btn {
          border-radius: 50rpx;
          border: 1rpx solid #006aff;
          padding: 8rpx 32rpx;
          font-size: 24rpx;
          font-weight: 500;
          color: #006aff;
        }
        text {
          font-size: 24rpx;
          color: #006aff;
          margin-right: 8rpx;
        }
        .copy-icon {
          width: 24rpx;
          height: 24rpx;
        }
        .topView-right-arrow {
          width: 10rpx;
          height: 10rpx;
          border-left: 2rpx solid #006aff;
          border-bottom: 2rpx solid #006aff;
          transform: rotate(-135deg);
        }
      }
    }
  }
}
</style>
