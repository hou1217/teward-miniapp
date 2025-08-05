<template>
  <view class="record-item">
    <view class="topView">
      <view class="item-txt-wrap">
        <view class="item-txt-code">运单号：{{ item.billCode ? item.billCode : '-' }}</view>
        <view class="copy" @tap.stop="copyCode(item.billCode)">
          <image
            class="copy-info"
            src="https://fscdn.zto.com/fs21/M02/19/E5/CgRRhGOOkdqAFIbPAAADrI_xIj0842.png"
          ></image>
        </view>
      </view>
      <view class="labelwrap">
        <view v-if="item.orderStatus === 10" class="label afterSale">退件</view>
        <view class="label">{{ item.billStatus }}</view>
      </view>
    </view>
    <view class="receiveinfo">
      <view class="recieveicon">收</view>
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
    <view class="sendtime">发出时间：{{ item.orderCreateDate }}</view>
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
import { settlementStatusArray } from '../../emnu.js'

export default {
  name: 'discountItem',
  filters: {
    settlementStatusFilter(val) {
      const settlementStatus = settlementStatusArray.find(ele => ele.channel === val)
      if (settlementStatus) return settlementStatus.name
      return '-'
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
