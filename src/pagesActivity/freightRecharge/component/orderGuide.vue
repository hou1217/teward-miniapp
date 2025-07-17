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
          <view class="order-btn">去下单</view>
        </view>
      </view>
      <view class="guideone">
        <view class="onetext">
          <view class="dato"></view>
          <text>线下订单可在电脑端下单、打单</text>
        </view>
        <view class="jumpurl" @tap="onCopyCode">
          <text>复制链接</text>
          <img
            class="topView-right-copy"
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:e7c46719ad634614a10c27e00b308951.png"
          />
        </view>
      </view>
      <view class="guideone">
        <view class="onetext">
          <view class="dato"></view>
          <text>电商平台订单需在电脑端打单发货</text>
        </view>
        <view class="jumpurl" @tap="onCopyCodeShop">
          <text>复制链接</text>
          <img
            class="topView-right-copy"
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:e7c46719ad634614a10c27e00b308951.png"
          />
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { copyInfo } from '@/utils/util'

export default {
  name: 'orderGuide',
  methods: {
    onCopyCode() {
      copyInfo('https://vip.zto.com/customPrint/v4/shop-version/print?tab=add', '复制成功，可前往电脑端打开')
    },
    onCopyCodeShop() {
      copyInfo('https://vip.zto.com/e-business-version/order-list', '复制成功，可前往电脑端打开')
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
  margin-top: 20rpx;
  border-radius: 20rpx;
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
        .order-btn {
          width: 136rpx;
          height: 53rpx;
          border-radius: 50rpx;
          border: 1rpx solid #006aff;
          color: #006aff;
          font-size: 24rpx;
          font-weight: 500;
          text-align: center;
          line-height: 53rpx;
        }
        text {
          font-size: 24rpx;
          color: #006aff;
          margin-right: 8rpx;
        }
        .topView-right-copy {
          width: 24rpx;
          height: 24rpx;
        }
      }
    }
  }
}
</style>
