<template>
  <view class="loadingwrap">
    <view v-if="loginStauts" class="loading">
      <image src="https://fscdn.zto.com/fs41/M09/DC/A9/CgRRbWTLFqWAbCwkAAWzKcBVCr8244.gif" />
      <view class="loadingtext">随充随用，面单余额实时到账</view>
    </view>
    <view v-if="!loginStauts" class="login">
      <image class="login-img" src="https://fscdn.zto.com/fs41/M08/E8/D3/CgRRbWVXDo-AFo0KAABRSkspoPg508.png" />
      <view class="login-txt">您当前尚未登录</view>
      <view class="login-txt-two">登录后才能使用面单充值哦~</view>
      <view class="login-btn" @tap="toLogin">登录</view>
    </view>
  </view>
</template>

<script>
import { mapMutations } from 'vuex'
import { getPlatform } from '@/utils/compatible'
import { getElectronicAccountDetailApi } from '@/api/scanCodeApi/scanCodeApi'
import { qrcodeMixin } from '../mixins/qrcodeMixin'
import { showTip } from '@/utils/util'

const app = getApp()
export default {
  mixins: [qrcodeMixin],
  data() {
    return {
      platfrom: getPlatform(),
      siteCode: null,
      siteName: null,
      sheetCode: null,
      sheetDetail: {},
      siteManagerMobile: '',
      shopName: '',
      mobile: '',
      customerName: '',
      rechargeScene: 'qrCode', // qrCode 二维码充值，sms 短信充值
      loginStauts: true, // 是否登录
      marketingSite: false // 市场部扫码进来的如果true只允许支付宝扫码去充值页，其他留在当前页
    }
  },
  onLoad(query) {
    console.log('------scanCode0:', query)
    console.log('------scanCode1:', app.globalData.qrCode)
    const qer = JSON.stringify(query)
    app.globalData.zcatTrack('面单充值分享二维码-扫码', '扫码进来总次数', qer)
    let q = ''

    // #ifdef  MP-WEIXIN
    if (query?.q) {
      q = decodeURIComponent(query.q) // 获取到二维码原始链接内容
      app.globalData.zcatTrack('面单充值分享二维码-扫码', '微信扫码进来总次数')
    }
    // #endif

    // #ifdef MP-ALIPAY
    if (app.globalData.qrCode) {
      // 支付宝扫码而来
      q = app.globalData.qrCode
      app.globalData.zcatTrack('面单充值分享二维码-扫码', '支付宝扫码进来总次数')
    }

    const queryTest = my.getEnterOptionsSync()?.query
    if (queryTest?.siteCode && queryTest?.sheetCode) {
      app.globalData.zcatTrack('短链唤起支付宝小程序充值', '浏览')
      q = `https://yundadan-im-extend.zto.com/toMiniApp?siteCode=${queryTest.siteCode}&siteName=null&sheetCode=${queryTest.sheetCode}`
      this.rechargeScene = 'sms'
    }
    // #endif

    console.log('q', q)
    if (!q) {
      return
    }

    const siteCode = this.getQueryString('siteCode', q)
    const siteName = this.getQueryString('siteName', q)
    const sheetCode = this.getQueryString('sheetCode', q)
    const marketingSite = this.getQueryString('marketingSite', q)
    this.siteCode = siteCode
    this.siteName = siteName
    this.sheetCode = sheetCode
    this.marketingSite = marketingSite
    const objSite = {
      siteCode,
      siteName
    }
    // 存储网点信息
    this.SET_SITE_CHECKED_ACCOUNT(objSite)
  },
  onShow() {
    this.init()
  },

  methods: {
    ...mapMutations(['SET_SITE_CHECKED_ACCOUNT', 'SET_SHEET_CHECKED_ACCOUNT', 'SET_PAY_PRICE_SITE']),
    async init() {
      const loginRes = await this.$handleUserLogin(false)
      this.loginStauts = loginRes
      if (loginRes) {
        // 有面单账号需要校验面单账号，没有直接跳转过去充值
        // if (this.platfrom === 'weixin' && (this.marketingSite === true || this.marketingSite === 'true')) {
        //   showTip('请使用支付宝、中通快递APP扫码充值', '', 2000)
        //   return
        // }
        if (this.sheetCode) {
          try {
            await this.checkSheetCode()
            await this.getPrice()
          } catch (error) {}
        } else {
          app.globalData.zcatTrack('面单充值分享二维码-扫码', '网点码直接进入充值')
          uni.redirectTo({
            url: `/pages/buySheet/buySheet?from=scanCode&customer=2&rechargeScene=${this.rechargeScene}`
          })
        }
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
    },
    // 查询面单信息并存储下来
    async checkSheetCode() {
      try {
        const { status, message, result } = await getElectronicAccountDetailApi({
          sheetAccount: this.sheetCode,
          siteCode: this.siteCode
        })
        if (status && result) {
          console.log(result)
          this.sheetDetail = result
          this.siteManagerMobile = result.siteManagerMobile || ''
          this.shopName = result.shopName || ''
          this.mobile = result.mobilePhone || ''
          this.customerName = result.customerName || ''
          const objEleNo = {
            ...result,
            shopName: result.shopName,
            desc: result.desc,
            eleNo: result.electronicAccount,
            siteCode: result.siteCode,
            siteName: result.siteName
          }
          // 存储面单信息
          this.SET_SHEET_CHECKED_ACCOUNT(objEleNo)

          this.siteCode = result.siteCode
          this.siteName = result.siteName
          const objSite = {
            siteCode: result.siteCode,
            siteName: result.siteName
          }
          // 存储网点信息
          this.SET_SITE_CHECKED_ACCOUNT(objSite)
        } else {
          console.log(message)
        }
      } catch (error) {}
    },
    getQueryString(name, httpUrl) {
      const reg = new RegExp(`(^|&)${name}=([^&]*)(&|$)`, 'i')
      const r = httpUrl.split('?')[1].match(reg)
      console.log(r)
      if (r != null) {
        return decodeURI(r[2])
      }
      return null
    },
    // 跳转登录页面
    toLogin() {
      uni.navigateTo({
        url: '/pages/authorization/authorization'
      })
    }
  }
}
</script>
<style lang="scss">
.loadingwrap {
  width: 100%;
  .loading {
    // position: absolute;
    // left: 50%;
    // top: 50%;
    // transform: translate(-50%, -50%);
    padding-top: 204rpx;
    image {
      display: block;
      width: 320rpx;
      height: 320rpx;
      margin: 0 auto;
    }
    .loadingtext {
      font-size: 28rpx;
      font-weight: normal;
      line-height: 46rpx;
      text-align: center;
      color: #1f2835;
    }
  }
  .login {
    padding-top: 204rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    .login-img {
      width: 220rpx;
      height: 220rpx;
    }
    .login-txt {
      margin-top: 32rpx;
      text-align: center;
      font-size: 28rpx;
    }
    .login-txt-two {
      margin-top: 10rpx;
      text-align: center;
      font-size: 28rpx;
    }
    .login-btn {
      width: 250rpx;
      height: 88rpx;
      box-sizing: border-box;
      border-radius: 44rpx;
      background: #006aff;
      margin-top: 48rpx;
      text-align: center;
      line-height: 88rpx;
      color: #fff;
      font-size: 32rpx;
      font-weight: 500;
    }
  }
}
</style>
