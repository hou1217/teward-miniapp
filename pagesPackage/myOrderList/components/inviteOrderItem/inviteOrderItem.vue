<template>
  <view class="record-item">
    <view class="name">
      <view class="topView">
        <view class="createTime">提交时间：<span v-if="item.createTime">{{ item.createTime | dateFormatter('MM-DD HH:mm:ss') }}</span></view>
        <view class="head">
          来自
          <view class="head-img">
            <image class="head-img-icon"
                   src="https://fscdn.zto.com/fs8/M02/35/0F/CgRUnWONtw2AS64fAAAHOCxmJ1M505.png"></image>
          </view>
          <text class="head-nick">{{item.invitePerson }}</text>
          <text>邀请</text>
        </view>
      </view>
      <view class="city_view">
        <view class="space"
              v-if="item.type==='deliver'"></view>
        <view class="bill"
              v-if="item.type==='deliver'">
          <view class="bill-left">
            <image class="logo"
                   :src="expressList[item.logo?item.logo:'ZTO']"
                   mode="" />
            <view class="code"
                  @tap.stop="copyCode(item.billCode)">
              <view class="code-num">{{item.billCode}}</view>
              <image class="copy-info"
                     src="https://fscdn.zto.com/fs21/M02/19/E5/CgRRhGOOkdqAFIbPAAADrI_xIj0842.png"></image>
            </view>
          </view>
          <view class="status">运输中</view>
        </view>
        <view class="address">
          <view class="send">
            <view class="send-city">{{item.senderCity}}</view>
            <view class="send-name">{{item.senderName}}</view>
          </view>
          <image class="arrow"
                 src="https://fscdn.zto.com/fs8/M01/B3/A9/CgRfYWONwfaAJMwyAAANYr3kc7I203.png"></image>
          <view class="receiver">
            <view class="send-city">{{item.receiverCity}}</view>
            <view class="send-name">{{item.receiverName}}</view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>
<script>
import { copyInfo } from '@/utils/util'
import { expressList } from '@/constants/constants'
export default {
  name: 'inviteOrderItem',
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
  computed: {

  },
  data() {
    return {
      expressList
    }
  },
  mounted() {
  },
  methods: {
    // 复制单号
    copyCode(waybill) {
      copyInfo(waybill).then(res => {
        uni.setStorageSync('clipboardSuccess', true)
      })
    },
    clearData(item) {
      this.$report2('in_re_inv_del')
      this.$emit('clearData', item)
    },
    goOrder(item) {
      this.$report2('in_re_inv_order')
      this.$emit('goOrder', item)
    },
    skanDetailOrder(item) {
      let bills = 'in_re_inv_bill'
      if (Number(this.index) === 1) {
        bills = 'in_re_inved_bill'
      }
      this.$report2(bills)
      const orderCode = item.orderCode || ''
      uni.navigateTo({
        url: `${this.$urls.LOGISTIC_DETAIL}?id=&orderCode=${orderCode}`
      })
    }
  }
}
</script>
<style lang="scss" scoped>
@import "./inviteOrderItem.scss";
</style>
