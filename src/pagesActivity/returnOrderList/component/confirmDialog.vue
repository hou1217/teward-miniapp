<template>
  <view class="confrimdialogwrap">
    <zto-dialog
      ref="dialogOrderGuide"
      :maskClick="true"
      :need-top="false"
      :isShowTitle="false"
      @confirm="confirmOrderGuide"
    >
      <view class="confirmwrap-tebnr" slot="content">
        <view class="flex-row">
          <image
            class="title-image"
            src="https://fscdn.zto.com/fs21/M03/B3/FF/CgRRhGO2K3OANI41AAADCOZZQ9U981.png"
            alt=""
          />
          <span class="title">商家邀请消费者下单，请确认是否允许下单</span>
        </view>
        <view v-if="pickupTimeType === 1 && !isOutDayPickUp" class="content-text">
          当前订单的上门揽收时间为 <span v-if="order">{{ order.takeParcelTime }}</span>
        </view>
        <view v-if="pickupTimeType === 1 && isOutDayPickUp" class="content-text">
          当前订单的上门揽收时间为 <span>{{ outDayPickUpLastTime }}</span
          >前
        </view>
        <view v-if="pickupTimeType === 2 && !isOutSchedulePickUp" class="content-text">
          当前订单的上门揽收时间为 <span v-if="order">{{ order.takeParcelTime }}</span>
        </view>
        <view v-if="pickupTimeType === 2 && isOutSchedulePickUp" class="content-text">
          当前订单已<span>超取件时间</span>，请修改上门取件时间并通知消费者
          <view class="time-picker-content" @click="onSelectTime">
            上门取件时间:
          </view>
        </view>
        <view class="time-picker-content" @click="onSelectTime">
          上门取件时间:
        </view>
        <view class="footer">
          <button size="small" class="reject-btn" @click="onReject">取消</button>
          <button type="primary" size="small" class="confirm-btn" :loading="confirmLoading" @click="onConfirm">
            确认下单
          </button>
        </view>
        <zto-reset-time-picker
          v-if="timePickerVisible"
          :pro="modifySource"
          :order-info="order"
          @close="closeTimePicker"
          @refresh="refreshEvent"
          @confirmModify="confirmModify"
        ></zto-reset-time-picker>
      </view>
    </zto-dialog>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import { orderConfirmApi } from '@/api/logisticsMonitorApi'

export default {
  name: 'confirmDialiog',
  props: {
    order: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      timePickerVisible: false,
      pickTimeMode: 1,
      visible: false,
      pickupTimeType: '',
      isOutDayPickUp: false,
      isOutSchedulePickUp: false,
      outDayPickUpLastTime: '',
      pickupOptionDateType: 1,
      schedulePickUpTimeRangeType: 1,
      modifySource: ''
    }
  },
  methods: {
    show({ pickupTimeType, isOutDayPickUp, isOutSchedulePickUp, outDayPickUpLastTime }) {
      console.log('this.orde', this.order)
      if (!this.order) return
      console.log('this.order', pickupTimeType, isOutDayPickUp, isOutSchedulePickUp, outDayPickUpLastTime)
      this.pickupTimeType = pickupTimeType
      this.isOutDayPickUp = isOutDayPickUp
      this.isOutSchedulePickUp = isOutSchedulePickUp
      this.outDayPickUpLastTime = outDayPickUpLastTime ? dayjs(outDayPickUpLastTime).format('YYYY-MM-DD HH:mm:ss') : ''
      this.schedulePickUpTimeRangeType = pickupTimeType === 1 ? 1 : 2
      this.$refs.dialogOrderGuide.open()
    },
    closeTimePicker() {
      this.timePickerVisible = false
    },
    refreshEvent() {
      console.log('900990')
    },
    confirmModify() {
      console.log('900990')
    },
    onReject() {
      this.$refs.dialogOrderGuide.close()
    },
    async onConfirm() {
      try {
        const that = this
        this.confirmLoading = true
        const { status, message } = await orderConfirmApi({
          orderId: this.order.kdgjOrderId,
          platformId: 'HeadquarterDiscount',
          pickupOptionDateType: this.pickupOptionDateType,
          schedulePickUpTimeRangeType: this.schedulePickUpTimeRangeType
        })
        if (status) {
          uni.showToast({
            title: '下单成功',
            icon: 'none'
          })
        } else {
          uni.showToast({
            title: message,
            icon: 'none'
          })
        }
      } catch (e) {
        if (e.statusCode === 802 || e.statusCode === '802') {
          // 余额不足
          this.$notEnoughBalanceDialog()
        } else {
          uni.showToast({
            title: message,
            icon: 'none'
          })
        }
      } finally {
        this.$refs.dialogOrderGuide.close()
      }
    },
    onSelectTime() {
      this.timePickerVisible = true
    }
  }
}
</script>

<style lang="scss" scoped>
.confirmwrap-tebnr {
  width: 100%;
  padding: 48rpx 0;
}
.flex-row {
  display: flex;
  flex-direction: row;
  align-items: center;
}
.title-image {
  width: 32rpx;
  height: 32rpx;
  margin-right: 8rpx;
}
.title {
  color: #1f2835;
  font-size: 24rpx;
  font-weight: bold;
}
.content-text {
  color: #5c626c;
  font-size: 22rpx;
  font-weight: 400;
  margin-top: 20rpx;
  span {
    color: #eb2a33;
  }
  .time-picker-content {
    margin-top: 20rpx;
    display: flex;
    flex-direction: row;
    align-items: center;
    margin-left: 10rpx;
    justify-content: space-between;
  }
}

.footer {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  margin-top: 60rpx;
  .el-button--small {
    padding: 12rpx 20rpx;
    margin: 0;
  }
  .reject-btn {
    color: #1f2835;
    font-size: 24rpx;
    font-weight: 400;
    margin-right: 20rpx;
  }
  .confirm-btn {
    color: #ffffff;
    font-size: 24rpx;
    font-weight: 500;
    background-color: #006aff;
    border: 0;
  }
}
</style>
