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

import { parseScene } from '../../utils/util'

const app = getApp()
export default {
  data() {
    return {
      mobile: '',
      status: 0,
    }
  },
  onLoad: async function (options) {
    const scene = decodeURIComponent(options.scene)
    const query = parseScene(scene)
    uni.showLoading({
      mask: true,
    })
    if (!query.f || !query.t) {
      return uni.reLaunch({
        url: '/pages/index/index?scanLogin=二维码参数错误',
      })
    }
    if (this.status === 0) {
      scanQrcode({
        from: query.f,
        oToken: query.t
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
            this.authQrcode(query)
          } else {
            this.status = 1
            uni.navigateTo({
              url: `/pages/authorization/authorization?from=scan&scene=${options.scene}`,
            })
          }
          // this.init(options)
        })
        .catch((error) => {
          console.log(error)
          uni.reLaunch({
            url: '/pages/index/index?scanLogin=登录失败，请重试',
          })
        })
    } else {
      this.mobile = mobile
      this.authQrcode(query)
    }
  },
  onShow: function () {
    if (this.status === 1) {
      uni.reLaunch({
        url: '/pages/index/index',
      })
    }
  },
  methods: {
    async authQrcode(query) {
      const { status, message } = await authQrcode({
        from: query.f,
        oToken: query.t
      }).catch((e) => {
        console.log('authQrcode', e)
        return {
          status: false,
          message: '网络异常'
        }
      })
      uni.reLaunch({
        url: `/pages/index/index?scanLogin=${status ? '中通开放平台授权登录成功' : message}`,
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
