<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2023-12-29 15:13:15
-->
<template>
  <view
    v-if="isVisible && mfaGrayV3"
    class="banner"
    :class="{
      'banner-padding-bottom': isHasBottom,
      topH: source === 'afterSalesList',
      topTwoH: source === 'createAfterSale',
      topThreeH: source === 'createOrder'
    }"
  >
    <image
      v-if="source === 'buySheet' || source === 'createOrder'"
      class="banner-img"
      src="https://fscdn.zto.com/fs41/M07/76/E2/CgRReWdzfyuAGnKQAAdZJ3rql4w398.png"
      mode="aspectFit"
      @tap.stop="goLottery"
    ></image>
    <image
      v-else-if="source === 'createAfterSale'"
      class="banner-img"
      src="https://fscdn.zto.com/fs41/M09/77/08/CgRReWdzoFSAdT2bAAWt0hMddY0035.png"
      mode="aspectFit"
      @tap.stop="goLottery"
    ></image>
    <image
      v-else-if="source === 'afterSalesList'"
      class="banner-img"
      src="https://fscdn.zto.com/fs41/M06/76/E2/CgRReWdzfyyAE7g0AAV3xKBz7DU690.png"
      mode="aspectFit"
      @tap.stop="goLottery"
    ></image>

    <image
      class="close"
      src="https://fscdn.zto.com/fs41/M00/12/6C/CgRRbWdzfyuAIU-GAAAG6UvIy7I229.png"
      mode="aspectFit"
      @tap.stop="closed"
    ></image>
  </view>
</template>

<script>
const app = getApp()
export default {
  props: {
    pro: {
      type: String,
      default: ''
    },
    isVisible: {
      type: Boolean,
      default: false
    },
    mfaGrayV3: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {}
  },
  // options: {
  //   styleIsolation: 'shared',
  //   virtualHost: true
  // },
  computed: {
    isHasBottom() {
      const { pro } = this
      return pro === 'createOrder' || pro === 'createAfterSale'
    },
    source() {
      const { pro } = this
      return pro
    }
  },
  created() {
    const tips = `year-activity-banner-${this.source}`
    app.globalData.zcatTrack(tips)
  },
  mounted() {},
  methods: {
    closed() {
      this.$emit('closed')
    },
    goLottery() {
      const tips = `year-activity-banner-click-${this.source}`
      app.globalData.zcatTrack(tips)
      this.$emit('goLottery')
    }
  }
}
</script>
<style lang="scss" scoped>
.banner {
  position: fixed;
  width: 702rpx;
  height: 144rpx;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  // margin: 0 auto;
  top: 200rpx;
  left: 50%;
  transform: translateX(-50%);
  // background: linear-gradient(0deg, #ffa86e 0%, #ff3c3d 100%);
  border-radius: 20rpx;
  overflow: hidden;
  z-index: 2;
  &.topH {
    top: 180rpx;
    height: 101rpx;
  }
  &.topTwoH {
    top: 10rpx;
    height: 105rpx;
  }
  &.topThreeH {
    top: 10rpx;
  }
  &.banner-padding-bottom {
    margin-bottom: 20rpx;
  }
  .banner-img {
    width: 100%;
    height: 100%;
  }
  .leftIcon {
    width: 116rpx;
    height: 138rpx;
    box-sizing: border-box;
    align-self: flex-start;
    margin-right: 19rpx;
  }
  .close {
    position: absolute;
    width: 16px;
    height: 16px;
    right: 4px;
    top: 4px;
    z-index: 1;
  }
}
</style>
