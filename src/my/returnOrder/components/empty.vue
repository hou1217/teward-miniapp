<template>
  <view class="empty-view">
    <image
      src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:9d26a50dde3e48aba6241e61d76b11ca.png"
      class="img"
    />
    <text class="text">👆上面请对准包裹上的条形码扫描</text><br /><text class="text"
      >扫描记录可在快递管家PC端【退货包裹】菜单中查看</text
    >
    <view class="operat-view">
      <text class="scan-user">绑定扫描人：{{ scanMan || '' }}</text>
      <verify-switch :goodCheckSwitch="goodCheckSwitch" @onSwitchChange="onSwitchChange"></verify-switch>
    </view>
  </view>
</template>

<script>
// 逻辑代码
import verifySwitch from './verify-switch.vue'

const app = getApp()
export default {
  components: {
    verifySwitch
  },
  props: {
    scanMan: {
      type: String,
      default: ''
    },
    goodCheckSwitch: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {}
  },
  methods: {
    onSwitchChange(e) {
      this.$emit('onSwitchChange', e)
    }
  }
}
</script>

<style scoped lang="scss">
.empty-view {
  height: 100%;

  padding-top: 120rpx;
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
  .operat-view {
    width: 96%;
    position: absolute;
    padding: 15rpx 0;
    top: 40rpx;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
  .scan-user {
    width: 400rpx;
    color: #1f2835;
    font-size: 24rpx;
    font-weight: 500;
    white-space: wrap;
    box-sizing: border-box;
  }
}
</style>
