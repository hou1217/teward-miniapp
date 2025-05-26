<template>
  <view class="empty-view">
    <image
      src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:9d26a50dde3e48aba6241e61d76b11ca.png"
      class="img"
    />
    <text class="text">👆上面请对准包裹上的条形码扫描</text><br /><text class="text"
      >扫描记录可在快递管家PC端【退货包裹】菜单中查看</text
    >
    <text class="tip">正在扫描{{ scanMan || '' }}账号下的退货单</text>
  </view>
</template>

<script>
// 逻辑代码
const app = getApp()
export default {
  components: {},
  props: {
    scanMan: {
      type: String,
      default: ''
    }
  },
  data() {
    return {}
  },
  methods: {}
}
</script>

<style scoped lang="scss">
.empty-view {
  height: 100%;

  padding-top: 82rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  .img {
    width: 320rpx;
    height: 320rpx;
  }
  .text {
    font-size: 28rpx;
    color: rgba(0, 0, 0, 0.64);
  }
  .tip {
    width: 100%;
    color: #1f2835;
    font-size: 24rpx;
    position: absolute;
    background-color: #fff5e6;
    bottom: 50vh;
    font-weight: 500;
    white-space: wrap;
    padding: 15rpx 24rpx;
    box-sizing: border-box;
  }
}
</style>
