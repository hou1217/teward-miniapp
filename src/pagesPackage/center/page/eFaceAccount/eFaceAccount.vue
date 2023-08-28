<template>
  <e-face-account-new v-if="isNew" ref="eFaceAccount" :from="from" :source="source"></e-face-account-new>
  <e-face-account-old v-else ref="eFaceAccount" :from="from" :source="source"></e-face-account-old>
</template>

<script>
import EFaceAccountOld from './components/eFaceAccountOld.vue'
import EFaceAccountNew from './components/eFaceAccountNew.vue'

const app = getApp()
export default {
  components: {
    EFaceAccountOld,
    EFaceAccountNew
  },
  data() {
    return {
      isNew: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.pageElectronicMiniAndAppGray,
      // isNew: true,
      from: null,
      source: null
    }
  },
  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
      return
    }
    this.$refs.eFaceAccount.getProtocolSatffElectronicInfo()
    // this.queryShareAccount();
    uni.stopPullDownRefresh()
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    uni.setNavigationBarTitle({
      title: '电子面单账号管理'
    })

    if (options.from) {
      this.from = options.from
    }
    this.source = options.source || ''
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {},
  methods: {}
}
</script>
<style lang="scss" scoped>
</style>
