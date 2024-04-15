<template>
  <view class="record-item" @tap="skanDetail">
    <view class="topView">
      <view class="topView-left">
        <view class="item itemTop">
          <view class="item-name yundan">运单号:</view>
          <view class="item-txt">
            <view class="item-txt-code" @tap.stop="jumpOrderway(item)">{{ item.billCode ? item.billCode : '-' }}</view>
            <view v-if="item.billCode" class="copy" @tap.stop="copyCode(item.billCode)">
              <image
                class="copy-info"
                src="https://fscdn.zto.com/fs21/M02/19/E5/CgRRhGOOkdqAFIbPAAADrI_xIj0842.png"
              ></image>
            </view>
          </view>
        </view>

        <view class="item itemTop">
          <view class="item-name">工单类型:</view>
          <view class="item-txt"
            >{{ item.orderTypeName ? item.orderTypeName : '-'
            }}<text v-if="item.fastClaimFlag" class="quickLabel">极速理赔</text></view
          >
        </view>
        <view class="item itemTop">
          <view class="item-name">发起时间:</view>
          <view class="item-txt">{{ item.orderStartTime ? item.orderStartTime : '-' }}</view>
        </view>

        <view v-if="item.processNodeMessages" class="latest-pro">
          <view class="circle">
            <view class="circle-dot"></view>
            <view class="circle-line"></view>
          </view>
          <view class="pre">
            <view class="pre-txt ellipsis">{{ item.processNodeMessages }}</view>
            <view class="pre-time">{{ item.processNodeTime }}</view>
          </view>
        </view>
      </view>
      <view v-if="item.workStatus" class="topView-right">
        <view class="topView-right-status">{{ item.workStatus }}</view>
        <view class="topView-right-arrow"></view>
      </view>
    </view>

    <view v-if="isCanIntercept(item)" class="bottomView">
      <view class="detail" @tap.stop="onCancelClick(item)"
        ><text>{{ cancelText(item) }}</text></view
      >
    </view>
  </view>
</template>
<script>
import { copyInfo, showTip } from '@/utils/util'
import { afterSalesCommon } from '@/my/mixins/afterSalesCommon'

export default {
  name: 'chargeItem',
  mixins: [afterSalesCommon],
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
  computed: {},
  methods: {
    // 复制单号
    copyCode(waybill) {
      if (!waybill) return
      copyInfo(waybill).then(res => {
        uni.setStorageSync('clipboardSuccess', true)
      })
    },
    skanDetail() {
      this.$emit('skanDetail', this.item)
    },
    onCancelClick(e) {
      // if (e.billStatus === 6) {
      //   const txt = this.cancelText(e.orderTypeCode)
      //   const tips = `运单已签收，不可${txt}`
      //   showTip(tips)
      //   return
      // }
      this.$emit('onCancelClick', e)
    },
    jumpOrderway(item) {
      const url = `${this.$urls.ORDERWAY}?billCode=${item.billCode}&expressNo=ZTO&phone=${item.sendMobile ||
        item.recMobile ||
        ''}`
      uni.navigateTo({
        url
      })
    }
  }
}
</script>
<style lang="scss" scoped>
@import './chargeItem.scss';
</style>
