<template>
  <view class="guidewrap">
    <image class="success-icon" src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/success-end.png" />
    <view class="title">活动报名成功</view>
    <view class="guideList">
      <view class="guideone">
        <view class="onetext">
          <view class="dato"></view>
          <text>线下订单支持小程序直接下单、打单</text>
        </view>
        <!--        <view class="jumpurl" @tap="onMakeOrder">-->
        <!--          <view class="order-btn">去下单</view>-->
        <!--        </view>-->
      </view>
      <view class="guideone">
        <view class="onetext">
          <view class="dato"></view>
          <text>电商平台订单需在电脑端打单发货</text>
        </view>
        <!--        <view class="jumpurl" @tap="onCopyCode">-->
        <!--          <text>复制链接</text>-->
        <!--          <img-->
        <!--            class="topView-right-copy"-->
        <!--            src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:e7c46719ad634614a10c27e00b308951.png"-->
        <!--          />-->
        <!--        </view>-->
      </view>
      <view class="btn-list">
        <view class="important-btn" @tap="onMakeOrder">立即下单</view>
        <view class="default-btn" @tap="onCopyCodeShop">复制链接，电脑浏览器打开</view>
      </view>
      <!--      <view class="guideone">-->
      <!--        <view class="onetext">-->
      <!--          <view class="dato"></view>-->
      <!--          <text>电商平台订单需在电脑端打单发货</text>-->
      <!--        </view>-->
      <!--        &lt;!&ndash;        <view class="jumpurl" @tap="onCopyCodeShop">&ndash;&gt;-->
      <!--        &lt;!&ndash;          <text>复制链接</text>&ndash;&gt;-->
      <!--        &lt;!&ndash;          <img&ndash;&gt;-->
      <!--        &lt;!&ndash;            class="topView-right-copy"&ndash;&gt;-->
      <!--        &lt;!&ndash;            src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:e7c46719ad634614a10c27e00b308951.png"&ndash;&gt;-->
      <!--        &lt;!&ndash;          />&ndash;&gt;-->
      <!--        &lt;!&ndash;        </view>&ndash;&gt;-->
      <!--      </view>-->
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
  border-radius: 20rpx;
  background: linear-gradient(180deg, #e7f4ff 10%, #ffffff 88%);
  border-image: linear-gradient(180deg, #ffffff 1%, rgba(255, 255, 255, 0) 100%);
  .success-icon {
    width: 80rpx;
    height: 80rpx;
  }
  .title {
    font-size: 36rpx;
    font-weight: 600;
    color: #1f2835;
    padding-top: 20rpx;
  }
  .btn-list {
    padding-top: 42rpx;
    .important-btn {
      border-radius: 44rpx;
      background: linear-gradient(93deg, #ff912a 3%, #ff8b20 99%);
      border-image: linear-gradient(176deg, rgba(255, 255, 255, 0) 43%, #ffda60 83%);
      box-shadow: 0rpx 4rpx 10rpx 0rpx rgba(223, 73, 10, 0.48), inset 2rpx 2rpx 2rpx 0rpx rgba(255, 255, 255, 0.45);
      font-size: 30rpx;
      font-weight: 600;
      padding: 23rpx 0;
      color: #ffffff;
      text-align: center;
    }
    .default-btn {
      margin-top: 32rpx;
      border-radius: 44rpx;
      border: 2rpx solid #e0e1e3;
      font-size: 30rpx;
      padding: 23rpx 0;
      color: #1f2835;
    }
  }
  .guideList {
    .guideone {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 24rpx;
      .onetext {
        display: flex;
        align-items: center;
        .dato {
          width: 16rpx;
          height: 16rpx;
          border-radius: 50%;
          background: #006aff;
          margin-right: 12rpx;
        }
        text {
          font-size: 30rpx;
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
