<template>
  <send-popup
    ref="operatePop"
    class="remark-info-pop"
    :showClose="true"
    :isSafeArea="true"
    :isMh="true"
    :zIndex="1120"
    :hasTitleLine="true"
    @close="close"
  >
    <template slot="content">
      <view class="content"> </view>
    </template>
  </send-popup>
</template>
<script>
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
        this.$refs.operatePop.open()
      })
    },
    close() {
      this.$nextTick(() => {
        this.$emit('closed')
      })
    }
  }
}
</script>
<style scoped lang="scss">
.btn-list {
  padding: 20rpx 32rpx;
  display: flex;
  align-items: center;
  border-top: 1rpx solid rgba(0, 0, 0, 0.08);
  .sure-btn {
    width: 686rpx;
    border-radius: 66rpx;
    box-sizing: border-box;
    font-size: 32rpx;
    color: #ffffff;
    text-align: center;
    padding: 25rpx 0;
    background-color: #006aff;
  }
}
.redTip {
  font-size: 28rpx;
  color: #eb2a33;
}
.refund-col-2 {
  height: 350rpx;
  padding: 38rpx 32rpx;
  .check-input {
    width: 100%;
    position: relative;
    .length-label {
      font-size: 28rpx;
      color: rgba(0, 0, 0, 0.4);
      position: absolute;
      right: 0;
      bottom: 0;
    }
    textarea {
      width: 100%;
      height: 280rpx;
      padding: 0;
    }
  }
  .refund-col-2-header {
    font-size: 28rpx;
    color: rgba(0, 0, 0, 0.64);
    .red-point {
      color: #eb2a33;
    }
    .header-sub {
      font-size: 28rpx;
      color: rgba(0, 0, 0, 0.4);
    }
  }
}
</style>
