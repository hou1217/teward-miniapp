<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2024-03-14 12:57:28
-->
<template>
  <view class="container">
    <view class="box-c list-box">
      <div class="shop-item">
        <image
          class="top-img"
          src="https://fscdn.zto.com/fs41/M0A/29/C3/CgRRbWXy4teARQoBAAAWgDAUlWg390.png"
          mode="aspectFit"
        />
        <div class="shop-item-eco">门店 ZTO489494949</div>
        <div class="shop-item-phone">156****9087</div>
      </div>
      <view class="tips1">门店相关订单可到电脑端“快递管家极速版”中查看</view>
      <view class="tips2" @tap.stop="copyCode('vip.zto.com')">点击复制 vip.zto.com</view>
      <div class="bing-shop" @tap.stop="switchOtherShop"><span>换绑其他门店</span></div>
    </view>
  </view>
</template>

<script>
import { copyInfo } from '@/utils/util'

export default {
  components: {},
  mixins: [],
  props: {},
  data() {
    return {
      pageName: 'shopVersion',
      isLogin: false,
      isFistLoading: true
    }
  },
  watch: {},
  onLoad(options) {
    console.log('options', options)
  },
  async onShow() {
    // 查询登陆情况
    const res = await this.$handleUserLogin()
    this.isLogin = !!res
    if (this.isLogin && this.isFistLoading) {
    }
  },
  onUnload() {},
  methods: {
    switchOtherShop() {
      uni.navigateTo({
        url: '/my/shopVersion/index'
      })
    },
    // 复制单号
    copyCode(waybill) {
      if (!waybill) return
      copyInfo(waybill, '复制成功，请到电脑端粘贴打开').then(res => {
        uni.setStorageSync('clipboardSuccess', true)
      })
    }
  }
}
</script>
<style lang="scss" scoped>
@import './style.scss';
</style>
