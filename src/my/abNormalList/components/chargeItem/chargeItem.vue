<template>
  <view class="record-item">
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
            <view class="logistics-status-name" @tap.stop.prevent="goDetail(item)">{{ item.logisticsStatusName }}</view>
          </view>
        </view>

        <view class="item itemTop">
          <view class="item-name">问题件类型:</view>
          <view class="item-txt">{{ item.problemTypeName ? item.problemTypeName : '-' }}</view>
        </view>
        <view class="item itemTop">
          <view class="item-name">登记时间:</view>
          <view class="item-txt">{{ item.registerTime ? item.registerTime : '-' }}</view>
        </view>
        <view v-if="item.deadlineTime" class="item itemTop">
          <view class="item-name">最佳处理时间:</view>
          <view class="item-txt">{{ item.deadlineTime ? item.deadlineTime : '-' }}前</view>
        </view>
        <view v-if="item.noReplyReason" class="item itemTop">
          <view class="item-name">无需回复原因:</view>
          <view class="item-txt">{{ item.noReplyReason }}</view>
        </view>
        <!-- <view v-if="item.problemExpressReason" class="latest-pro">
          <view class="circle">
            <view class="circle-dot"></view>
            <view class="circle-line"></view>
          </view>
          <view class="pre">
            <view class="pre-txt ellipsis">{{ item.processNodeMessages }}</view>
            <view class="pre-time">{{ item.processNodeTime }}</view>
          </view>
        </view> -->
      </view>
      <view v-if="item.workStatus" class="topView-right">
        <view class="topView-right-status">{{ item.workStatus }}</view>
        <view class="topView-right-arrow"></view>
      </view>
    </view>
    <view class="bottomView">
      <view class="detail" @tap="skanDetail"><text>查看详情</text></view>
      <view v-if="item.businessReply === 1" class="detail replybtn"  @tap="onReply"><text>回复</text></view>
    </view>
  </view>
</template>
<script>
import { copyInfo } from '@/utils/util'
import { afterSalesCommon } from '@/my/mixins/afterSalesCommon'
import { queryWorkOrderCountByEleNoApi } from '@/utils/afterSaleApi'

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
    },
    itemIndex: {
      type: Number,
      default: 0
    },
    range: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      afterNum: '-1'
    }
  },
  computed: {
    isPartner() {
      if (this.item?.partnerId && this.item.partnerId.includes('.')) return true
      return false
    }
  },
  methods: {
    goDetail(item) {
      if (item.billCode) {
        uni.navigateTo({
          url: `/pagesPackage/orderWay/index?billCode=${item.billCode}&expressNo=${item.expressNo ||
            'ZTO'}&phone=${item.sendMobile || item.recMobile}`
        })
      }
    },
    async changeTips() {
      let showTips = false
      if (this.item.showTips) {
        const newItem = { ...this.item, showTips, itemIndex: this.itemIndex }
        this.$emit('changeTipsStatus', newItem)
        return
      }
      let rangeTime = JSON.parse(JSON.stringify(this.range))
      if (Array.isArray(rangeTime) && rangeTime.length === 1) {
        const date = rangeTime[0]
        rangeTime.push(date)
      } else if (Array.isArray(rangeTime) && rangeTime.length !== 2) {
        const temp = dayjs(new Date()).format('YYYY-MM-DD')
        rangeTime = [temp, temp]
      }
      const { status, result } = await queryWorkOrderCountByEleNoApi({
        billCode: this.item.billCode,
        startTime: `${rangeTime[0]}`.replace(/-/g, ''),
        endTime: `${rangeTime[1]}`.replace(/-/g, '')
      })
      if (status) {
        if (result) {
          this.afterNum = result || 0
          if (Number(result) > 50) {
            this.afterNum = '50+'
          }
        } else {
          this.afterNum = '-1'
        }
        showTips = true
        const newItem = { ...this.item, showTips, itemIndex: this.itemIndex }
        this.$emit('changeTipsStatus', newItem)
      }
    },
    onBind() {
      this.changeTips()
      uni.navigateTo({
        url: `/pagesPackage/center/page/eFace/eFace?fromPage=afterSale&companyId=${this.item.partnerId}`
      })
    },
    onApply() {
      this.changeTips()
      uni.navigateTo({
        url: `/pagesPackage/staffList/staffList?fromPage=BATCH_SALE`
      })
    },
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
    onReply(){
      this.$emit('onReply', this.item)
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
