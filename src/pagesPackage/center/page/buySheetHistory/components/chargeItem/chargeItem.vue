<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2023-10-24 10:55:25
-->
<template>
  <view class="record-item" @tap="skanDetail">
    <view class="topView">
      <view class="topView-left">
        <view class="topView-left-name">
          <image class="plateIcon" :src="item.platformLogo" mode="scaleToFill" />
          <view class="name">{{ item.nameShow }}</view>
        </view>
        <view class="time">
          {{ item.orderDate }}
          <span v-if="item.rechargeScene === 'batch' || item.rechargeScene === 'proxy'"
            ><span class="time-mul-line">|</span>批量</span
          >
        </view>
      </view>
      <view class="topView-right">
        <view v-if="item.payType !== 13" class="money">{{ item.totalFee }}<span>元</span></view>
        <view v-if="item.payType === 13" class="money">线下结算</view>
        <view v-if="item.status === 4 && item.payStatus === 8" class="status"
          ><text v-if="item.quantity" class="quantity">{{ item.quantity }}单</text>退款中</view
        >
        <view v-else-if="item.status === 4 && item.payStatus === 9" class="status"
          ><text v-if="item.quantity" class="quantity">{{ item.quantity }}单</text>已退款</view
        >
        <view v-else class="status" :class="{ active: item && item.status === 1 }"
          ><text v-if="item.quantity" class="quantity">{{ item.quantity }}单</text>{{ item.statusStr }}</view
        >
      </view>
      <!-- <view v-if="item.payType === 13" class="settlement">月结</view> -->
    </view>
    <view class="bottomView">
      <view class="detail" @tap.stop="skanDetail"><text>查看详情</text></view>
      <view v-if="item.status === 1" class="concel" @tap.stop="concelOrder"><text>取消订单</text></view>
      <view v-if="item.showPay && item.status === 1" class="pay" @tap.stop="pay"><text>立即支付</text></view>
      <view v-if="item.status !== 1" class="pay" @tap.stop="regainPay"><text>再次充值</text></view>
    </view>
  </view>
</template>
<script>
export default {
  name: 'chargeItem',
  props: {
    item: {
      type: Object,
      default() {
        return {}
      }
    },
    // tab切换 0 我邀请的 1 邀请我的
    index: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {}
  },
  computed: {
    statusStr() {
      const { status } = this.item
      let str = ''
      switch (status) {
        case 1:
          str = '待付款'
          break
        case 2:
          str = '待充值'
          break
        case 3:
          str = '已充值'
          break
        case 4:
          str = '已取消'
          break
        default:
          break
      }
      return str
    }
  },
  methods: {
    skanDetail() {
      this.$emit('skanDetail', this.item)
    },
    concelOrder() {
      this.$emit('concelOrder', this.item)
    },
    pay() {
      this.$emit('pay', this.item)
    },
    regainPay() {
      this.$emit('regainPay', this.item)
    }
  }
}
</script>
<style lang="scss" scoped>
@import './chargeItem.scss';
</style>
