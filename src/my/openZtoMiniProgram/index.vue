<template>
  <view class="navigate-to-zto">
    <image src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/invite.png" class="invite-image" />
    <view class="text-wrap">
      <view class="text-area">
        <view class="text-content">您的好友邀请您下单</view>
        <view class="text-content-sub">请下单并告诉我们您的收货地址和联系方式，我们会尽快处理</view>
        <view class="navigate" @tap="onNavigatevigateZtoMini">去下单</view>
      </view>
    </view>
  </view>
</template>
<script>
import { env } from '@/config/env'
import { searchShevlesNew } from '@/utils/service'

const app = getApp()
export default {
  name: 'index',
  data() {
    return {
      options: {},
      inviteId: '',
      grayForCMiniOrder: false,
      downOrderType: '',
      schedulePickUpTimeRangeType: '',
      res: ''
    }
  },
  onLoad(options) {
    console.log('options===>', options)
    this.options = options
  },
  async onShow() {
    console.log('openZto onShow', app.globalData)
    const res = await this.$handleUserLogin()
    if (!res) return
    this.getInviteId()
  },
  methods: {
    getInviteId() {
      console.log('options===>', this.options)
      searchShevlesNew({
        shevlesCode: this.options.shevlesCode
      }).then(res => {
        console.log('searchShevlesNew====>', res)
        if (!res.status) {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
          return
        }
        if (this.grayForCMiniOrder && (!res.result || !res.result.inviteId)) {
          uni.showToast({
            title: '未查询到相关邀请码信息',
            icon: 'none',
            mask: true
          })
          return
        }

        const result = res.result || {}
        this.downOrderType = result?.orderType
        this.schedulePickUpTimeRangeType = result?.schedulePickUpTimeRangeType
        this.res = res
        this.inviteId = res.result.inviteId
      })
    },
    async onNavigatevigateZtoMini() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) {
        return
      }
      console.log('this.grayForCMiniOrder===>', app.globalData.store.getters.grayMap)
      if (app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForCMiniOrder) {
        uni.navigateToMiniProgram({
          appId: env.env !== 'pro' && env.env !== 'pre' ? 'wx2c0544a2707d8550' : 'wx7ddec43d9d27276a',
          path: `send/invite/inviteFirends/index?mode=invitation&inviteId=${this.inviteId}`,
          envVersion: env.env !== 'pro' && env.env !== 'pre' ? 'trial' : 'release',
          extraData: {}
        })
      } else {
        app.globalData.putPreloadData('share', Promise.resolve(this.res))
        app.globalData.query = {}
        uni.navigateTo({
          url: `/pagesPackage/wechatSalesmen/pages/viewShare/viewShare?shevlesCode=${
            this.options.shevlesCode
          }&businessUserId=${this.res?.result?.createUserId}${
            this.downOrderType
              ? `&downOrderType=${this.downOrderType}&schedulePickUpTimeRangeType=${this.schedulePickUpTimeRangeType}`
              : ''
          }`
        })
      }
    }
  }
}
</script>

<style scoped lang="scss">
.navigate-to-zto {
  background-color: #e2faff;
  width: 100%;
  height: 100vh;
  text-align: center;
  .invite-image {
    width: 266rpx;
    height: 203rpx;
    padding-top: 76rpx;
  }
  .text-wrap {
    position: relative;
    top: -22rpx;
    padding: 0 24rpx;
    .text-area {
      border-radius: 24rpx;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.76) 0%, #ffffff 29%, #ffffff 100%);
      box-sizing: border-box;
      border: 2rpx solid;
      border-image: linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0) 100%);
      backdrop-filter: blur(24rpx);
      padding: 70rpx 32rpx 78rpx 32rpx;
      text-align: center;
      .text-content {
        font-size: 40rpx;
        font-weight: 600;
        color: #00162e;
      }
      .text-content-sub {
        padding: 32rpx 109rpx 72rpx 109rpx;
        font-size: 28rpx;
        color: #4d5c6d;
      }
      .navigate {
        border-radius: 48rpx;
        background-color: #2989ff;
        padding: 24rpx;
        text-align: center;
        font-size: 32rpx;
        font-weight: 600;
        color: #ffffff;
      }
    }
  }
}
</style>
