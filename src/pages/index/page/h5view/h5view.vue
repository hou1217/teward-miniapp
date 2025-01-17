<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2025-01-16 14:01:04
-->
<template>
  <block>
    <web-view :src="url"></web-view>
  </block>
</template>

<script>
export default {
  data() {
    return {
      url: ''
    }
  },
  // 生命周期函数--监听页面加载
  onLoad(options) {
    console.log('webview url-----', options.url)
    if (options.url) {
      this.setData({
        url: decodeURIComponent(options.url)
      })
    }
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {},
  methods: {}
}
</script>
<style></style>
