<template>
  <send-popup
    ref="remarkInfo"
    class="remark-info-pop"
    title="入库备注信息"
    :showClose="true"
    :isSafeArea="true"
    :isMh="true"
    :zIndex="1120"
    :hasTitleLine="true"
    @close="close"
  >
    <template slot="content">
      <view class="content">
        <view class="refund-col-2">
          <view class="check-input">
            <textarea
              v-model="subForm.remark"
              type="text"
              :focus="autoFocus"
              placeholder="请输入入库备注信息"
              placeholder-class="placeHolderclass"
              maxlength="500"
            />
            <view class="length-label">{{ subForm.remark.length }}/500</view>
          </view>
          <view v-if="showTip" class="redTip">请填写备注信息</view>
        </view>
        <view class="btn-list">
          <view class="sure-btn" @tap="sureRemark">提 交</view>
        </view>
      </view>
    </template>
  </send-popup>
</template>
<script>
import { saveRemarkApi } from '@/api/returnScan/returnScan'

export default {
  props: {
    refundData: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      showTip: false,
      autoFocus: false,
      subForm: {
        remark: ''
      }
    }
  },
  computed: {},
  watch: {
    'subForm.remark': function(val) {
      if (val) {
        this.showTip = false
      }
    }
  },
  mounted() {
    this.open()
  },
  methods: {
    sureRemark() {
      if (!this.subForm.remark) {
        this.showTip = true
        return
      }
      const rsOrderIdList = this.refundData.map(item => item.rsOrderId)
      saveRemarkApi({
        rsOrderIdList,
        remark: this.subForm.remark
      }).then(res => {
        if (res.status) {
          uni.showToast({
            title: '修改入库备注信息成功',
            icon: 'none',
            mask: true
          })
          const list = [...this.refundData]
          list.forEach(i => {
            this.$set(i, 'aftersaleRemark', this.subForm.remark)
          })
          this.$emit('confirm', list)
          // this.$emit('success', this.refundData)
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },
    open() {
      console.log('this.refundData=======', this.refundData)
      if (this.refundData.length === 1) {
        const remark = this.refundData[0].aftersaleRemark
        this.subForm.remark = remark
      }
      this.$nextTick(() => {
        this.$refs.remarkInfo.open()
        this.autoFocus = true
      })
    },
    close() {
      this.$nextTick(() => {
        this.autoFocus = false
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
