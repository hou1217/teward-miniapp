import { mapMutations } from 'vuex'
import { getPayPriceApi } from '@/api/scanCodeApi/scanCodeApi'
import { showTip } from '@/utils/util'
const app = getApp()
export const qrcodeMixin = {
  data() {
    return {
    }
  },
  computed: {
    isWeiXin() {
      return this.platfrom === 'weixin'
    },
  },
  onLoad() {},
  methods: {
    ...mapMutations(['SET_PAY_PRICE_SITE']),
    // 获取报价 返回110、111、112未配置报价；113：未实名，116未认证
    async getPrice() {
      const params = {
        electronicAccount: this.sheetCode,
        siteCode: this.siteCode,
        rechargeScene: this.rechargeScene
      }
      try {
        const { status, result, message, statusCode } = await getPayPriceApi(params)
        if (status) {
          console.log('result', result)
          const resultObj = result ? result: {}
          console.log('-----isWeiXin:',this.isWeiXin)
          console.log('-----isWeiXin2:',this.platfrom)
          if (this.isWeiXin && (resultObj.salesmanName || resultObj.contractSubject)) {
            console.log('-----isWeiXin1:')
            this.showWeixinNotSupport()
            return
          }
          // 存储价格信息
          this.SET_PAY_PRICE_SITE(resultObj)
          app.globalData.zcatTrack('面单充值分享二维码-扫码', '商家码直接进入充值')
          uni.redirectTo({
            url: `/pages/buySheet/createOrder/createOrder?from=scanCode&customer=1&rechargeScene=${this.rechargeScene}`
          })
        } else if (statusCode === 116) {
          console.log('未认证')
          uni.redirectTo({
            url: `/my/scanCodeRecharge/bind?siteCode=${this.siteCode}&siteName=${this.siteName}&sheetCode=${this.sheetCode}&mobile=${this.mobile}&shopName=${this.shopName}&siteManagerMobile=${this.siteManagerMobile}&customerName=${this.customerName}&rechargeScene=${this.rechargeScene}`
          })
        } else if ([110, 111, 112, 114].includes(statusCode)) {
          console.log('未配置报价')
          uni.redirectTo({
            url: `/my/scanCodeRecharge/unRechargeable?siteCode=${this.siteCode}&siteName=${this.siteName}&sheetCode=${this.sheetCode}&mobile=${this.mobile}&shopName=${this.shopName}&siteManagerMobile=${this.siteManagerMobile}&customerName=${this.customerName}&rechargeScene=${this.rechargeScene}`
          })
        } else if (statusCode === 113) {
          console.log('未实名')
          uni.redirectTo({
            url: `/my/scanCodeRecharge/unRealName?siteCode=${this.siteCode}&siteName=${this.siteName}&sheetCode=${this.sheetCode}&mobile=${this.mobile}&shopName=${this.shopName}&siteManagerMobile=${this.siteManagerMobile}&customerName=${this.customerName}&rechargeScene=${this.rechargeScene}`
          })
        } else if (statusCode === 115) {
          console.log('不存在该电子面单')
          uni.showModal({
            title: '提示',
            content: '面单账号不存在，无法充值，具体请联系合作网点咨询',
            confirmText: '我知道了',
            showCancel: false,
            confirmColor: '#0659EE'
          })
        } else if (statusCode === 117) {
          console.log('面单账号已被禁用')
          uni.showModal({
            title: '提示',
            content: '面单账号已被禁用，无法充值，具体请联系合作网点咨询',
            confirmText: '我知道了',
            showCancel: false,
            confirmColor: '#0659EE'
          })
        } else if (statusCode === 130) {
          uni.showModal({
            title: '合同状态异常',
            content: '当前电子面单账号合同状态异常，无法继续充值，请联系合作的市场部咨询处理',
            confirmText: '我知道了',
            confirmColor: '#006aff',
            showCancel: false,
            success(res) {}
          })
        } else {
          uni.showToast({
            title: message,
            icon: 'none'
          })
        }
      } catch (error) {}
    },
    
    showWeixinNotSupport() {
      showTip('仅支持在快递管家PC、APP、支付宝充值')
    }
  }
}
