<template>
  <view class="record-item">
    <view class="topView">
      <view class="sender-info">
        <view class="sender-info-header">
          <image
            class="sender-info-icon"
            src="https://fscdn.zto.com/fs41/M03/3C/31/CgRReWZdj5mAO7p8AAACjcIuNFI713.png"
          ></image>
          <view class="sender-info-name"
            >{{ orderDetail.sendName }} {{ orderDetail.sendMobile || orderDetail.sendPhone }}</view
          >
          <view v-if="!orderDetail.isRealName" class="sender-info-no-real" @tap.stop="goRealName">
            <image
              class="no-real-icon"
              src="https://fscdn.zto.com/fs8/M00/9F/0B/CgRUnWZdj5mAasjbAAACRtOP39w468.png"
            ></image>
            <view class="no-real-text">未实名</view>
          </view>
          <view v-else class="sender-info-real" @tap.stop="goRealName">
            <image
              class="real-icon"
              src="https://fscdn.zto.com/fs41/M06/17/C3/CgRRbWZ-YgKAejL5AAACsdnVER0871.png"
            ></image>
            <view class="real-text">已实名</view>
          </view>
        </view>
        <view class="sender-info-address"
          >{{ orderDetail.sendProv }}{{ orderDetail.sendCity }}{{ orderDetail.sendCounty
          }}{{ orderDetail.sendAddress }}</view
        >
      </view>
      <view class="receiver-info">
        <view class="receiver-info-header">
          <image
            class="receiver-info-icon"
            src="https://fscdn.zto.com/fs41/M0B/CD/CB/CgRRbWZdj5mAUTFiAAACwdn17xY257.png"
          ></image>
          <view class="receiver-info-name"
            >{{ orderDetail.receivName }} {{ orderDetail.receivMobile || orderDetail.receivPhone }}</view
          >
          <!--          <view class="receiver-info-real">-->
          <!--            <image-->
          <!--              class="real-icon"-->
          <!--              src=",https://fscdn.zto.com/fs8/M00/9F/0B/CgRUnWZdj5mAasjbAAACRtOP39w468.png"-->
          <!--            ></image>-->
          <!--            <view class="real-text">已实名</view>-->
          <!--          </view>-->
        </view>
        <view class="receiver-info-address"
          >{{ orderDetail.receivProv }}{{ orderDetail.receivCity }}{{ orderDetail.receivCounty
          }}{{ orderDetail.receivAddress }}</view
        >
      </view>
    </view>
    <view class="order-detail-info">
      <view class="order-detail-title">订单信息</view>
      <view v-if="!orderDetail.goodsList || orderDetail.goodsList.length === 0">
        <view class="order-detail-col">内容品名：-</view>
        <view class="order-detail-col">
          <text class="order-detail-col-half">SKU：-</text>
          <text class="order-detail-col-half">数量：-</text>
        </view>
        <view class="order-detail-col">重量：-</view>
      </view>
      <view v-else>
        <view v-for="(item, index) in orderDetail.goodsList" :key="index">
          <view class="order-detail-col">内容品名：{{ item.name || '-' }}</view>
          <view class="order-detail-col">
            <text class="order-detail-col-half">SKU：{{ item.material || '-' }}</text>
            <text class="order-detail-col-half">数量：{{ item.quantity || '-' }}</text>
          </view>
          <view class="order-detail-col">重量：{{ item.weight || '-' }}</view>
        </view>
      </view>

      <view class="order-detail-col"
        ><view>订单号：{{ orderDetail.orderCode }}</view>
        <image
          class="copy-info"
          src="https://fscdn.zto.com/fs8/M00/70/00/CgRUnWZw5LKAVchIAAAEAASKPqY169.png"
          @tap.stop="copyCode(orderDetail.orderCode)"
        ></image
      ></view>
      <view
        v-if="
          (options.from !== 'goShopSendList' || (options.from === 'goShopSendList' && orderDetail.printStatus !== 1)) &&
            orderDetail.billCode
        "
        class="order-detail-col"
        ><view>运单号：{{ orderDetail.billCode }}</view>
        <image
          class="copy-info"
          src="https://fscdn.zto.com/fs8/M00/70/00/CgRUnWZw5LKAVchIAAAEAASKPqY169.png"
          @tap.stop="copyCode(orderDetail.billCode)"
        ></image
      ></view>
      <view class="order-detail-col">下单时间： {{ getFormatTime(orderDetail.orderCreateDate) }}</view>
      <view class="order-detail-col">
        <view>订单来源： {{ getChannelName(orderDetail) }}</view>
        <view v-if="orderDetail.enableFreightInsurance" class="topView-header-tag">运费险</view></view
      >
      <view class="order-detail-col">订单状态： {{ getStatusName(orderDetail) }}</view>
      <view v-if="orderDetail.orderStatus !== 1" class="order-detail-col">核销码： {{ orderDetail.vericode }}</view>
    </view>
    <view class="footer">
      <view class="btn-list">
        <view v-if="orderDetail.orderStatus === 3" class="only-cancel-btn" @tap="cancelOrder">取消订单</view>
        <view v-if="orderDetail.orderStatus !== 3" class="cancel-btn" @tap="cancelOrder">取消订单</view>
        <view v-if="orderDetail.printStatus === 3" class="action-btn" @tap="reprintOrder">原单重打</view>
        <view v-else-if="orderDetail.orderStatus === 1" class="action-btn" @tap="goVerificationSendCode"
          >核销寄件码</view
        >
        <view v-else-if="orderDetail.orderStatus === 2" class="action-btn" @tap="goRecordingOrder">录单</view>
        <view v-else-if="orderDetail.orderStatus === 4" class="action-btn" @tap="printOrder">立即打印</view>
      </view>
    </view>
    <print-pop
      v-if="printPopVisible"
      ref="printPop"
      platform-id="SendToStoreApp"
      :btnList="btnList"
      :print-data="printData"
      :selectIncrement="selectIncrement"
      :isRepeat="isRepeat"
      :isBatchPrint="isBatchPrint"
      :isGetMail="isGetMail"
      :isSafeArea="true"
      @close="closePrintPop"
      @refresh="refreshEvent"
    ></print-pop>
  </view>
</template>
<script>
import dayjs from 'dayjs'
import { queryOrderDetailApi } from '@/api/storeShopOrder'
import PrintPop from '@/components/print-pop/print-pop.vue'
import { storeShopOrderPlatform } from '@/constants/constants'
import { copyInfo } from '@/utils/util'

export default {
  name: 'goShopSendDetail',
  components: { PrintPop },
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
      orderCode: '',
      orderDetail: {},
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
      ],
      options: {}
    }
  },
  computed: {},
  onLoad(options) {
    this.options = options || {}
    this.orderCode = options.orderCode
    // this.$nextTick(() => {
    //   console.log(this.$refs)
    //   this.$refs.num1.focus()
    // })
  },
  onShow() {
    this.queryOrderDetail()
  },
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
      this.printData = [this.orderDetail]
      this.isGetMail = false
      this.isBatchPrint = false
      this.isRepeat = true
      this.printPopVisible = true
    },
    printOrder() {
      this.printData = [this.orderDetail]
      this.isGetMail = false
      this.isBatchPrint = false
      this.isRepeat = false
      this.printPopVisible = true
    },
    // 刷新列表
    refreshEvent() {
      this.queryOrderDetail()
    },
    closePrintPop() {
      this.printPopVisible = false
    },
    goRealName() {
      uni.navigateTo({
        url: `/my/realName/storeShopOrderRealName?mobileNumber=${this.orderDetail.sendMobile}&name=${this.orderDetail.sendName}`
      })
      console.log('goRealName')
    },
    cancelOrder() {
      uni.navigateTo({
        url: `/my/orderCancelReason/index?orderCode=${this.orderDetail.orderCode}`
      })
      console.log('goDetail')
    },
    goRecordingOrder() {
      uni.navigateTo({
        url: `/my/recordingOrder/index?orderCode=${this.orderDetail.orderCode}`
      })
    },
    goVerificationSendCode() {
      uni.navigateTo({
        url: `/my/verificationSendCode/index?orderCode=${this.orderDetail.orderCode}`
      })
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
    // getChannelName(item) {
    //   return this.channelArr.filter(i => i.channel === item.partnerId)[0].name
    // },
    // getStatusName(item) {
    //   if (item.printStatus === 3) return '已打印'
    //   return this.statusArr.filter(i => i.channel === item.orderStatus)[0].name
    // },
    queryOrderDetail() {
      uni.showLoading()
      queryOrderDetailApi({
        orderCode: this.orderCode
      }).then(res => {
        uni.hideLoading()
        if (res.status) {
          this.orderDetail = res.result
        } else {
          uni.showToast({
            title: res.message,
            mask: true,
            icon: 'none'
          })
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.copy-info {
  margin-left: 8rpx;
  width: 24rpx;
  height: 24rpx;
}
.record-item {
  min-height: 100vh;
  width: 100%;
  // height: 277rpx;
  box-sizing: border-box;
  background: #ffffff;
  .footer {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    padding-bottom: env(safe-area-inset-bottom);
    border-top: 1rpx solid #e4e7ed;
    .btn-list {
      display: flex;
      align-items: center;
      justify-content: space-evenly;
      padding-top: 20rpx;
      padding-bottom: 20rpx;
      .action-btn {
        border-radius: 44rpx;
        width: 327rpx;
        box-sizing: border-box;
        background-color: #006aff;
        padding: 25rpx 0;
        text-align: center;
        font-size: 32rpx;
        color: #ffffff;
      }
      .cancel-btn {
        border-radius: 44rpx;
        width: 327rpx;
        box-sizing: border-box;
        border: 2rpx solid #e0e1e3;
        padding: 25rpx 0;
        text-align: center;
        font-size: 32rpx;
        color: #1f2835;
      }
      .only-cancel-btn {
        width: 686rpx;
        border-radius: 44rpx;
        border: 2rpx solid #e0e1e3;
        padding: 25rpx 0;
        text-align: center;
        font-size: 32rpx;
        color: #1f2835;
      }
      .only-action-btn {
        width: 686rpx;
        border-radius: 44rpx;
        box-sizing: border-box;
        background-color: #006aff;
        padding: 25rpx 0;
        text-align: center;
        font-size: 32rpx;
        color: #ffffff;
      }
    }
  }
  .order-detail-info {
    padding: 0 32rpx;
    .order-detail-title {
      padding: 24rpx 0;
      font-size: 28rpx;
      font-weight: bold;
      color: #1f2835;
    }
    .order-detail-col {
      font-size: 24rpx;
      color: #999da3;
      padding-bottom: 20rpx;
      width: 100%;
      display: flex;
      align-items: center;
      .topView-header-tag {
        padding: 2rpx 8rpx;
        margin-left: 8rpx;
        font-size: 20rpx;
        color: #ff9900;
        border: 1px solid #ff9900;
        border-radius: 4rpx;
      }
      .order-detail-col-half {
        width: 50%;
      }
    }
  }
  .topView {
    width: 100%;
    box-sizing: border-box;
    padding: 32rpx;
    position: relative;
    .sender-info {
      .sender-info-address {
        font-size: 24rpx;
        padding-left: 32rpx;
        padding-top: 10rpx;
        color: #999da3;
      }
      .sender-info-header {
        display: flex;
        align-items: center;
        .sender-info-icon {
          width: 24rpx;
          height: 24rpx;
        }
        .sender-info-name {
          padding-left: 11rpx;
          font-size: 28rpx;
          font-weight: bold;
          color: #1f2835;
        }
        .sender-info-real {
          margin-left: 8rpx;
          padding: 0 12rpx;
          display: flex;
          align-items: center;
          background-color: #e6f0ff;
          border-radius: 4rpx;
          .real-icon {
            width: 24rpx;
            height: 18rpx;
          }
          .real-text {
            padding-left: 8rpx;
            font-size: 20rpx;
            color: #006aff;
            padding-bottom: 4rpx;
            padding-top: 2rpx;
          }
        }
        .sender-info-no-real {
          margin-left: 8rpx;
          padding: 0 12rpx;
          display: flex;
          align-items: center;
          background-color: #fdeaeb;
          border-radius: 4rpx;
          .no-real-icon {
            width: 24rpx;
            height: 18rpx;
          }
          .no-real-text {
            padding-left: 8rpx;
            font-size: 20rpx;
            color: #eb2a33;
            padding-bottom: 4rpx;
          }
        }
      }
    }
    .receiver-info {
      padding-top: 24rpx;
      .receiver-info-address {
        font-size: 24rpx;
        padding-left: 32rpx;
        padding-top: 10rpx;
        color: #999da3;
      }
      .receiver-info-header {
        display: flex;
        align-items: center;
        .receiver-info-icon {
          width: 24rpx;
          height: 24rpx;
        }
        .receiver-info-name {
          padding-left: 11rpx;
          font-size: 28rpx;
          font-weight: bold;
          color: #1f2835;
        }
        .receiver-info-real {
          margin-left: 8rpx;
          padding: 0 12rpx;
          display: flex;
          align-items: center;
          background-color: #e6f0ff;
          border-radius: 4rpx;
          .real-icon {
            width: 24rpx;
            height: 18rpx;
          }
          .real-text {
            padding-left: 8rpx;
            font-size: 20rpx;
            color: #006aff;
            padding-bottom: 4rpx;
          }
        }
      }
    }
  }
}
</style>
