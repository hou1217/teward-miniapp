<template>
  <send-popup
    ref="sample"
    class="sample-pop"
    title="价值证明示例"
    :showClose="true"
    :isMh="true"
    :zIndex="1120"
    @close="close"
  >
    <template slot="content">
      <view class="content">
        <scroll-view scroll-y="true" class="scroll-class">
          <view class="tips">请截取至少包含运单号、实付金额、品名等信息的图片；如下图所示，以抖店为例：</view>
          <image
            class="sample-image"
            mode="widthFix"
            src="https://fscdn.zto.com/fs41/M09/CD/25/CgRRbWbNYPCAMS6TAAM36qTEjCU579.png"
          ></image>
        </scroll-view>
      </view>
    </template>
  </send-popup>
</template>
<script>
const app = getApp()
export default {
  props: {},
  data() {
    return {}
  },
  computed: {},
  mounted() {
    this.open()
  },
  methods: {
    open() {
      this.$nextTick(() => {
        this.$refs.sample.open()
      })
    },
    close() {
      this.$nextTick(() => {
        this.$emit('close')
      })
    }
  }
}
</script>

<style scoped lang="scss">
.content {
  padding: 20rpx;
  .tips {
    font-size: 24rpx;
    color: #5c626c;
    padding-bottom: 20rpx;
  }
  .sample-image {
    width: 100%;
  }
}
</style>
