<template>
  <send-popup
    ref="operatePop"
    class="operate-pop"
    :showClose="false"
    :isMh="false"
    :isSafeArea="true"
    :zIndex="1120"
    :noHeader="true"
    @close="close"
  >
    <template slot="content">
      <view class="content">
        <view v-if="btns.includes('clear')" class="item-view" @click="onClear">清空</view>
        <view v-if="btns.includes('remark')" class="item-view" @click="onRemark">入库备注</view>
        <view v-if="btns.includes('refund')" class="item-view" @click="onApprove">同意退款</view>
        <view v-if="btns.includes('toOperate')" class="item-view yellow" @click="close"
          >因平台功能限制 请前往商家后台退款</view
        >
      </view>
      <view class="gray-bg"></view>
      <view class="item-view pop-bottom" @click="close">取消</view>
    </template>
  </send-popup>
</template>
<script>
export default {
  props: {
    btns: {
      type: Array,
      default: () => []
    }
  },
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
    },
    onClear() {
      this.$emit('onClear')
    },
    onRemark() {
      this.$emit('onRemark')
    },
    onApprove() {
      this.$emit('onApprove')
    }
  }
}
</script>
<style scoped lang="scss">
.operate-pop {
  .item-view {
    display: flex;
    height: 100rpx;
    align-items: center;
    justify-content: center;
    border-bottom: 1rpx solid #ebeced;

    &.yellow {
      color: #ff9900;
    }
  }
  .gray-bg {
    width: 100%;
    background-color: #f5f8fc;
    height: 20rpx;
  }
  .pop-bottom {
    border-bottom: none;
  }
}
</style>
