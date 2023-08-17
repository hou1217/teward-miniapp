<template>
  <view class="prompt" @tap="tipsUp">
    <view class="prompt-left">
      <image
        class="prompt-left-img"
        src="https://fscdn.zto.com/fs41/M07/E8/63/CgRRbWTSLx-ANo5UAAAC3OLpnjU984.png"
        mode=""
      />
    </view>
    <text class="prompt-tips">多个地址用";"隔开，否则无法批量识别</text>
    <text class="prompt-shi">示例</text>
    <image class="prompt-right" src="https://fscdn.zto.com/fs41/M03/E8/63/CgRRbWTSLzWAQMODAAABFMolNnk196.png" mode="" />
  </view>
</template>

<script>
export default {
  components: {},
  props: {},
  data() {
    return {}
  },
  computed: {},
  watch: {},
  onLoad() {},
  methods: {
    tipsUp() {
      this.$emit('tipsUp')
    }
  }
}
</script>

<style lang="scss" scoped>
.prompt {
  font-size: 24rpx;
  color: #ff9900;
  width: 710rpx;
  height: 72rpx;
  box-sizing: border-box;
  margin: 20rpx auto;
  padding: 0 35rpx;
  border-radius: 162rpx;
  opacity: 1;
  background: #fff5e6;
  display: flex;
  align-items: center;
}
.prompt-left {
  width: 32rpx;
  height: 32rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}
.prompt-left-img {
  width: 32rpx;
  height: 32rpx;
}
.prompt-right {
  width: 20rpx;
  height: 20rpx;
}
.prompt-tips {
  flex: 1;
  height: 100%;
  line-height: 72rpx;
  margin-left: 12rpx;
}
.prompt-shi {
  color: #1f2835;
}
</style>
