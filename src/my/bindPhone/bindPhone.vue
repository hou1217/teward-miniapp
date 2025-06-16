<template>
  <block>
    <i-account confirmText="绑定" @getphonenumber="getPhoneNumber" @confirm="bindPhone" />
  </block>
</template>

<script>
import iAccount from '@/components/account/index'
import { saveUserMiniApp, wechatAuthBind } from '@/utils/service'
import { getPropertiesFromApollo } from '@/api/userInfo'

const utils = require('@/utils/util')

export default {
  components: {
    iAccount
  },
  data() {
    return {
      options: null
      // flag: false
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.options = options
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {},
  onUnload() {
    // if (!this.flag) {
    //   wx.navigateTo({
    //     url: `/my/bindPhone/bindPhone`
    //   })
    // }
  },
  methods: {
    /**
     * 获取微信绑定的手机号
     */
    getPhoneNumber(e) {
      uni.showLoading({
        title: '处理中...',
        mask: true
      })
      console.log(e)

      if (e.detail.errMsg.indexOf('ok') === -1) {
        uni.hideLoading()
        console.log('用户拒绝授权')
        return
      }
      uni.getUserProfile({
        desc: '获取用户昵称和头像', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
        success: res => {
          console.log(res)
          uni.setStorageSync('shareUserInfo', res.userInfo)
        },
        fail: res => {
          uni.setStorageSync('shareUserInfo', null)
          console.log(res)
        }
      })
      wechatAuthBind({
        sessionKey: '',
        encryptedData: e.detail.encryptedData,
        iv: e.detail.iv
      })
        .then(res => {
          if (res.status) {
            utils.reportEvent('register_uv_new_source', {
              position: 'bindPhone-wechatAuthBind'
            })
            uni.hideLoading()
            this.flag = true
            if (
              this.options.from === 'scan' ||
              this.options.from === 'ztoopen' ||
              this.options.action === 'openKeFu' ||
              this.options.action === 'openAfterSale' ||
              (this.options.scene === 'checkGoodsWight' && this.options.selectType === 'check_goods_weight') ||
              this.options.action === 'openAfterDetail' ||
              this.options.shevlesCode
            ) {
              uni.navigateBack({
                delta: -2
              })
              const lastPage = getCurrentPages()[getCurrentPages().length - 3]
              lastPage.onLoad(
                this.options.from === 'scan' || this.options.from === 'ztoopen'
                  ? { scene: this.options.scene }
                  : { ...this.options }
              )

            } else {
              uni.reLaunch({
                url: '/pages/index/index'
              })
            }
          } else {
            uni.showToast({
              title: res.message,
              mask: true,
              icon: 'none'
            })
          }
        })
        .catch(() => {
          console.warn('获取微信手机号出错')
          uni.hideLoading()
        })
    },

    /**
     * 绑定手机号
     */
    bindPhone(e) {
      const mobile = e.detail.mobile
      const captcha = e.detail.captcha
      uni.getUserProfile({
        desc: '获取用户昵称和头像', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
        success: res => {
          console.log(res)
          uni.setStorageSync('shareUserInfo', res.userInfo)
          uni.showLoading({
            title: '处理中...',
            mask: true
          })
          saveUserMiniApp({
            mobile,
            veriCode: captcha
          })
            .then(res => {
              if (res.status) {
                utils.reportEvent('register_uv_new_source', {
                  position: 'bindPhone-saveUserMiniApp'
                })
                uni.hideLoading()
                this.flag = true
                if (
                  this.options.from === 'scan' ||
                  this.options.from === 'ztoopen' ||
                  this.options.action === 'openKeFu' ||
                  this.options.action === 'openAfterSale' ||
                  (this.options.scene === 'checkGoodsWight' && this.options.selectType === 'check_goods_weight') ||
                  this.options.action === 'openAfterDetail' ||
                  this.options.shevlesCode
                ) {
                  uni.navigateBack({
                    delta: -2
                  })
                  const lastPage = getCurrentPages()[getCurrentPages().length - 3]
                  lastPage.onLoad(
                    this.options.from === 'scan' || this.options.from === 'ztoopen'
                      ? { scene: this.options.scene }
                      : { ...this.options }
                  )
                } else {
                  uni.reLaunch({
                    url: '/pages/index/index'
                  })
                }
                this.getOpenPrivacyService()
              } else {
                uni.showToast({
                  title: '手机号或者验证码不正确',
                  icon: 'none',
                  mask: true
                })
              }
            })
            .catch(err => {
              console.warn('绑定手机号出错', err)
            })
        },
        fail: res => {
          console.log(res)
        }
      })
    },
    getOpenPrivacyService() {
      getPropertiesFromApollo({
        apolloKey: 'xcxgateway.privacy.policy.version'
      }).then(res => {
        if (res.status && res.result) {
          uni.setStorageSync('agreeProtocolVersion', res.result)
        }
      })
    }
  }
}
</script>
<style></style>
