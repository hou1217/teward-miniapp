<template>
  <send-popup
    ref="ztoTimePicker"
    class="time-picker-pop"
    :title="isTitle"
    :showClose="true"
    :isMh="true"
    :zIndex="1120"
    :hasTitleLine="true"
    :isSafeArea="false"
    @close="close"
  >
    <template slot="content">
      <view v-if="isOutTime || isModifyTime" class="content">
        <view v-if="pro !== 'noBillCodeModifyTime'" class="tips"
          >当前订单已<text class="tips-red">超取件时间</text>，请修改上门取件时间并通 知消费者<span v-if="isModifyTime"
            >（超时订单统一修改时间如下）</span
          ></view
        >
        <view class="time-wrap">
          <view class="left-wrap">
            <view
              v-for="item in timeList"
              :key="item.value"
              class="left-time-label"
              :class="leftIndex === item.value ? 'active' : ''"
              @tap="selectLeft(item)"
              >{{ item.label }}</view
            >
            <!--            <view class="left-time-label">明天</view>-->
          </view>
          <view class="right-wrap">
            <view v-if="rightList && rightList.length > 0" class="right-wrap-list">
              <view
                v-for="item2 in rightList"
                :key="item2.value"
                class="right-wrap-time-label"
                :class="rightIndex === item2.value ? 'active' : ''"
                @tap="selectRight(item2)"
              >
                <view>{{ item2.label }}</view>
                <view>
                  <image
                    class="check-icon"
                    src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gou-checked.png"
                  />
                </view>
              </view>
            </view>
            <view v-else class="empty">
              <image
                class="empty-warning-icon"
                src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/warning-icon.png"
              ></image>
              <view class="empty-text">今日取件时间已运营结束，可继续预约明天上门取件</view>
            </view>
          </view>
        </view>
      </view>
      <view v-else class="sure-content">
        <image
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/sure-order.png"
          class="order-image"
        />
        <view class="content-text">商家邀请消费者下单，请确认</view>
        <view class="content-text"> 是否允许下单</view>
        <view class="content-text-sub"
          >当前订单的上门揽收时间为 <text class="content-time">{{ takeParcelTime }}</text></view
        >
      </view>
      <view class="bottom">
        <view class="bottom-btn">
          <view
            v-if="isModifyTime"
            class="sure-order"
            :class="timeRangeList && timeRangeList.length <= 0 ? 'sure-order-disabled' : ''"
            @tap="confirmModify"
            >确认修改</view
          >
          <view v-else class="sure-order" @tap="confirmOrder">确认下单</view>
        </view>
      </view>
    </template>
  </send-popup>
</template>
<script>
import dayjs from 'dayjs'
import { showTip } from '@/utils/util'
import {
  canSupportTwoHourOrderApi,
  getOrderOutPickUpStatusApi,
  orderConfirmApi,
  updateStoreOrderPreTimeApi
} from '@/api/billActivity/activityApi'

const app = getApp()
const DAILY_ENUMS = {
  TODAY: 1, // 今天
  TOMORROW: 2 // 定时取
}
export default {
  props: {
    pro: {
      type: String,
      default: ''
    },
    orderInfo: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      isOutTime: false,
      leftIndex: 1,
      rightIndex: '',
      send: null,
      list: [],
      timeRangeList: [],
      timeList: [],
      days: [
        {
          value: DAILY_ENUMS.TODAY,
          label: '今天'
        },
        {
          value: DAILY_ENUMS.TOMORROW,
          label: '明天'
        }
      ],
      defaultTime: [],
      takeParcelTime: ''
    }
  },
  computed: {
    isTitle() {
      const { isModifyTime, pro } = this
      if (pro === 'noBillCodeModifyTime') {
        return '更改上门时间'
      }
      return isModifyTime ? '选择上门时间' : '确认下单'
    },
    isModifyTime() {
      const { pro } = this
      return pro === 'getMail' || pro === 'directPrint' || pro === 'noBillCodeModifyTime'
    },
    rightList() {
      const obj = this.timeList.find(item => item.value === this.leftIndex)
      console.log('rightList===>', this.leftIndex, obj)
      if (obj) {
        return obj.children
      }
      return []
    },
    calTimes() {
      return this.timeRangeList
        .filter(item => ![1, 2].includes(item.rangeCode))
        .map(item => {
          const strs = item.rangeDesc.split('-')
          return {
            min: strs[0],
            max: strs[1],
            label: item.rangeDesc,
            value: item.rangeCode
          }
        })
    }
  },
  mounted() {
    console.log('this.orderInfo=====>', this.orderInfo)
    this.send = {
      address: this.orderInfo.sender.sendAddress,
      city: this.orderInfo.sender.sendCity,
      district: this.orderInfo.sender.sendCounty,
      name: this.orderInfo.sender.sendMan,
      phone: this.orderInfo.sender.sendMobile || this.orderInfo.sender.sendPhone,
      province: this.orderInfo.sender.sendProvince
    }
    console.log('this.send=====>', this.send)
    console.log('this.send=====>1', this.isModifyTime)
    if (!this.isModifyTime) {
      this.getOrderOutPickUpStatus()
    } else if (this.pro !== 'noBillCodeModifyTime') {
      this.open()
      this.canSupportTwoHourOrder()
    } else {
      this.canSupportTwoHourOrder()
    }
    
  },
  methods: {
    confirmOrder() {
      const params = {}
      if (this.isOutTime) {
        params.pickupOptionDateType = this.leftIndex
        params.schedulePickUpTimeRangeType = this.rightIndex.split('-')[1]
      }
      params.platformId = this.orderInfo.platformId
      params.orderId = this.orderInfo.kdgjOrderId
      uni.showLoading()
      orderConfirmApi(params).then(res => {
        uni.hideLoading({ noConflict: true })
        if (res.status) {
          uni.showToast({
            title: '确认成功',
            icon: 'none',
            mask: true
          })
          this.$emit('refresh')
          this.close()
        } else {
          if (res.statusCode === 802 || res.statusCode === '802') {
            uni.showModal({
              title: '“管家钱包-优惠寄运费”余额不足',
              content: '当前参与的“中通优惠寄”活动，需钱包“优惠寄运费”余额充足才可打单发货，现在去充值？',
              cancelText: '取消',
              confirmText: '立即充值',
              cancelColor: '#999DA3',
              confirmColor: '#006AFF',
              success: res => {
                if (res.confirm) {
                  // 跳转充值
                  uni.navigateTo({
                    url: '/pagesActivity/freightRecharge/index'
                  })
                } else if (res.cancel) {
                }
              }
            })
            this.close()
            return
          }
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },
    getOrderOutPickUpStatus() {
      uni.showLoading()
      getOrderOutPickUpStatusApi({
        platformId: this.orderInfo.platformId,
        orderId: this.orderInfo.kdgjOrderId
      }).then(res => {
        uni.hideLoading({ noConflict: true })
        if (res.status) {
          this.isOutTime = res.result.outSchedulePickUp
          this.takeParcelTime = res.result.outDayPickUp
            ? `${dayjs(res.result.outDayPickUpLastTime).format('YYYY-MM-DD HH:mm')}前`
            : this.orderInfo.takeParcelTime
          this.open()
          if(this.isOutTime){
            this.canSupportTwoHourOrder()
          }
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },
    canSupportTwoHourOrder() {
      console.log('this.send-canSupportTwoHourOrder0:', this.send)
      if (this.pro) {
        if (!this.send || !this.send.province || !this.send.city || !this.send.district || !this.send.address) {
          showTip('请补全寄件人信息', '', 2000)
          return
        }
      } else if (!this.send || !this.send.phone || !this.send.name) {
        // showTip('请补全寄件人信息', '', 2000)
        return
      }

      console.log('this.send-canSupportTwoHourOrder1:')
      canSupportTwoHourOrderApi({
        receiveList: [],
        sender: this.send
      }).then(res => {
        if (res.status && res.result) {
          if (this.pro === 'noBillCodeModifyTime') {
            this.open()
          }

          const result = res.result || {}
          this.timeRangeList = result.twoHourRangeList || []
          this.timeList = []
          const today = dayjs(new Date()).format('YYYY-MM-DD')
          const tomorrow = dayjs(new Date())
            .add(1, 'd')
            .format('YYYY-MM-DD')
          const rt = this.days.map(item => {
            const prefix = item.value === DAILY_ENUMS.TODAY ? today : tomorrow
            const children = this.calTimes.filter(t => {
              const now = dayjs(new Date())
              const start = dayjs(`${prefix} ${t.min}:00`, 'YYYY-MM-DD HH:mm:ss')
              return now.isBefore(start)
            })
            if (children.length > 0 && item.value === DAILY_ENUMS.TODAY) {
              children.unshift({ label: '2小时内', value: 2 })
            }
            return {
              ...item,
              children: children.map($0 => ({
                ...$0,
                value: `${item.value}-${$0.value}`
              }))
            }
          })
          this.timeList = rt
          if (this.timeList && this.timeList[0] && this.timeList[0].children && this.timeList[0].children.length > 0) {
            this.leftIndex = this.timeList[0].value
            this.rightIndex = this.timeList[0].children[0].value
            // this.defaultTime = [this.timeList[0].value, this.timeList[0].children[0].value]
          } else if (
            this.timeList &&
            this.timeList[1] &&
            this.timeList[1].children &&
            this.timeList[1].children.length > 0
          ) {
            this.leftIndex = this.timeList[1].value
            this.rightIndex = this.timeList[1].children[0].value
            // this.defaultTime = [this.timeList[1].value, this.timeList[1].children[0].value]
          }
          console.log(' this.timeList===>', this.timeList)
          // console.log(' this.defaultTime===>', this.defaultTime)
        } else {
          if (this.isModifyTime) {
            this.timeRangeList = []
          }
          if (['902', 902].includes(res.statusCode)) {
            if (this.pro === 'noBillCodeModifyTime') {
              this.close()
            }
            showTip('当前地址暂不支持2小时服务', '', 2000)
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        }
      })
    },
    selectRight(item) {
      this.$nextTick(() => {
        this.rightIndex = item.value
      })
    },
    selectLeft(item) {
      if (this.leftIndex === item.value) return
      this.$nextTick(() => {
        this.leftIndex = item.value
        this.rightIndex = ''
      })
    },
    open() {
      this.$nextTick(() => {
        this.$refs.ztoTimePicker.open()
      })
    },
    close() {
      this.$nextTick(() => {
        this.$emit('close')
      })
    },
    confirmModify() {
      const that = this
      if (this.timeRangeList && this.timeRangeList.length <= 0) return
      const params = {}
      params.pickupOptionDateType = this.leftIndex
      params.schedulePickUpTimeRangeType = this.rightIndex.split('-')[1]
      params.platformId = this.orderInfo.platformId
      params.orderId = this.orderInfo.kdgjOrderId
      uni.showLoading()
      updateStoreOrderPreTimeApi(params).then(res => {
        uni.hideLoading({ noConflict: true })
        if (res.status) {
          showTip('确认成功', '', 2000)
          if (this.pro === 'getMail' || this.pro === 'directPrint') {
            this.$emit('confirmModify')
          } else {
            setTimeout(() => {
              that.$emit('refresh')
            }, 2000)
          }
          this.close()
        } else {
          showTip(res.message, '', 2000)
        }
      })
    }
  }
}
</script>

<style scoped lang="scss">
.sure-content {
  padding: 70rpx 32rpx 94rpx 32rpx;
  text-align: center;
  .order-image {
    width: 128rpx;
    height: 128rpx;
    padding-bottom: 32rpx;
  }
  .content-text {
    font-size: 32rpx;
    font-weight: 600;
    color: #1f2835;
  }
  .content-text-sub {
    font-size: 28rpx;
    padding-top: 20rpx;
    color: #5c626c;
    .content-time {
      color: #ff0000;
    }
  }
}
.bottom {
  padding: 20rpx 32rpx;
  border-top: 1rpx solid #e4e7ed;
  .bottom-btn {
    border-radius: 44rpx;
    background: #006aff;
    padding: 25rpx 0;
    text-align: center;
    font-size: 32rpx;
    color: #ffffff;
    .sure-order {
      pointer-events: auto;
      &.sure-order-disabled {
        pointer-events: none !important;
      }
    }
  }
}
.empty {
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: center;
  padding: 0 30rpx;
  text-align: center;
  height: 100%;
  .empty-warning-icon {
    width: 56rpx;
    height: 56rpx;
  }
  .empty-text {
    font-size: 24rpx;
    padding-top: 32rpx;
    color: #5c626c;
  }
}
.content {
  .tips {
    margin: 32rpx;
    padding: 24rpx 32rpx;
    font-size: 28rpx;
    font-weight: 600;
    color: #1f2835;
    border-radius: 20rpx;
    background: #fff5e6;
    .tips-red {
      color: #eb2a33;
    }
  }
  .time-wrap {
    display: flex;
    height: 500rpx;
    .right-wrap {
      flex: 1;
      background-color: #ffffff;
      .right-wrap-list {
        .right-wrap-time-label {
          padding: 24rpx 32rpx;
          font-size: 28rpx;
          font-weight: 500;
          color: #1f2835;
          display: flex;
          align-items: center;
          justify-content: space-between;
          &.active {
            color: #006aff;
            .check-icon {
              display: block;
            }
          }
          .check-icon {
            width: 40rpx;
            height: 40rpx;
            display: none;
          }
        }
      }
    }
    .left-wrap {
      width: 240rpx;
      background-color: #f3f6f9;

      .left-time-label {
        padding: 32rpx;
        text-align: left;
        font-size: 28rpx;
        font-weight: 500;
        color: #1f2835;
        &.active {
          background-color: #ffffff;
        }
      }
    }
  }
}
</style>
