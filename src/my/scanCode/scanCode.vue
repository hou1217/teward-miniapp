<template>
  <view class="loadingwrap">
    <view class="loading">
      <image src="https://fscdn.zto.com/fs41/M09/DC/A9/CgRRbWTLFqWAbCwkAAWzKcBVCr8244.gif" />
      <view class="loadingtext">随充随用，面单余额实时到账</view>
    </view>
  </view>
</template>

<script>
import { mapMutations } from 'vuex'
import { getPlatform } from '@/utils/compatible'
import { getElectronicAccountDetailApi } from '@/api/scanCodeApi/scanCodeApi'
import { qrcodeMixin } from '../mixins/qrcodeMixin'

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
      customerName: ''
    }
  },
  onLoad(query) {
    uni.showLoading({
      title: '加载中'
    })
    app.globalData.zcatTrack('面单充值分享二维码-扫码', '扫码进来次数')
    let q = 'https://yundadan-im-extend.zto.com/toMiniApp?siteCode=02100&siteName=上海&sheetCode=ZTO1551681969098152'

    // #ifdef  MP-WEIXIN
    if (query?.q) {
      q = decodeURIComponent(query.q) // 获取到二维码原始链接内容
    }
    // #endif

    // #ifdef MP-ALIPAY
    if (app.globalData.qrCode) {
      // 支付宝扫码而来
      q = app.globalData.qrCode
    }
    // #endif

    console.log('q', q)
    if (!q) {
      return
    }

    const siteCode = this.getQueryString('siteCode', q)
    const siteName = this.getQueryString('siteName', q)
    const sheetCode = this.getQueryString('sheetCode', q)
    this.siteCode = siteCode
    this.siteName = siteName
    this.sheetCode = sheetCode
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
      const loginRes = await this.$handleUserLogin()
      if (loginRes) {
        if (this.sheetCode) {
          // 有面单账号需要校验面单账号，没有直接跳转过去充值
          try {
            await this.checkSheetCode()
            await this.getPrice()
            uni.hideLoading()
          } catch (error) {
            uni.hideLoading()
          }
        } else {
          app.globalData.zcatTrack('面单充值分享二维码-扫码', '网点码进入充值')
          uni.hideLoading()
          uni.redirectTo({ url: '/pages/buySheet/buySheet?from=scanCode' })
        }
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
          this.siteManagerMobile = result.siteManagerMobile
          this.shopName = result.shopName
          this.mobile = result.mobilePhone
          this.customerName = result.customerName
          const objEleNo = {
            shopName: result.shopName,
            desc: result.desc,
            eleNo: result.electronicAccount,
            siteCode: result.siteCode,
            siteName: result.siteName
          }
          // 存储面单信息
          this.SET_SHEET_CHECKED_ACCOUNT(objEleNo)
        } else {
          uni.showToast({
            title: message,
            icon: 'none'
          })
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
    }
  }
}
</script>
<style lang="scss">
.loadingwrap {
  width: 100%;
  .loading {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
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
}
</style>
