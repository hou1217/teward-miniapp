<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2023-12-29 15:13:16
-->
<template>
  <view>
    <web-view class="sdf" :src="url" @message="postMessage"></web-view>
  </view>
</template>

<script>
import { getClientTitleBarInfo } from '@/config/defaultSkin'

const app = getApp()
export default {
  components: {},
  data() {
    return {
      pageName: 'yearActivity',
      url: 'https://kdgjv32850dev-exsteward-im-extend-dme.test.ztosys.com/business-festival/index?source=2',
      isShow: false,
      shareMessageData: null
    }
  },
  onLoad(options) {
    this.isShow = true
    if (options.url) {
      this.url = decodeURIComponent(options.url)
    }
  },
  onShow() {},
  methods: {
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
