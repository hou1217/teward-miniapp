<template>
  <view>
    <web-view v-if="isShow" :src="src" @message="postMessage"></web-view>
  </view>
</template>

<script>
import { h5Count } from '@/utils/util'

export default {
  name: 'ztoopen', // 商家服务开发平台H5
  data() {
    return {
      src: '',
      isShow: true,
      options: null,
      loadUrl: 'https://open-platform-housekeeper-h5.test.ztosys.com/', // 测试环境
      // loadUrl: 'https://open-h5.zt-express.com/', // 正式环境
      shareMessageData: null
    }
  },
  onShareAppMessage() {
    const path = this.getCurrentPageUrlWithArgs()
    if (this.shareMessageData) {
      return {
        title: this.shareMessageData.title || '中通官方商家服务解决方案',
        path: `${this.$urls.OPEN_H5_VIEW}?src=${encodeURIComponent(this.shareMessageData.url)}` || path,
        imageUrl:
          this.shareMessageData.imageUrl || 'https://fscdn.zto.com/fs41/M03/20/99/CgRReWPaIcSAL2cEAAk27ev6TEg949.png'
      }
    }
    return {
      title: '中通官方商家服务解决方案',
      path,
      imageUrl: 'https://fscdn.zto.com/fs41/M03/20/99/CgRReWPaIcSAL2cEAAk27ev6TEg949.png'
    }
  },
  onLoad(options) {
    this.options = options
  },
  onShow() {
    this.applyUrl(this.options)
  },
  onHide() {
    // 禁止缓存
    // this.isShow = false
  },
  methods: {
    applyUrl(options) {
      const that = this
      let url
      if (options && options.src) {
        const urlSrc = decodeURIComponent(options.src)
        if (options.title) {
          uni.setNavigationBarTitle({
            title: options.title
          })
        }
        url = urlSrc.indexOf('?') !== -1 ? urlSrc + h5Count() : `${urlSrc}?${h5Count()}`
      } else {
        url = `${this.loadUrl}?${h5Count()}`
      }
      that.src = url
      that.isShow = true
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
