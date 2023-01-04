<template>
  <view class="scan-login"></view>
</template>

<script>
import {
  wxGetUserInfo,
  wxLogin,
  miniappLogin,
  scanQrcode,
  authQrcode,
} from '../../utils/service'

const app = getApp()
export default {
  data() {
    return {
      mobile: '',
      status: 0,
    }
  },
  onLoad: async function (options) {
    uni.showLoading({
      mask: true,
    })
    if (!options.from || !options.token) {
      return uni.redirectTo({
        url: '/pages/index/index?scanLogin=二维码参数错误',
      })
    }
    if (this.status === 0) {
      scanQrcode({
        ...options,
      })
    }
    this.status = 2
    const mobile = app.globalData.store.getters.mobile

    if (!mobile) {
      wxGetUserInfo()
      wxLogin()
        .then((res) => miniappLogin(res))
        .then((res) => {
          if (res) {
            this.mobile = getApp().globalData.store.getters.mobile
            this.authQrcode(options)
          } else {
            this.status = 1
            uni.navigateTo({
              url: `/pages/authorization/authorization?from=${options.from}&token=${options.token}`,
            })
          }
          // this.init(options)
        })
        .catch((error) => {
          console.log(error)
          uni.showModal({
            title: '提示',
            content: '登录失败，请重试',
            showCancel: false,
            cancelColor: '#333333',
            confirmColor: '#0659EE',
            success: (res) => {},
          })
        })
    } else {
      this.mobile = mobile
      this.authQrcode(options)
    }
  },
  onShow: function () {
    if (this.status === 1) {
      uni.redirectTo({
        url: '/pages/index/index',
      })
    }
  },
  methods: {
    async authQrcode(options) {
      const { status, message } = await authQrcode({
        ...options,
      })
      uni.redirectTo({
        url: `/pages/index/index?scanLogin=${status ? '授权成功' : message}`,
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.scan-login {
  position: relative;
  width: 100%;
  height: 100vh;
  background: #fff;
}
</style>
