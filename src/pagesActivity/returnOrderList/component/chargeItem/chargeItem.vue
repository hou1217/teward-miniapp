<template>
  <view class="record-item">
    <view class="inner_wrap" @tap="expressEvent(item)">
      <view class="topView">
        <view class="ordertime"
          >下单时间：{{ item.orderDate }}<text v-if="item.confirmStatus === 0" class="awaiting">待确认</text></view
        >
        <view v-if="item.billCode" class="billcodewrap">
          <view class="item-txt-wrap">
            <image
              class="expresslogo"
              src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/7202f4d7445b4a7795f8cc57a681255c.png"
              mode="widthFix"
            ></image>
            <view class="item-txt-code">运单号：{{ item.billCode ? item.billCode : '-' }}</view>
            <view class="copy" @tap.stop="copyCode(item.billCode)">
              <image
                class="copy-info"
                src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/558ed273980544b6a0459ce4dc2f111b.png"
              ></image>
            </view>
          </view>
          <view v-if="item.pickupCode" class="hasbigll">已取号</view>
        </view>
      </view>
      <view class="receiveinfo">
        <view class="recieveicon"><text>寄</text></view>
        <view class="adresswrap">
          <view class="userinfo">
            <text class="username">{{ item.sender.sendMan }}</text>
            <text class="userphone">{{ item.sender.sendPhone }}</text>
          </view>
          <view class="useradress"
            >{{ item.sender.sendProvince }}{{ item.sender.sendCity }}{{ item.sender.sendCounty
            }}{{ item.sender.sendAddress }}</view
          >
          <view class="sendtime">
            退货取回<text>{{ item.pickupTimeTypeDesc }}（{{ item.takeParcelTime }}）</text>
          </view>
          <view v-if="item.confirmStatus === 0" class="notautoconfirm"
            >“退货取回”的订单，您已关闭“自动确认”功能，需手动点击下方“确认下单”</view
          >
          <view v-if="item.pickupCode" class="tracknumber">
            <text>取件码：{{ item.pickupCode }}</text>
            <text v-if="item.assignEmpName"
              >取件快递员：{{ item.assignEmpName }}
              <text v-if="item.assignEmpMobile" class="assignEmpMobile" @tap.stop="onCallPhone(item.assignEmpMobile)">{{
                item.assignEmpMobile
              }}</text></text
            >
          </view>
        </view>
      </view>
    </view>
    <view class="btnwrap">
      <!-- <view v-if="row.billCode" class="btntext" @tap="afterEvent(item)">售后</view> -->
      <view v-if="item.billStatus === 1 || item.confirmStatus === 0" class="btntext" @click="onCancel(item)"
        >取消下单</view
      >
      <view v-if="item.confirmStatus === 0" class="btntext confirmbtn" @click="onConfirmOrder(item)">确认下单</view>
    </view>
  </view>
</template>
<script>
import { copyInfo } from '@/utils/util'
import { getOrderOutPickUpStatusApi, proxyCustomerCancelOrderAndRecycleBillApi } from '@/api/logisticsMonitorApi'

export default {
  name: 'discountItem',
  filters: {
    billStatusFilter(val) {
      let orderStatusName = ''
      switch (val) {
        case '0':
          orderStatusName = '待揽收'
          break
        case '1': // 收件
          orderStatusName = '运输中'
          break
        case '2': // 发件
          orderStatusName = '运输中'
          break
        case '3': // 到件
          orderStatusName = '运输中'
          break
        case '4': // 派件
          orderStatusName = '派件中'
          break
        case '5': // 待取件
          orderStatusName = '派件中'
          break
        case '6': // 已签收
          orderStatusName = '已签收'
          break
        case '7': // 退件
          orderStatusName = '运输中'
          break
        case '8': // 退件签收
          orderStatusName = '已签收'
          break
        case '9': // 问题件
          orderStatusName = '运输中'
          break
        default:
          orderStatusName = ''
          break
      }
      return orderStatusName
    }
  },
  props: {
    item: {
      type: Object,
      default() {
        return {}
      }
    }
  },
  data() {
    return {}
  },
  methods: {
    // 复制单号
    copyCode(waybill) {
      if (!waybill) return
      copyInfo(waybill).then(res => {
        uni.setStorageSync('clipboardSuccess', true)
      })
    },
    expressEvent(item) {
      this.$emit('expressEvent', item)
    },
    afterEvent(item) {
      this.$emit('afterEvent', item)
    },
    // 取消下单
    onCancel(row) {
      const that = this
      uni.showModal({
        title: '提示',
        content: '确定取消选择的1条订单吗？已取号的订单会自动回收单号',
        cancelText: '取消',
        confirmText: '确定',
        success(res) {
          if (res.confirm) {
            that.handleCancelOrder(row)
          }
        }
      })
    },
    async handleCancelOrder(row) {
      try {
        const { status, message } = await proxyCustomerCancelOrderAndRecycleBillApi({ orderId: row.kdgjOrderId })
        if (status) {
          uni.showToast({
            title: '取消成功',
            icon: 'none',
            mask: true
          })
          this.$emit('refreshTable')
        } else {
          uni.showToast({
            title: message,
            icon: 'none',
            mask: true
          })
        }
      } catch (error) {}
    },
    /// 确认下单
    async onConfirmOrder(row) {
      try {
        const that = this
        const params = {
          platformId: 'HeadquarterDiscount',
          orderId: row.kdgjOrderId
        }
        const { status, result, message } = await getOrderOutPickUpStatusApi(params)
        if (status) {
          const isOutDayPickUp = result.outDayPickUp // 是否当日取超时
          const isOutSchedulePickUp = result.outSchedulePickUp // 是否定时取超时
          const outDayPickUpLastTime = result.outDayPickUpLastTime // 当日取超时后，新的最后揽件时间
          // 当日取
          that.showDayDialog(row.pickupTimeType, isOutDayPickUp, isOutSchedulePickUp, outDayPickUpLastTime, row)
        } else {
          uni.showToast({
            title: message,
            icon: 'none',
            mask: true
          })
        }
      } catch (error) {}
    },
    showDayDialog(pickupTimeType, isOutDayPickUp, isOutSchedulePickUp, outDayPickUpLastTime, operatOrder) {
      this.$emit('confrimOrder', {
        pickupTimeType,
        isOutDayPickUp,
        isOutSchedulePickUp,
        outDayPickUpLastTime,
        operatOrder
      })
    },
    // 拨打电话
    onCallPhone(num) {
      if (num) {
        uni.makePhoneCall({ phoneNumber: num })
      }
    }
  }
}
</script>
<style lang="scss" scoped>
@import './chargeItem.scss';
</style>
