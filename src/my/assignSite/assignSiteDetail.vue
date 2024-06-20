<template>
  <view class="assign-site-detail">
    <view class="header">
      <image
        class="top-img"
        src="https://fscdn.zto.com/fs41/M00/E2/5F/CgRReWX38g6AUasAAAAH-lbq2wM270.png"
        mode="aspectFit"
      />
      <div class="shop-item-eco">{{ detailInfo.siteName }}</div>
      <div class="shop-item-phone">{{ detailInfo.siteMobile }}</div>
    </view>
    <div class="bing-shop" @tap.stop="switchOtherShop"><span>换绑</span></div>
    <div class="bing-shop unbing-shop" @tap.stop="unbindStore"><span>解绑</span></div>
  </view>
</template>
<script>
import { listDeliverSiteApi, unbindDeliverSiteApi } from '@/api/storeShopOrder'
import { showTip } from '@/utils/util'

export default {
  data() {
    return {
      isLogin: false,
      detailInfo: null
    }
  },
  async onShow() {
    // 查询登陆情况
    const res = await this.$handleUserLogin()
    this.isLogin = !!res
    if (this.isLogin) {
      this.getDetail()
    }
  },
  methods: {
    unbindStore() {
      const that = this
      uni.showModal({
        title: '提示',
        content: `您确定要解绑该网点吗?`,
        cancelText: '取消',
        confirmText: '解绑',
        cancelColor: '#333',
        confirmColor: '#006aff',
        success(res) {
          if (res.confirm) {
            console.log('unbindDeliverSiteApi this.detailInfo====', that.detailInfo)
            unbindDeliverSiteApi({
              siteCode: that.detailInfo.siteCode
            }).then(res => {
              if (res.status) {
                showTip('解绑成功', '', 2000)
                setTimeout(() => {
                  uni.navigateBack({
                    delta: 1
                  })
                }, 600)
              } else {
                showTip(res.message || '网络异常，请稍后重试', '', 2000)
              }
            })
          }
        }
      })
    },
    switchOtherShop() {
      uni.navigateTo({
        url: '/my/assignSite/index'
      })
    },
    getDetail() {
      listDeliverSiteApi({})
        .then(des => {
          if (des.status) {
            const result = des.result || []
            const siteCode = result[0] && result[0].siteCode ? result[0].siteCode : undefined
            if (siteCode) {
              this.detailInfo = result[0]
            } else {
              uni.redirectTo({
                url: '/my/assignSite/index'
              })
            }
          }
        })
        .catch(err => {})
    }
  }
}
</script>
<style scoped lang="scss">
.header {
  width: 686rpx;
  height: 296rpx;
  margin: 0 auto;
  margin-top: 32rpx;
  box-sizing: border-box;
  background-image: url('https://fscdn.zto.com/fs8/M02/13/C2/CgRUnWZn8PWAarKWAADS2lcp85Y332.png');
  background-size: 100%;
  background-repeat: no-repeat;

  flex-direction: column;
  display: flex;
  align-items: center;
  justify-content: center;
  .top-img {
    width: 80rpx;
    height: 80rpx;
  }
  .shop-item-eco {
    font-size: 36rpx;
    font-weight: 500;
    // height: 44rpx;
    line-height: 36rpx;
    color: #1f2835;
    margin-top: 32rpx;
    width: 600rpx;
    box-sizing: border-box;
    text-align: center;
    // white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
  }
  .shop-item-phone {
    font-size: 28rpx;
    font-weight: normal;
    height: 36rpx;
    color: #999da3;
    margin-top: 8rpx;
  }
}
.bing-shop {
  width: 686rpx;
  height: 88rpx;
  box-sizing: border-box;
  border-radius: 44rpx;
  opacity: 1;
  background: #006aff;
  color: #fff;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  font-weight: 500;
  margin-top: 32rpx;
  &.unbing-shop {
    background: #ffffff;
    box-sizing: border-box;
    border: 1px solid #eb2a33;
    color: #eb2a33;
    font-weight: 400;
  }
}
</style>
