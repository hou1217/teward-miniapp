<template>
  <view class="scan-login"></view>
</template>

<script>
import { wxGetUserInfo, wxLogin, miniappLogin } from '../../utils/service'
import { loginApi } from '@/api/authMiniCodeLogin/authMiniCodeLogin'
import { parseScene } from '../../utils/util'

const app = getApp()
export default {
  data() {
    return {
      mobile: '',
      status: 0,
      key: ''
    }
  },
  onLoad(options) {
    console.log(options.scene)
    const scene = decodeURIComponent(decodeURIComponent(options.scene))
    console.log(scene)
    const query = parseScene(scene)
    console.log(query)
    uni.showLoading({
      mask: true
    })
    if (!query.f || !query.t) {
      return uni.reLaunch({
        url: '/pages/index/index?scanLogin=二维码参数错误'
      })
    }
    this.key = query.t
    const mobile = app.globalData.store.getters.mobile

    if (!mobile) {
      wxGetUserInfo()
      wxLogin()
        .then(res => miniappLogin(res))
        .then(res => {
          if (res) {
            console.log(res)
            this.mobile = getApp().globalData.store.getters.mobile
            this.authMiniCode()
          } else {
            this.status = 1
            uni.navigateTo({
              url: `/pages/authorization/authorization?from=scan&scene=${options.scene}`
            })
          }
          // this.init(options)
        })
        .catch(error => {
          console.log(error)
          uni.reLaunch({
            url: '/pages/index/index?scanLogin=登录失败，请重试'
          })
        })
    } else {
      this.mobile = mobile
      this.authMiniCode()
    }
  },
  onShow() {},
  methods: {
    async authMiniCode() {
      const { status, message } = await loginApi({
        loginType: '22',
        landingQrLoginReq: {
          key: this.key
        }
      }).catch(e => {
        console.log('authQrcode', e)
        return {
          status: false,
          message: '网络异常'
        }
      })
      uni.reLaunch({
        url: `/pages/index/index?scanLogin=${status ? '授权登录成功' : message}`
      })
    }
  }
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
