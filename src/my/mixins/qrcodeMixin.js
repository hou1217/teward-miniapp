import { mapMutations } from 'vuex'
import { getPayPriceApi } from '@/api/scanCodeApi/scanCodeApi'
import { showTip } from '@/utils/util'

const app = getApp()
export const qrcodeMixin = {
  data() {
    return {}
  },
  computed: {
    isWeiXin() {
      return this.platfrom === 'weixin'
    },
    isAlipay() {
      return this.platfrom === 'alipay'
    }
  },
  onLoad() {},
  methods: {
    ...mapMutations(['SET_PAY_PRICE_SITE', 'SET_MUL_SHEET_CHECKED_ACCOUNT', 'SET_MUL_PAY_PRICE_SITE']),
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
          const resultObj = result || {}
          if (this.isWeiXin && resultObj.salesmanName) {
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
    },
    getPlatformLogo(e) {
      let platformLogo = ''
      switch (Number(e)) {
        case 1:
          // 中通线下
          platformLogo = 'https://fscdn.zto.com/fs41/M06/16/86/CgRReWU4fbeAUcK0AABI63AxZUM552.png'
          break
        case 2:
          // 淘宝
          platformLogo = 'https://fscdn.zto.com/fs41/M0A/A7/E8/CgRRbWU4fbeAZ0tGAAB8Iehfw9A552.png'
          break
        case 3:
          // 京东
          platformLogo = 'https://fscdn.zto.com/fs41/M09/A7/E8/CgRRbWU4fYuACHQ9AABbQTmHNRU776.png'
          break
        case 4:
          // 协议快递员
          platformLogo = 'https://fscdn.zto.com/fs41/M08/16/85/CgRReWU4fYuAIjXNAABdX6cNw4Y462.png'
          break
        case 5:
          // 拼多多
          platformLogo = 'https://fscdn.zto.com/fs41/M07/16/85/CgRReWU4fYuAAaDnAAC5QGNcj_g062.png'
          break
        case 6:
          // 抖音
          platformLogo = 'https://fscdn.zto.com/fs41/M05/16/85/CgRReWU4fYqAOe2OAABoyxFppgQ144.png'
          break
        case 7:
          // 快手
          platformLogo = 'https://fscdn.zto.com/fs41/M06/16/85/CgRReWU4fYuAT7QuAAB3jYaSO8o082.png'
          break
        case 8:
          // 视频号
          platformLogo = 'https://fscdn.zto.com/fs41/M0B/A7/E8/CgRRbWU4fYuANAVHAAB4ILHAvpo647.png'
          break
        case 9:
          // 小红书
          platformLogo = 'https://fscdn.zto.com/fs41/M01/DE/E2/CgRReWb1g7iAErDaAAAfjBEGYvg684.png'
          break
        case 74:
          // 星联
          platformLogo = 'https://fscdn.zto.com/fs41/M00/A7/E8/CgRRbWU4fYuAY5bMAADrLipIlS4016.png'
          break
      }
      return platformLogo
    },
    // 查询批量报价
    async queryMulPrice() {
      console.log('-----332:')
      const that = this
      const tempSheetList = this.query.tempSheetList || []
      const priceArr = []
      let flag = true
      for (let index = 0; index < tempSheetList.length; index++) {
        const element = tempSheetList[index]
        try {
          // eslint-disable-next-line no-await-in-loop
          const result = await that.getPriceTwo(element)
          result.eleShopAndSiteName = [element.shopName, element.siteName, element.eleNo].filter(el => !!el).join('-')
          result.eleNo = element.eleNo
          result.shopName = element.shopName
          result.rechargeScene = this.rechargeScene
          priceArr.push(result)
          const platformLogo = that.getPlatformLogo(element.eleSheetType)
          element.shopAndSiteName = `${element.shopName || ''}-${element.siteName || ''}`

          Object.assign(element, {
            ...element,
            ...result,
            platformLogo,
            siteCode: result.siteCode,
            contractSubject: result.contractSubject || false,
            settlementMode: result.settlementMode,
            unitPrice: result.unitPrice,
            siteUnitPrice: result.siteUnitPrice,
            rechargeScene: this.rechargeScene,
            numText: '',
            maxBuyCount: result.maxBuyCount,
            minBuyCount: result.minBuyCount,
            eleShopAndSiteName: result.eleShopAndSiteName,
            errorTips: ''
          })
        } catch (error) {
          flag = false
          showTip(
            '所选面单中有线下结算、或未设置报价、或未开启自助充值、或未实名的面单，不可充值，请重新选择面单',
            '',
            2000
          )
          that.jumpSheetList()
          break
        }
      }
      if (flag) {
        that.query.tempSheetList = tempSheetList
        that.query.priceArr = priceArr
      }
    },
    // 获取报价
    getPriceTwo(sheet) {
      const params = {
        electronicAccount: sheet.eleNo,
        siteCode: sheet.siteCode,
        rechargeScene: this.rechargeScene
      }
      return new Promise((resolve, reject) => {
        getPayPriceApi(params)
          .then(res => {
            console.log('-------getPriceTwo-eleNo:', sheet.eleNo)
            console.log('-------getPriceTwo:', res)
            if (res && res.status && res.result) {
              resolve(res.result)
              return
            }
            reject(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    removeDuplicate(arr) {
      const newArr = []
      arr.forEach(item => {
        const obj = newArr.find(subitem => item.eleShopAndSiteName === subitem.eleShopAndSiteName)
        if (!obj || obj.length === 0) {
          newArr.push(item)
        }
      })
      return newArr
    },
    steps() {
      const priceArr = this.removeDuplicate(this.query.priceArr)
      const selectMulList = this.removeDuplicate(this.query.tempSheetList)
      // 储存选中面单 报价
      this.SET_MUL_SHEET_CHECKED_ACCOUNT(selectMulList)
      this.SET_MUL_PAY_PRICE_SITE(priceArr)
      uni.redirectTo({
        url: `${this.$urls.MULCREATEORDER}?from=scanCode&rechargeScene=proxy`
      })
    },
    clearSelectSheet() {
      this.query = {}
    }
  }
}
