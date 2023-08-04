<template>
  <view></view>
</template>

<script>
import { mapMutations } from 'vuex'
import { wxGetUserInfo, wxLogin, miniappLogin, alipayLogin } from '../../utils/service'
import { getPlatform } from '@/utils/compatible'
import { getElectronicAccountDetailApi, getPayPriceApi } from '@/api/scanCodeApi/scanCodeApi'

const app = getApp()
export default {
  data() {
    return {
      platfrom: getPlatform(),
      siteCode: null,
      siteName: null,
      sheetCode: null,
      sheetDetail: {}
    }
  },
  onLoad(query) {
    uni.showLoading({
      title: '加载中'
    })
    let q = 'https://yundadan-im-extend.zto.com/toMiniApp?siteCode=02100&siteName=测试002&sheetCode=ZTO1551681971471471'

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
  async onShow() {
    const loginRes = await this.$handleUserLogin()
    if (loginRes) {
      if (this.sheetCode) {
        // 有面单账号需要校验面单账号，没有直接跳转过去充值
        try {
          await this.checkSheetCode()
          await this.getPrice()
          setTimeout(() => {
            uni.hideLoading()
          }, 500)
        } catch (error) {
          uni.hideLoading()
        }
      } else {
        uni.hideLoading()
        uni.redirectTo({ url: '/pages/buySheet/buySheet?from=scanCode' })
      }
    }
  },

  methods: {
    ...mapMutations(['SET_SITE_CHECKED_ACCOUNT', 'SET_SHEET_CHECKED_ACCOUNT', 'SET_PAY_PRICE_SITE']),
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
    // 获取报价 返回110、111、112未配置报价；113：未实名，116未认证
    async getPrice() {
      const params = {
        electronicAccount: this.sheetCode,
        siteCode: this.siteCode
      }
      try {
        const { status, result, message, statusCode } = await getPayPriceApi(params)
        if (status) {
          console.log('result', result)
          const { maxBuyCount, minBuyCount, settlementMode, unitPrice } = result
          const priceObj = {
            unitPrice,
            maxBuyCount,
            minBuyCount,
            settlementMode
          }
          // 存储价格信息
          this.SET_PAY_PRICE_SITE(priceObj)
          uni.redirectTo({ url: '/pages/buySheet/buySheet?from=scanCode' })
        } else if (statusCode === 116) {
          console.log('未认证')
          uni.navigateTo({
            url: `/my/scanCodeRecharge/bind?siteCode=${this.siteCode}&siteName=${this.siteName}&sheetCode=${this.sheetCode}&mobile=${this.sheetDetail.mobilePhone}`
          })
        } else if ([110, 111, 112, 114].includes(statusCode)) {
          console.log('未配置报价')
          uni.navigateTo({
            url: `/my/scanCodeRecharge/unRechargeable?siteCode=${this.siteCode}&siteName=${this.siteName}&sheetCode=${this.sheetCode}&mobile=${this.sheetDetail.mobilePhone}&shopName=${this.mobile}`
          })
        } else if (statusCode === 113) {
          console.log('未实名')
          uni.navigateTo({
            url: `/my/scanCodeRecharge/unRealName?siteCode=${this.siteCode}&siteName=${this.siteName}&sheetCode=${this.sheetCode}`
          })
        } else {
          uni.showToast({
            title: message,
            icon: none
          })
        }
      } catch (error) {
        uni.showModal({
          title: 'result',
          content: '797898989898',
          confirmText: 'error',
          showCancel: false,
          confirmColor: '#0659EE',
          success(res) {}
        })
      }
    },
    // 登录判断
    async needLogin() {
      if (this.platfrom === 'weixin') {
        this.loginStauts = await this.needLoginWechat()
      }
      if (this.platfrom === 'alipay') {
        this.loginStauts = await this.needLoginAlipay()
      }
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
    // 微信 - 登录判断方法
    needLoginWechat() {
      return new Promise(resolve => {
        if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
          wxGetUserInfo().then(res => {
            if (!res) {
              this.setData({
                authVisible: true
              })
              return false
            }
            if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
              wxLogin()
                .then(res => miniappLogin(res))
                .then(res => {
                  if (!res) {
                    uni.showModal({
                      title: '温馨提示',
                      content: '登录后才可进行更多操作，请登录',
                      cancelText: '暂不登录',
                      confirmText: '立即登录',
                      cancelColor: '#333333',
                      confirmColor: '#0659EE',
                      success(res) {
                        uni.hideLoading()
                        if (res.confirm) {
                          uni.navigateTo({
                            url: '/pages/authorization/authorization'
                          })
                        }
                      }
                    })
                    resolve(false)
                  }
                  resolve(true)
                })
            } else {
              resolve(true)
            }
          })
        } else {
          resolve(true)
        }
      })
    },
    // 支付宝 - 登录判断方法
    needLoginAlipay() {
      return new Promise(resolve => {
        if (!app.globalData.store.getters.mobile) {
          // 获取 auth_code （微信/支付宝通用）
          wxLogin()
            // code换取支付宝用户信息
            .then(res => alipayLogin(res))
            .then(res => {
              if (!res) {
                uni.showModal({
                  title: '温馨提示',
                  content: '登录后才可进行更多操作，请登录',
                  cancelText: '暂不登录',
                  confirmText: '立即登录',
                  cancelColor: '#333333',
                  confirmColor: '#0659EE',
                  success(res) {
                    uni.hideLoading()
                    if (res.confirm) {
                      uni.navigateTo({
                        url: '/pages/authorization/authorization'
                      })
                    }
                  }
                })
                resolve(false)
              }
              resolve(true)
            })
        } else {
          resolve(true)
        }
      })
    }
  }
}
</script>
<style></style>
