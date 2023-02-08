<template>
  <view class="leaflet-wrap">
    <image mode="widthFix" src="https://fscdn.zto.com/fs21/M00/E4/85/CgRRhGPYvmqAKPl9AAPY5R5ondQ448.png"></image>
    <view class="fix-bottom" @click="() => toEFace()">
      <view class="btn">立即使用</view>
    </view>
  </view>
</template>

<script>
import { hasUnboundSheetListApi } from '@/api/customerBusinessCard/index.js'

const app = getApp()
export default {
  name: 'leaflet',
  data() {
    return {
      shortLinkCode: '',
      crmCustomerCode: '',
      isHasUnBound: true
    }
  },
  onLoad(options = {}) {
    app.globalData.zcatTrack('客户名片信息-快递管家宣传页面', '浏览')
    this.shortLinkCode = decodeURIComponent(options.shortLinkCode || '')
    this.crmCustomerCode = options.crmCustomerCode || ''
    this.queryHasUnBound()
  },
  onUnload() {
    this.isHasUnBound = true
  },
  methods: {
    toEFace() {
      if (!this.isHasUnBound) {
        uni.showToast({
          title: '电子面单账号均已被绑定',
          duration: 2000,
          complete: () => {
            setTimeout(() => {
              uni.switchTab({
                url: `/pages/index/index`
              })
            }, 2000)
          }
        })
        return
      }
      app.globalData.zcatTrack('客户名片信息-快递管家宣传页面', '立即使用')
      uni.navigateTo({
        url: `/pagesPackage/center/page/eFace/eFace?shortLinkCode=${this.shortLinkCode}&crmCustomerCode=${this.crmCustomerCode}`
      })
    },
    async queryHasUnBound() {
      const { status } = await hasUnboundSheetListApi({ keyword: this.crmCustomerCode })
      if (status) {
        this.isHasUnBound = true
      } else {
        this.isHasUnBound = false
      }
    }
  }
}
</script>

<style scoped lang="scss">
.leaflet-wrap {
  width: 100vw;
  image {
    width: 100%;
    margin-bottom: 180rpx;
  }
  .fix-bottom {
    position: fixed;
    bottom: 0;
    width: 100%;
    height: 180rpx;
    padding: 20rpx 0 0;
    background-color: #fff;
    .btn {
      margin: 0 auto;
      background-color: #0a59ee;
      height: 88rpx;
      line-height: 88rpx;
      text-align: center;
      width: calc(100% - 148rpx);
      border-radius: 44rpx;
      font-size: 32rpx;
      font-weight: 500;
      color: #ffffff;
    }
  }
}
</style>
