<template>
  <zto-dialog ref="dialog" class="fail-dialog" title="提示" :z-index="1500" @closed="close">
    <view slot="content">
      <view class="result-text"
        ><view class="success-number">{{ successList.length }}</view
        >单退款成功，<view class="failed-number">{{ failedList.length }}</view
        >单退款失败</view
      >
      <scroll-view scroll-y="true" class="reason-list">
        <view v-for="(item, index) in failedList" :key="index" class="reason-col">
          <view class="id">售后编号：{{ item.aftersaleId }}</view>
          <view class="reason-text"> 失败原因：{{ item.resultMessage }}</view>
        </view>
        <!--          <view class="reason-col">-->
        <!--            <view class="id">售后编号：45365746545</view>-->
        <!--            <view class="reason-text"> 失败原因：电脑端已处理</view>-->
        <!--          </view>-->
      </scroll-view>
      <view class="know-btn" @tap="close">我知道了</view>
    </view>
  </zto-dialog>
</template>
<script>
export default {
  props: {
    successList: {
      type: Array,
      default: () => []
    },
    failedList: {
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
      console.log('this.failedList=======', this.failedList)
      this.$nextTick(() => {
        this.$refs.dialog.open()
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
.know-btn {
  font-size: 36rpx;
  text-align: center;
  padding: 24rpx 0;
  color: #006aff;
  border-top: 2rpx solid #e0e1e3;
}
.reason-list {
  padding-top: 20rpx;
  padding-bottom: 20rpx;
  height: 250rpx;
  overflow-y: auto;
  .reason-col {
    padding: 10rpx 20rpx;
    border-radius: 8px;
    margin-bottom: 20rpx;
    margin-left: 24rpx;
    margin-right: 24rpx;
    /* 背景色/常规容器背景 */
    background: #f2f3f5;
    .id {
      font-size: 28rpx;
      color: #1f2835;
    }
    .reason-text {
      font-size: 28rpx;
      color: #1f2835;
      padding-top: 6rpx;
    }
  }
}
.result-text {
  display: flex;
  align-items: center;
  font-size: 30rpx;
  padding: 0 24rpx;
  color: #1f2835;
  .success-number {
    color: #006aff;
  }
  .failed-number {
    color: #eb2a33;
  }
}
</style>
