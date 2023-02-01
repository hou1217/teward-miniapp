<template>
  <view class="leaflet-wrap">
    <image mode="widthFix" src="https://fscdn.zto.com/fs21/M00/E4/85/CgRRhGPYvmqAKPl9AAPY5R5ondQ448.png"></image>
    <view class="fix-bottom" @click="() => toEFace()">
      <view class="btn">立即使用</view>
    </view>
  </view>
</template>

<script>
const app = getApp()
export default {
  name: 'leaflet',
  data() {
    return {
      shortLinkCode: '',
      crmCustomerCode: ''
    }
  },
  onLoad(options = {}) {
    app.globalData.zcatTrack('客户名片信息-快递管家宣传页面', '浏览')
    this.shortLinkCode = decodeURIComponent(options.shortLinkCode || '')
    this.crmCustomerCode = options.crmCustomerCode || ''
  },
  methods: {
    toEFace() {
      app.globalData.zcatTrack('客户名片信息-快递管家宣传页面', '立即使用')
      uni.navigateTo({
        url: `/pagesPackage/center/page/eFace/eFace?shortLinkCode=${this.shortLinkCode}&crmCustomerCode=${this.crmCustomerCode}`
      })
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
