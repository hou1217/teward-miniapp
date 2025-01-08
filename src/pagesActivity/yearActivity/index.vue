<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2023-12-29 15:13:16
-->
<template>
  <view>
    <web-view v-if="isShow" :src="scene" @message="postMessage"></web-view>
  </view>
</template>

<script>
import { ENV_CONFIG } from '@/config/system'
import { getToken } from '@/utils/service'
import { handleAlertLogin } from '@/utils/userLogin'
import { h5Count } from '@/utils/util'

const app = getApp()
export default {
  components: {},
  data() {
    return {
      pageName: 'yearActivity',
      loadUrl: ENV_CONFIG.yearShareUrl,
      isShow: false,
      scene: '',
      shareMessageData: null,
      isFirstLoad: true,
      options: null,
      timeoutId: null
    }
  },
  onShareAppMessage() {
    app.globalData.zcatTrack('弹窗-商家节活动-分享次数')
    return {
      title: '邀您抽奖 | 开启新年好运！华为手机等超赞礼品，嗨翻全场！',
      path: `${this.$urls.YEARACTIVITY}?scene=${encodeURIComponent(this.loadUrl)}`,
      imageUrl: 'https://fscdn.zto.com/fs41/M06/82/81/CgRReWd-FnaAceR5AAg5o2VAy4Y458.png'
    }
  },
  async onLoad(options) {
    uni.showLoading()
    // #ifdef MP-ALIPAY
    uni.hideShareMenu()
    // #endif
    this.options = options

    // 查询登陆情况
    const loginRes = await this.$handleUserLogin(false)
    this.isShow = !!loginRes
    if (loginRes) {
      if (this.options && this.options.channel) {
        app.globalData.zcatTrack('弹窗-商家节活动-外链接', this.options.channel)
      }
      this.applyUrl(this.options)
    } else {
      handleAlertLogin()
      uni.hideLoading()
    }
    if (options && options.scene) {
      app.globalData.zcatTrack('弹窗-商家节活动-分享打开')
      if (loginRes) {
        app.globalData.zcatTrack('弹窗-商家节活动-已登陆分享打开')
      } else {
        app.globalData.zcatTrack('弹窗-商家节活动-未登录分享打开')
      }
      if (options.from) {
        // from=1,短信通知，2，掌中通首页-弹窗，3，掌中通客户页banner，4，宝盒-开屏，5，宝盒咨询页banner
        app.globalData.zcatTrack('商家节活动-跳转小程序来源', options.from)
      }
    }
  },
  async onShow() {
    if (!this.isFirstLoad) {
      // 查询登陆情况
      const loginRes = await this.$handleUserLogin(false)
      this.isShow = !!loginRes
      if (loginRes && !this.scene) {
        this.applyUrl(this.options)
      } else if (!loginRes) {
        handleAlertLogin()
      }
    }
    this.isFirstLoad = false
    clearTimeout(this.timeoutId)
    this.timeoutId = setTimeout(() => {
      uni.hideLoading()
    }, 1000)
  },
  beforeDestroy() {
    clearTimeout(this.timeoutId)
  },
  methods: {
    applyUrl(options) {
      const that = this
      let url
      if (options && options.scene) {
        const urlSrc = decodeURIComponent(options.scene)
        url =
          urlSrc.indexOf('?') !== -1
            ? urlSrc.indexOf('source') !== -1
              ? `${urlSrc}token=${getToken()}&${h5Count()}`
              : `${urlSrc}token=${getToken()}&source=2&${h5Count()}`
            : `${urlSrc}?token=${getToken()}&source=2&${h5Count()}`
      } else {
        url = `${this.loadUrl}?token=${getToken()}&source=2&${h5Count()}`
      }
      that.scene = url
      that.isShow = true
    },
    // 获取分享内容
    postMessage(e) {
      console.log('----获取分享内容:', e)
      this.shareMessageData = e.detail.data[0]
    }
  }
}
</script>
<style lang="scss" scoped>
@import './style.scss';
</style>
