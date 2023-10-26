<template>
  <view class="checkwrapper">
    <view class="checkheader">
      <image mode="widthFix" src="https://fscdn.zto.com/fs21/M01/35/53/CgRRhWPjw2SAWSibAAK2z_VzrEk389.png" />
    </view>
    <view class="contents">
      <Uneffectiveness v-if="showStatus === 10" :siteInfoCO="siteInfoCO" />
      <CheckMobile
        v-if="showStatus === 20"
        :siteInfoCO="siteInfoCO"
        :shortLinkCode="shortLinkCode"
        :crmGrantMobile="crmGrantMobile"
        @reloadPage="reloadPage"
      />
      <CheckError v-if="showStatus === 30" :errorMessage="errorMessage" />
    </view>
    <!-- 授权弹窗 -->
    <zto-wx-auth
      :authVisible="authVisible"
      :canIUseGetUserProfile="canIUseGetUserProfile"
      @onCloseAuthPopup="onCloseAuthPopup"
      @getUserProfile="getUserProfile"
      @getUserInfo="getUserInfo"
    ></zto-wx-auth>
  </view>
</template>
<script>
import Uneffectiveness from './uneffectiveness'
import CheckMobile from './checkMobile'
import CheckError from './checkError'
import { queryLinkStateAndCrmGrantApi } from '@/api/customerBusinessCard/index.js'
import { commonMixin } from '@/utils/mixins/commonMixin'
import ztoWxAuth from '@/components/zto-wx-auth/zto-wx-auth'

const app = getApp()
export default {
  components: {
    Uneffectiveness,
    CheckMobile,
    CheckError,
    ztoWxAuth
  },
  mixins: [commonMixin],
  data() {
    return {
      shortLinkCode: undefined,
      showStatus: 0,
      authVisible: false,
      siteInfoCO: undefined,
      errorMessage: '',
      crmGrantMobile: undefined
    }
  },
  onLoad(options) {
    app.globalData.zcatTrack('客户名片信息-分享码验证', '浏览')
    if (options?.shareCode) this.shortLinkCode = decodeURIComponent(options.shareCode).replace(/^\s+|\s+$/g, '')
  },
  async onShow() {
    app.globalData.zcatTrack('客户名片信息-分享码验证', '显示')
    const res = await this.$handleUserLogin(false)
    if (res) {
      this.queryLinkStateAndCrmGrant()
    } else {
      uni.showModal({
        title: '温馨提示',
        content: '登录后才可进行更多操作，请登录',
        cancelText: '暂不登录',
        confirmText: '立即登录',
        cancelColor: '#333333',
        confirmColor: '#0659EE',
        success(res) {
          if (res.confirm) {
            uni.navigateTo({
              url: '/pages/authorization/authorization'
            })
          }
        }
      })
    }
    // if (await this.handleUserAuth()) {
    //   this.queryLinkStateAndCrmGrant()
    // } else {
    //   this.alertToLogin()
    // }
  },
  onUnload() {
    this.shortLinkCode = undefined
    this.showStatus = 0
    this.siteInfoCO = undefined
    this.errorMessage = undefined
  },
  methods: {
    async queryLinkStateAndCrmGrant() {
      const { status, statusCode, message, result } = await queryLinkStateAndCrmGrantApi({
        shortLinkCode: this.shortLinkCode
      })
      if (status) {
        uni.redirectTo({
          url: `/pagesPackage/customerBusinessCard/businessCard?shortLinkCode=${encodeURIComponent(this.shortLinkCode)}`
        })
      } else {
        let errorMsg = message
        if (statusCode === 201) errorMsg = '分享链接不存在'
        if (statusCode === 202) {
          this.showStatus = 10
          app.globalData.zcatTrack('客户名片信息-分享码失效', '浏览')
        } else if (statusCode === 203) {
          this.showStatus = 20
          this.crmGrantMobile = result?.crmGrantMobile
          app.globalData.zcatTrack('客户名片信息-添加手机号授信', '浏览')
        } else {
          this.errorMessage = errorMsg
          this.showStatus = 30
          uni.showToast({
            title: errorMsg,
            icon: 'none',
            mask: true
          })
        }
        this.siteInfoCO = result?.siteInfoCO
      }
    },
    async handleUserAuth() {
      const loginRes = await this.$handleUserLogin()
      return loginRes
    },
    // 关闭授权弹窗
    closeAuthPopup() {
      this.authVisible = false
    },
    // 提示去登录
    alertToLogin() {
      uni.showModal({
        title: '温馨提示',
        content: '登录后才可进行更多操作，请登录',
        cancelText: '暂不登录',
        confirmText: '立即登录',
        cancelColor: '#333333',
        confirmColor: '#0659EE',
        showCancel: false,
        success(res) {
          uni.hideLoading()
          if (res.confirm) {
            uni.navigateTo({
              url: '/pages/authorization/authorization'
            })
          } else if (res.cancel) {
            uni.navigateTo({
              url: '/pages/index/index'
            })
          }
        }
      })
    },
    reloadPage() {
      this.showStatus = 20
      this.queryLinkStateAndCrmGrant()
    }
  }
}
</script>

<style lang="scss">
page {
  background: #ffffff;
}
.checkwrapper {
  width: 100%;
  padding-bottom: 120rpx;
  .checkheader {
    width: 100%;
    height: 336rpx;
    overflow: hidden;
    image {
      display: block;
      width: 100%;
      height: 375rpx;
    }
  }
  .contents {
    width: 100%;
    background: #ffffff;
    border-radius: 32rpx;
    margin-top: -32rpx;
  }
  .authWxLogin {
    width: 630rpx;
    height: 88rpx;
    line-height: 88rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 32rpx;
    background: #00bd64;
    color: #fff;
    margin: 50rpx auto 80rpx;
  }

  .wxIco {
    width: 45rpx;
    height: 45rpx;
    margin-right: 20rpx;
  }
}
</style>
