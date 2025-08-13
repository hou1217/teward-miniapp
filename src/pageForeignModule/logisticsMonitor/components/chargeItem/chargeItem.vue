<template>
  <view class="record-item">
    <view class="inner_wrap" @tap="expressEvent(item)">
      <view class="topView">
        <view class="item-txt-wrap">
          <view class="item-txt-code">运单号：{{ item.billCode ? item.billCode : '-' }}</view>
          <view class="copy" @tap.stop="copyCode(item.billCode)">
            <image
              class="copy-info"
              src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/558ed273980544b6a0459ce4dc2f111b.png"
            ></image>
          </view>
        </view>
        <view class="labelwrap">
          <view v-if="item.orderStatus === '10'" class="label afterSale">退件</view>
          <view v-if="item.billStatus" class="label">{{ item.billStatus | billStatusFilter }}</view>
        </view>
      </view>
      <view class="receiveinfo">
        <view class="recieveicon"><text>收</text></view>
        <view class="adresswrap">
          <view class="userinfo">
            <text class="username">{{ item.receiveName }}</text>
            <text class="userphone">{{ item.receiveMobile }}</text>
          </view>
          <view class="useradress"
            >{{ item.receiveProv }}{{ item.receiveCity }}{{ item.receiveDistrict }}{{ item.receiveAddress }}</view
          >
        </view>
      </view>
      <view v-if="item.collectTime" class="sendtime">发出时间：{{ item.collectTime }}</view>
    </view>
    <view class="btnwrap">
      <view class="btntextwrap">
        <button class="shareButton" open-type="share" :data-text="item">分享</button>
      </view>
      <view class="btntext" @tap="afterEvent(item)">发起售后</view>
      <view class="btntext" @tap="expressEvent(item)">查看物流</view>
    </view>
  </view>
</template>
<script>
import { copyInfo } from '@/utils/util'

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
    }
  }
}
</script>
<style lang="scss" scoped>
@import './chargeItem.scss';
</style>
