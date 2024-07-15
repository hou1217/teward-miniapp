<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2024-06-07 22:04:20
-->
<template>
  <view v-if="loadUrl">
    <web-view :src="loadUrl" @bindmessage="postMessage"></web-view>
  </view>
</template>
<script>
import { toAppPay } from '@/api/buySheet/buySheet'

export default {
  name: 'casher',
  components: {},
  data() {
    return {
      loadUrl: '',
      tradeNo: '',
      payType: 11
    }
  },
  onLoad(options) {
    console.log('options========', options)
    if (options.url) {
      this.loadUrl = decodeURIComponent(options.url)
    } else if (options.tradeNo) {
      this.tradeNo = options.tradeNo
      this.payType = options.payType || 11
      this.getLoadUrl()
    }
  },
  methods: {
    postMessage(e) {
      console.log('postMessage========', e)
    },
    async getLoadUrl() {
      const tradeNo = this.tradeNo
      const { status, result, message } = await toAppPay({ orderNo: tradeNo, payType: this.payType })
      if (status) {
        this.loadUrl = result.nonceStr
      } else {
        uni.showToast({
          title: message,
          icon: 'none',
          mask: true
        })
        setTimeout(() => {
          uni.navigateBack()
        }, 2000)
      }
    }
  }
}
</script>
