<!--未实名-->
<template>
  <view class="scan-code-recharge-unrealname-wrap">
    <recharge-header :site-name="siteName" />
    <view class="scan-code-recharge-unrealname-content">
      <image src="https://fscdn.zto.com/fs21/M01/9E/A0/CgRRhGTLSDaAE3rUAABGVzMuQgo762.png" />
      <view class="scan-code-recharge-unrealname-content__tips">
        <view class="scan-code-recharge-unrealname-content__tips-item">当前电子面单账号暂未实名</view>
        <view class="scan-code-recharge-unrealname-content__tips-item">请实名后充值</view>
      </view>
      <view class="scan-code-recharge-unrealname-content__submit" @click="onSubmit">去实名</view>
    </view>
  </view>
</template>

<script>
import RechargeHeader from './components/header'
import { qrcodeMixin } from '../mixins/qrcodeMixin'

const app = getApp()
export default {
  name: 'ScanCodeRechargeUnRealName',
  components: { RechargeHeader },
  mixins: [qrcodeMixin],
  data() {
    return {
      siteCode: '',
      siteName: '',
      sheetCode: '',
      mobile: '',
      siteManagerMobile: '',
      shopName: '',
      customerName: '',
      rechargeScene: ''
    }
  },
  onLoad(options = {}) {
    app.globalData.zcatTrack('面单充值分享二维码-实名验证', '浏览')
    this.mobile = options.mobile || ''
    this.sheetCode = options.sheetCode || ''
    this.siteName = options.siteName || ''
    this.siteCode = options.siteCode || ''
    this.siteManagerMobile = options.siteManagerMobile || ''
    this.shopName = options.shopName || ''
    this.customerName = options.customerName || ''
    this.rechargeScene = options.rechargeScene || ''
  },
  onUnload() {
    this.isHasUnBound = true
  },
  methods: {
    onSubmit() {
      app.globalData.zcatTrack('面单充值分享二维码-实名验证', '去实名')
      uni.navigateTo({
        url: `/pagesPackage/realNamePage/index?siteCode=${this.siteCode}&companyId=${this.sheetCode}&fromPage=toMini`
      })
    },
    initGetPrice() {
      this.getPrice()
    }
  }
}
</script>

<style scoped lang="scss">
.scan-code-recharge-unrealname-wrap {
  width: 100vw;
  height: 100vh;
  letter-spacing: 0px;
  background-color: white;
  .scan-code-recharge-unrealname-content {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    border-radius: 40rpx;
    margin-top: -40rpx;
    z-index: 2;
    background: #ffffff;
    image {
      width: 260rpx;
      height: 260rpx;
      margin-top: 118rpx;
      margin-bottom: 32rpx;
    }
    .scan-code-recharge-unrealname-content__tips {
      color: #1f2835;
      font-size: 28rpx;
      line-height: 46rpx;
      .scan-code-recharge-unrealname-content__tips-item {
        display: flex;
        justify-content: center;
      }
    }
    .scan-code-recharge-unrealname-content__submit {
      margin-top: 92rpx;
      width: 412rpx;
      height: 92rpx;
      display: flex;
      justify-content: center;
      align-items: center;
      color: white;
      font-size: 32rpx;
      font-weight: 500;
      background: #006aff;
      border-radius: 46rpx;
    }
  }
}
</style>
