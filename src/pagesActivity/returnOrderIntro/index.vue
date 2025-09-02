<template>
  <view class="return-order-intro">
    <scroll-view scroll-y class="return-order-intro-wrap">
      <image
        mode="widthFix"
        :show-menu-by-longpress="true"
        class="return-order-intro-image"
        src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/return-order-intro.png"
      ></image>
      <view class="return-order-area">
        <image :show-menu-by-longpress="true" class="return-order-image" :src="returnUniUrl"></image>
      </view>
    </scroll-view>
    <!-- 底部固定提交栏 -->
    <view class="submit-bar">
      <view class="submit-bar-btn">
        <view class="activity-detail" @tap="onViewPrice">查看报价</view>
        <view class="submit-btn" @tap="goOrder">已了解 去下单</view>
      </view>
    </view>
  </view>
</template>

<script>
import { getPropertiesFromApollo } from '@/api/userInfo'
import { walletRegisterQueryApi } from '@/api/buySheet/buySheet'

export default {
  name: 'index',
  data() {
    return {
      returnUniUrl: ''
    }
  },
  onLoad(options) {
    this.getReturnUniUrl()
  },
  onShow() {},
  methods: {
    async onViewPrice() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) {
        return
      }
      uni.navigateTo({
        url: `/pagesActivity/activityQuoteList/index?channel=`
      })
    },
    async goOrder() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) {
        return
      }
      uni.setStorageSync('hasKnowReturnOrder', true)
      walletRegisterQueryApi({}).then(res => {
        if (res.status) {
          const freightMoney = res.result[0]?.freightMoney || 0
          if (freightMoney === 0) {
            uni.showModal({
              title: '“优惠寄运费”余额不足',
              content: `钱包“优惠寄运费”余额充足才可下单\r\n当前余额 ¥${freightMoney}`,
              cancelText: '取消',
              confirmText: '立即充值',
              cancelColor: '#999DA3',
              confirmColor: '#006AFF',
              success: res => {
                if (res.confirm) {
                  // 跳转充值
                  uni.navigateTo({
                    url: '/pagesActivity/freightRecharge/index'
                  })
                } else if (res.cancel) {
                }
              }
            })
            return
          }
          uni.redirectTo({
            url: '/pagesPackage/newOrder/returnAndRetrievalOrder'
          })
        }
      })
    },
    getReturnUniUrl() {
      getPropertiesFromApollo({
        apolloKey: 'xcxgateway.returnSendCardMiniUrl'
      }).then(res => {
        if (res.status) {
          this.$nextTick(() => {
            this.returnUniUrl = res.result
          })
        } else {
          this.returnUniUrl = ''
        }
      })
    }
  }
}
</script>

<style scoped lang="scss">
.submit-bar-btn {
  display: flex;
  align-items: center;
  width: 100%;
  justify-content: space-between;
  padding-bottom: env(safe-area-inset-bottom);
  .activity-detail {
    font-size: 32rpx;
    font-weight: 500;
    color: #006aff;
    border-radius: 44rpx;
    padding: 20rpx 40rpx;
    border: 2rpx solid #006aff;
  }
  .submit-btn {
    text-align: center;
    width: 454rpx;
    font-size: 32rpx;
    font-weight: 500;
    color: #ffffff;
    border-radius: 44rpx;
    padding: 20rpx 40rpx;
    background: linear-gradient(94deg, #ff912a 3%, #ff8b20 98%);
    box-sizing: border-box;
    border: 1rpx solid;
    border-image: linear-gradient(177deg, rgba(255, 255, 255, 0) 42%, #ffda60 88%) 1;
    box-shadow: 0 4rpx 10rpx 0 rgba(223, 73, 10, 0.48), inset 2rpx 2rpx 2rpx 0 rgba(255, 255, 255, 0.45);
  }
}
.submit-bar {
  width: 686rpx;
  background: #fff;
  box-shadow: 0 0 8rpx 0 #e6e6e6;
  padding: 16rpx 32rpx;
  position: fixed;
  bottom: 0;
  left: 0;
}
.return-order-intro {
  width: 100%;
  height: 100%;
  background-color: #d1f8ff;
  position: relative;
  .return-order-intro-wrap {
    overflow: auto;
    position: relative;
    height: 100vh;
    .return-order-intro-image {
      width: 100%;
    }
  }
  .return-order-area {
    position: absolute;
    top: 987rpx;
    right: 228rpx;
    .return-order-image {
      width: 142rpx;
      height: 142rpx;
    }
  }
}
</style>
