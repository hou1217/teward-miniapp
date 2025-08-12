<template>
  <view class="flexRowCenter">
    <zto-tooltip ref="tooltip" :visible="tipVisible">
      <text slot="content" class="inner-tip">{{ TIP }}</text>
    </zto-tooltip>
    <switch :checked="goodCheckSwitch" class="switch-view" color="#006AFF" @change="onSwitchChange" />
    <text class="scan-text">自动商品验货</text>
    <image
      src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:1b1d792a16264488a64699290f7bd6eb.png"
      class="que-ic"
      @touchstart.stop.prevent="handelTouch"
    />
  </view>
</template>

<script>
// 逻辑代码
const TIP = '扫描运单号识别到商品后系\n统自动跳转至商品验货界面'
const app = getApp()
export default {
  components: {},
  props: {
    goodCheckSwitch: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      TIP,
      tipVisible: false,
      timer: null
    }
  },
  methods: {
    onSwitchChange(e) {
      this.$emit('onSwitchChange', e)
    },
    handelTouch() {
      this.tipVisible = true
      if (this.timer) {
        clearTimeout(this.timer)
      }
      this.timer = setTimeout(() => {
        this.tipVisible = false
      }, 2000)
    }
  }
}
</script>

<style scoped lang="scss">
.flexRowCenter {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
}
.scan-text {
  font-size: 24rpx;
  color: #1f2835;
  white-space: nowrap;
}
.switch-view {
  transform: scale(0.55);
  margin-right: -26rpx;
  margin-top: 8rpx;
}

.que-ic {
  width: 28rpx;
  height: 28rpx;
  margin-left: 8rpx;
}
.scan-tip {
  font-size: 24rpx;
  color: #ff9900;
  white-space: nowrap;
}
</style>
