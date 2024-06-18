<template>
  <view class="record-item" @tap="goDetail">
    <view v-if="item.billCode" class="bill-code">
      <view class="code">运单号：{{ item.billCode }}</view>
      <view class="copy" @tap.stop="copyCode(item.billCode)">
        <image class="copy-info" src="https://fscdn.zto.com/fs8/M00/70/00/CgRUnWZw5LKAVchIAAAEAASKPqY169.png"></image>
      </view>
    </view>
    <view class="topView">
      <view class="topView-header">
        <view class="topView-header-info"
          >{{ getChannelName(item) }} | {{ getFormatTime(item.orderCreateDate) }}
          <view v-if="item.enableFreightInsurance" class="topView-header-tag">运费险</view></view
        >
        <view class="topView-header-status" :class="getStatusClass(item) ? getStatusClass(item) : ''">{{
          getStatusName(item)
        }}</view>
      </view>
      <view class="sender-info">
        <view class="sender-info-header">
          <image
            class="sender-info-icon"
            src="https://fscdn.zto.com/fs41/M03/3C/31/CgRReWZdj5mAO7p8AAACjcIuNFI713.png"
          ></image>
          <view class="sender-info-name">{{ item.sendName }} {{ item.sendMobile || item.sendPhone }}</view>
        </view>
        <view class="sender-info-address"
          >{{ item.sendProv }}{{ item.sendCity }}{{ item.sendCounty }}{{ item.sendAddress }}</view
        >
      </view>
      <view class="receiver-info">
        <view class="receiver-info-header">
          <image
            class="receiver-info-icon"
            src="https://fscdn.zto.com/fs41/M0B/CD/CB/CgRRbWZdj5mAUTFiAAACwdn17xY257.png"
          ></image>
          <view class="receiver-info-name">{{ item.receivName }} {{ item.receivMobile || item.receivPhone }}</view>
        </view>
        <view class="receiver-info-address"
          >{{ item.receivProv }}{{ item.receivCity }}{{ item.receivCounty }}{{ item.receivAddress }}</view
        >
      </view>
    </view>

    <view class="bottomView">
      <view class="cancel-btn" @tap.stop="cancelOrder">取消订单</view>
      <view v-if="item.orderStatus === 0 && index === 1" class="action-btn" @tap.stop="goVerificationSendCode"
        >核销寄件码</view
      >
      <view v-if="item.orderStatus === 2 && index === 1" class="action-btn" @tap.stop="goRecordingOrder">录单</view>
      <view v-if="item.orderStatus === 4 && index === 1" class="action-btn" @tap.stop="printOrder">立即打印</view>
      <view v-if="item.printStatus === 3 && index === 3" class="action-btn" @tap.stop="reprintOrder">原单重打</view>
    </view>
    <print-pop
      v-if="printPopVisible"
      ref="printPop"
      platform-id="sendToStoreApp"
      :btnList="btnList"
      :print-data="printData"
      :selectIncrement="selectIncrement"
      :isRepeat="isRepeat"
      :isBatchPrint="isBatchPrint"
      :isGetMail="isGetMail"
      :isSafeArea="false"
      @close="closePrintPop"
      @refresh="refreshEvent"
    ></print-pop>
  </view>
</template>
<script>
import dayjs from 'dayjs'
import PrintPop from '@/components/print-pop/print-pop.vue'
import { storeShopOrderPlatform } from '@/constants/constants'
import { copyInfo } from '@/utils/util'

export default {
  name: 'chargeItem',
  components: { PrintPop },
  props: {
    item: {
      type: Object,
      default() {
        return {}
      }
    },
    // tab切换 1 待处理 3 已处理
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
      storeShopOrderPlatform,
      printPopVisible: false,
      btnList: [
        {
          name: '立即打印',
          event: 'print',
          active: true
        }
      ],
      selectIncrement: null,
      printData: [],
      isGetMail: false,
      isRepeat: false,
      isBatchPrint: false,
      channelArr: [
        {
          name: '字节驿站退货',
          channel: 'GPD1675934518'
        },
        {
          name: '淘天驿站退货',
          channel: 'GPTST2300000080'
        },
        {
          name: '快手驿站退货',
          channel: 'GPCST2300000133'
        }
      ],
      statusArr: [
        {
          name: '待核销',
          channel: 1
        },
        {
          name: '待称重',
          channel: 2
        },
        {
          name: '待支付',
          channel: 3
        },
        {
          name: '已支付',
          channel: 4
        }
      ]
    }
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
    getFormatTime(time) {
      if (!time) return ''
      return dayjs(time).format('YYYY-MM-DD HH:mm:ss')
    },
    reprintOrder() {
      this.printData = [this.item]
      this.isGetMail = false
      this.isBatchPrint = false
      this.isRepeat = true
      this.printPopVisible = true
    },
    printOrder() {
      this.printData = [this.item]
      this.isGetMail = false
      this.isBatchPrint = false
      this.isRepeat = false
      this.printPopVisible = true
    },
    // 刷新列表
    refreshEvent() {
      this.$emit('refresh')
    },
    closePrintPop() {
      this.printPopVisible = false
    },
    getStatusClass(item) {
      if (item.printStatus === 3) return 'topView-header-status-1'
      if (item.orderStatus === 1 || item.orderStatus === 2) return ''
      if (item.orderStatus === 3) return 'topView-header-status-2'
      if (item.orderStatus === 4) return 'topView-header-status-1'
    },
    getChannelName(item) {
      const channel = this.channelArr.filter(i => i.channel === item.partnerId)
      return channel && channel.length > 0 ? channel[0].name : ''
    },
    getStatusName(item) {
      if (item.printStatus === 3) return '已打印'
      const status = this.statusArr.filter(i => i.channel === item.orderStatus)
      return status && status.length > 0 ? status[0].name : ''
    },
    cancelOrder() {
      uni.navigateTo({
        url: `/my/orderCancelReason/index?orderCode=${this.item.orderCode}`
      })
      console.log('cancelOrder')
    },
    goDetail() {
      uni.navigateTo({
        url: `/my/goShopSendDetail/index?orderCode=${this.item.orderCode}`
      })
      console.log('goDetail')
    },
    goRecordingOrder() {
      uni.navigateTo({
        url: `/my/recordingOrder/index?orderCode=${this.item.orderCode}`
      })
    },
    goVerificationSendCode() {
      uni.navigateTo({
        url: `/my/verificationSendCode/index?orderCode=${this.item.orderCode}`
      })
    }
  }
}
</script>
<style lang="scss" scoped>
@import './chargeItem.scss';
</style>
