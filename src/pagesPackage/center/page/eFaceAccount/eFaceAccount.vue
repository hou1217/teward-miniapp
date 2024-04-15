<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2023-12-29 15:13:16
-->
<template>
  <e-face-account-new ref="eFaceAccount" :from="from" :source="source"></e-face-account-new>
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
      // isNew: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.pageElectronicMiniAndAppGray,
      // isNew: false,
      from: null,
      source: null
    }
  },
  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    if (!app.globalData.store.getters.mobile) {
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
    if (options.fromPage && options.fromPage === 'BATCH_SALE') {
      this.$refs.eFaceAccount.accountVisible = true
    }
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {},
  methods: {}
}
</script>
<style lang="scss" scoped></style>
