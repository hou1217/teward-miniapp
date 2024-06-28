<template>
  <send-popup
    ref="note"
    class="note-pop"
    title="注意事项"
    :showClose="true"
    :isMh="true"
    :zIndex="1110"
    :hasTitleLine="true"
    @close="close"
  >
    <template slot="content">
      <view class="content">
        <view v-for="(item, index) in noteList" :key="index" class="note-text">{{ item }}</view>
      </view>
    </template>
  </send-popup>
</template>
<script>
const app = getApp()
export default {
  props: {},
  data() {
    return {
      noteList: [
        '1. 运费抖音平台支付，杜绝线下收费',
        '2. 订单未核销超7天自动取消，核销+2天后可取消，揽收完结不可取消',
        '3. 费用结算至掌中通-新产品账户-大客户快递费',
        '4. 核销支付后，务必在次日24点前扫揽收，门店咨询兔喜APP在线人工客服，网点宝盒联系宋雪萍'
      ]
    }
  },
  computed: {},
  mounted() {
    this.open()
  },
  methods: {
    open() {
      this.$nextTick(() => {
        this.$refs.note.open()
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
  padding: 32rpx;
  height: 45vh;
  .note-text {
    font-size: 24rpx;
    color: #5c626c;
  }
}
</style>
