<template>
  <block>
    <change-account confirmText="保存更改" @getphonenumber="getPhoneNumber" @confirm="onConfirm" />
  </block>
</template>

<script>
import changeAccount from '@/components/changeAccount/index'
import { login } from '../../utils/service'
import { wechatSwitchMobile } from '@/api/userInfo'
import { mobileTerminalUpdatePhonegApi } from '@/api/changeAccount/index'

const app = getApp()
export default {
  components: {
    changeAccount
  },
  data() {
    return {
      isLogin: false
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {},
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},
  /**
   * 生命周期函数--监听页面显示
   */
  async onShow() {
    // 查询登陆情况
    const res = await this.$handleUserLogin(false)
    this.isLogin = !!res
  },
  methods: {
    getPhoneNumber(e) {
      console.log(e)

      if (e.detail.errMsg.indexOf('ok') === -1) {
        console.log('用户拒绝授权')
        return
      }

      uni.showLoading({
        title: '处理中...',
        mask: true
      })
      wechatSwitchMobile({
        request: JSON.stringify({
          sessionKey: '',
          encryptedData: e.detail.encryptedData,
          iv: e.detail.iv
        })
      })
        .then(res => {
          if (res.status) {
            login().then(() => {
              uni.hideLoading()
              uni.reLaunch({
                url: '/pages/index/index'
              })
            })
          } else {
            uni.hideLoading()
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .catch(err => {
          console.warn('切换手机号出错', err)
        })
    },

    onConfirm(e) {
      const newMobile = e.detail.newMobile
      const preSmsCode = e.detail.preSmsCode
      const newSmsCode = e.detail.newSmsCode
      uni.showLoading({
        title: '处理中...',
        mask: true
      })
      mobileTerminalUpdatePhonegApi({
        newMobile,
        preSmsCode,
        newSmsCode
      })
        .then(res => {
          if (res.status) {
            login().then(() => {
              uni.hideLoading()
              uni.reLaunch({
                url: '/pages/index/index'
              })
            })
          } else {
            uni.hideLoading()
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .catch(err => {
          console.warn('切换手机号出错', err)
        })
    }
  }
}
</script>
<style></style>
