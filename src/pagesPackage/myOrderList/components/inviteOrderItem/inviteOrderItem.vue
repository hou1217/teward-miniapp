<template>
  <view class="record-item">
    <view class="name"
          @tap.stop="orderDetail(item)">
      <view class="topView">
        <view class="createTime"
              v-if="index===0">提交时间：<span v-if="item.createTime">{{ item.createTime}}</span></view>
        <view class="createTime"
              v-if="index===1">发货时间：<span v-if="item.sendDate">{{ item.sendDate}}</span></view>
        <view class="head"
              v-if="index===0">
          来自
          <view class="head-img">
            <image v-if="item.wChatPhoto"
                   class="head-img-icon"
                   :src="item.wChatPhoto"></image>
            <image v-else
                   class="head-img-icon"
                   src="https://fscdn.zto.com/fs8/M02/35/0F/CgRUnWONtw2AS64fAAAHOCxmJ1M505.png"></image>
          </view>
          <text class="head-nick">{{item.invitePerson }}</text>
          <text>邀请</text>
        </view>
      </view>
      <view class="city_view">
        <view class="space"
              v-if="index===1"></view>
        <view class="bill"
              v-if="index===1">
          <view class="bill-left">
            <image class="logo"
                   :src="getExpressImage(item.expressNo)"
                   mode="" />
            <view class="code"
                  @tap.stop="copyCode(item.billCode)">
              <view class="code-num">{{item.billCode}}</view>
              <image class="copy-info"
                     src="https://fscdn.zto.com/fs21/M02/19/E5/CgRRhGOOkdqAFIbPAAADrI_xIj0842.png"></image>
            </view>
          </view>
          <view class="status">{{item.statusRemark}}</view>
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
    getExpressImage(expressNo) {
      const key = expressNo || 'ZTO'
      return this.expressList[key];
    },
    // 复制单号
    copyCode(waybill) {
      copyInfo(waybill).then(res => {
        uni.setStorageSync('clipboardSuccess', true)
      })
    },
    orderDetail(item) {
      this.$emit('orderDetail', item)
    }
  }
}
</script>
<style lang="scss" scoped>
@import "./inviteOrderItem.scss";
</style>
