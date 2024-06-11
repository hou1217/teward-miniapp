<!--不可充值页面-->
<template>
  <view class="scan-code-recharge-uneable-wrap">
    <recharge-header :site-name="siteName" />
    <view class="scan-code-recharge-uneable-content">
      <image src="https://fscdn.zto.com/fs21/M01/CE/0D/CgRRhWTLSEqAVjm0AABSqnCkcrI191.png" />
      <view class="scan-code-recharge-uneable-content__tips">
        <view class="scan-code-recharge-uneable-content__tips-item">当前电子面单账号暂未开通自助充值权限，</view>
        <view class="scan-code-recharge-uneable-content__tips-item">无法继续充值，请联系网点配置</view>
        <view class="scan-code-recharge-uneable-content__tips-item"
          >您也可以电话联系网点：<view v-if="siteManagerMobile" class="mobile" @click="onMobileClick">{{
            siteManagerMobile || ''
          }}</view></view
        >
      </view>
      <view class="scan-code-recharge-uneable-content__submit" @click="onSubmit">提醒网点配置报价</view>
    </view>
  </view>
</template>

<script>
import RechargeHeader from './components/header'
import { remindConfigurePrice } from '@/api/buySheet/buySheet'
import { makePhoneCall } from '@/utils/util'

const app = getApp()
export default {
  name: 'ScanCodeRechargeUneable',
  components: { RechargeHeader },
  data() {
    return {
      siteCode: '',
      siteName: '',
      shopName: '',
      sheetCode: '',
      mobile: '',
      customerName: '',
      siteManagerMobile: '',
      rechargeScene: ''
    }
  },
  onLoad(options = {}) {
    app.globalData.zcatTrack('面单充值分享二维码-充值权限验证', '浏览')
    this.mobile = options.mobile || ''
    this.siteName = options.siteName || ''
    this.siteCode = options.siteCode || ''
    this.shopName = options.shopName || ''
    this.sheetCode = options.sheetCode || ''
    this.customerName = options.customerName || ''
    this.siteManagerMobile = options.siteManagerMobile || ''
    this.rechargeScene = options.rechargeScene || ''
  },
  onUnload() {
    this.isHasUnBound = true
  },
  methods: {
    onMobileClick() {
      if (!this.siteManagerMobile) return
      app.globalData.zcatTrack('面单充值分享二维码-充值权限验证', '电话点击')
      makePhoneCall(this.siteManagerMobile)
    },
    onSubmit() {
      app.globalData.zcatTrack('面单充值分享二维码-充值权限验证', '提醒网点配置报价')
      uni.showLoading({
        title: '处理中...',
        mask: true
      })
      remindConfigurePrice({
        shopName: this.shopName,
        siteCode: this.siteCode,
        electronicAccount: this.sheetCode,
        customerName: this.customerName
      })
        .then(res => {
          if (res.status) {
            if (res.result?.reminded) {
              uni.showToast({
                title: '已提醒过网点，您也可以拨打网点联系电话提醒配置。',
                icon: 'none',
                mask: true,
                duration: 3000
              })
            } else {
              uni.showToast({
                title: '已成功提醒网点配置',
                icon: 'none',
                mask: true,
                duration: 3000
              })
            }
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true,
              duration: 3000
            })
          }
        })
        .finally(() => {
          setTimeout(() => {
            uni.hideLoading()
          }, 3000)
        })
    }
  }
}
</script>

<style scoped lang="scss">
.scan-code-recharge-uneable-wrap {
  width: 100vw;
  height: 100vh;
  letter-spacing: 0px;
  background-color: white;
  .scan-code-recharge-uneable-content {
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
    .scan-code-recharge-uneable-content__tips {
      color: #1f2835;
      font-size: 28rpx;
      line-height: 46rpx;
      .scan-code-recharge-uneable-content__tips-item {
        display: flex;
        justify-content: center;
      }
      .mobile {
        color: #006aff;
      }
    }
    .scan-code-recharge-uneable-content__submit {
      margin-top: 40rpx;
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
