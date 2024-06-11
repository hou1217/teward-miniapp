<template>
  <view>
    <web-view v-if="isShow" :src="scene" @message="postMessage"></web-view>
  </view>
</template>

<script>
import { ENV_CONFIG } from '@/config/system'
import { getToken } from '@/utils/service'
import { h5Count } from '@/utils/util'
// import { commonMixin } from '@/utils/mixins/commonMixin'
// import ztoWxAuth from '../../components/zto-wx-auth/zto-wx-auth'

export default {
  name: 'ztoopen', // 商家服务开发平台H5
  // components: {
  //   ztoWxAuth
  // },
  // mixins: [commonMixin],
  data() {
    return {
      pageName: 'ztoopen',
      scene: '',
      isShow: false,
      options: null,
      // loadUrl: 'https://open-platform-housekeeper-h5.test.ztosys.com/', // 测试环境
      loadUrl: 'https://open-h5.zt-express.com/', // 正式环境
      shareMessageData: null,
      activityVisible: false,
      isFirstLoad: true,
      alipayUrl: ENV_CONFIG.alipaySecretUrl
    }
  },
  onShareAppMessage() {
    const path = this.getCurrentPageUrlWithArgs()
    if (this.shareMessageData) {
      return {
        title: this.shareMessageData.title || '中通官方商家服务解决方案',
        path: `${this.$urls.OPEN_H5_VIEW}?scene=${encodeURIComponent(this.loadUrl)}` || path,
        imageUrl:
          this.shareMessageData.imgUrl || 'https://fscdn.zto.com/fs41/M03/20/99/CgRReWPaIcSAL2cEAAk27ev6TEg949.png'
      }
    }
    return {
      title: '中通官方商家服务解决方案',
      path,
      imageUrl: 'https://fscdn.zto.com/fs41/M03/20/99/CgRReWPaIcSAL2cEAAk27ev6TEg949.png'
    }
  },
  async onLoad(options) {
    // console.log('----openH5View:', options)
    // #ifdef MP-ALIPAY
    uni.hideShareMenu()
    // #endif
    this.options = options
    // 查询登陆情况
    const loginRes = await this.$handleUserLogin()
    this.isShow = !!loginRes
    if (loginRes) {
      if (this.options.id || this.options.secret) {
        const res = await this.alipayLogin()
        this.loadSecretUrl(this.options, res.authCode)
      } else {
        this.applyUrl(this.options)
      }
    }
  },
  async onShow() {
    if (!this.isFirstLoad) {
      if (this.options.id || this.options.secret) {
        const res = await this.alipayLogin()
        this.loadSecretUrl(this.options, res.authCode)
      } else {
        this.applyUrl(this.options)
      }
    }
    this.isFirstLoad = false
  },
  onHide() {
    // 禁止缓存
    // this.isShow = false
  },
  methods: {
    // 微信授权成功返回重新查询登陆情况
    async reloadData() {
      const res = await this.$handleUserLogin()
      this.isShow = !!res
    },
    applyUrl(options) {
      const that = this
      let url
      const app = getApp()
      const userId = app.globalData.store.getters.userId
      if (options && options.scene) {
        const urlSrc = decodeURIComponent(options.scene)
        if (options.title) {
          uni.setNavigationBarTitle({
            title: options.title
          })
        }
        url =
          urlSrc.indexOf('?') !== -1
            ? `${urlSrc}token=${getToken()}&unionid=${userId}&${h5Count()}`
            : `${urlSrc}?token=${getToken()}&unionid=${userId}&${h5Count()}`
      } else {
        url = `${this.loadUrl}?token=${getToken()}&unionid=${userId}&${h5Count()}`
      }
      that.scene = url
      console.log('----handle share url:', url)
      that.isShow = true
    },
    loadSecretUrl(options, authCode) {
      const that = this
      let url
      // const app = getApp()
      // const authCode = app.globalData.store.getters.authCode
      if (options && options.secret) {
        url =
          this.alipayUrl.indexOf('?') !== -1
            ? `${this.alipayUrl}secret=${options.secret}&id=${options.id}&type=${
                options.type
              }&alipayAuthCode=${authCode}&${h5Count()}`
            : `${this.alipayUrl}?secret=${options.secret}&id=${options.id}&type=${
                options.type
              }&alipayAuthCode=${authCode}&${h5Count()}`
      } else {
        url = `${this.alipayUrl}?secret=${options.secret}&id=${options.id}&type=${
          options?.type
        }&alipayAuthCode=${authCode}&${h5Count()}`
      }
      that.scene = url
      console.log('----handle share url1:', url)
      that.isShow = true
    },
    alipayLogin() {
      return new Promise((resolve, reject) => {
        uni.login({
          scopes: 'auth_user',
          success: res => {
            console.log('获取登录凭证成功', res)
            resolve(res)
          },
          fail: err => {
            console.log('获取登录凭证失败', err)
            reject(false)
          }
        })
      })
    },
    // 获取分享内容
    postMessage(e) {
      console.log('----获取分享内容:', e)
      this.shareMessageData = e.detail.data[0]
    },
    // 获取本页路径
    getCurrentPageUrlWithArgs() {
      const pages = getCurrentPages()
      const currentPage = pages[pages.length - 1]
      const url = currentPage.route
      const options = currentPage.options
      let urlWithArgs = `/${url}?`
      for (const key in options) {
        const value = options[key]
        urlWithArgs += `${key}=${value}&`
      }
      urlWithArgs = urlWithArgs.substring(0, urlWithArgs.length - 1)
      return urlWithArgs
    }
  }
}
</script>
