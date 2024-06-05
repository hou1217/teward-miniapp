<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2024-06-04 09:56:52
-->
<template>
  <view v-if="loadUrl">
    <web-view :src="loadUrl"></web-view>
  </view>
</template>
<script>
import {
  toAppPay
} from '@/api/buySheet/buySheet'

export default {
  name: 'casher',
  components: {},
  data() {
    return {
      loadUrl: '',
      tradeNo: ''
    }
  },
  onLoad(options) {
    this.tradeNo = options.tradeNo
    this.getLoadUrl()
  },
  methods: {
    async getLoadUrl() {
      const tradeNo = this.tradeNo
      const payType = 11
      const { status, result, message } = await toAppPay({ orderNo: tradeNo, payType })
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
