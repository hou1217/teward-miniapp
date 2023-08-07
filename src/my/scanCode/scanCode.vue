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
import { wxGetUserInfo, wxLogin, miniappLogin, alipayLogin } from '../../utils/service'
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
      sheetDetail: {}
    }
  },
  onLoad(query) {
    uni.showLoading({
      title: '加载中'
    })
    let q = 'https://yundadan-im-extend.zto.com/toMiniApp?siteCode=02100&siteName=测试002&sheetCode=ZTO1551681967732029'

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

    this.init()
  },
  onShow() {
    console.log('onShow')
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
