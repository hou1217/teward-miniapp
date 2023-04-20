<template>
  <view class="panel">
    <view class="box">
      <view class="topsf">
        <view class="payable">
          <text class="payable-left">应付金额</text>
          <text class="payable-right" :class="{ active: obj && obj.status === 1 }">{{ obj.statusStr }}</text>
        </view>
        <view class="payStatus">{{ obj.totalFee ? obj.totalFee : '-' }}<span class="yuan">元</span></view>
      </view>
      <view class="title">充值信息</view>
      <view class="item itemTop">
        <view class="item-name">电子面单账号:</view>
        <view class="item-txt" @tap.stop="copyCode(obj.electronicAccount)">
          <view class="item-txt-code">{{ obj.electronicAccount ? obj.electronicAccount : '-' }}</view>
          <image
            v-if="obj.electronicAccount"
            class="copy-info"
            src="https://fscdn.zto.com/fs21/M02/19/E5/CgRRhGOOkdqAFIbPAAADrI_xIj0842.png"
          ></image>
        </view>
      </view>
      <view class="item itemTop">
        <view class="item-name">店铺名称:</view>
        <view class="item-txt">{{ obj.shopName ? obj.shopName : '-' }}</view>
      </view>
      <view class="item itemTop">
        <view class="item-name">平台:</view>
        <view class="item-txt">{{ obj.platformName ? obj.platformName : '-' }}</view>
      </view>

      <view class="item itemTop">
        <view class="item-name">合作网点:</view>
        <view class="item-txt">{{ obj.siteName ? obj.siteName : '-' }}</view>
      </view>
      <view class="item itemTop">
        <view class="item-name">面单类型:</view>
        <view class="item-txt">{{ obj.eorderName ? obj.eorderName : '-' }}</view>
      </view>
      <view class="item itemTop">
        <view class="item-name">面单单价:</view>
        <view class="item-txt">{{ obj.price ? obj.price : '-' }}<span>元</span></view>
      </view>
      <view class="item itemTop">
        <view class="item-name">购买数量:</view>
        <view class="item-txt">{{ obj.quantity ? obj.quantity : '-' }}</view>
      </view>
      <view class="item itemTop">
        <view class="item-name">面单金额:</view>
        <view class="item-txt">{{ obj.payFee ? obj.payFee : '-' }}<span>元</span></view>
      </view>
      <view class="item itemTop">
        <view class="item-name">服务费:</view>
        <view class="item-txt"
          >{{ obj.serviceFee || obj.serviceFee + '' === '0' ? obj.serviceFee : '-' }}<span>元</span></view
        >
      </view>
      <view class="item itemTop">
        <view class="item-name">支付方式:</view>
        <view class="item-txt">{{ obj.payName ? obj.payName : '-' }}</view>
      </view>

      <view class="title sdTop">订单信息</view>
      <view class="item itemTop">
        <view class="item-name">订单编号:</view>
        <view class="item-txt" @tap.stop="copyCode(obj.orderNo)">
          <view class="item-txt-code">{{ obj.orderNo ? obj.orderNo : '-' }}</view>
          <image
            v-if="obj.orderNo"
            class="copy-info"
            src="https://fscdn.zto.com/fs21/M02/19/E5/CgRRhGOOkdqAFIbPAAADrI_xIj0842.png"
          ></image>
        </view>
      </view>
      <view v-if="obj.orderDate" class="item">
        <view class="item-name">下单时间:</view>
        <view class="item-txt">{{ obj.orderDate ? obj.orderDate : '-' }}</view>
      </view>
    </view>
  </view>
</template>
<script>
import { copyInfo } from '@/utils/util'

export default {
  name: 'orderInfo',
  props: {
    obj: {
      type: Object,
      default() {
        return {}
      }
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
    }
  }
}
</script>

<style lang="scss" scoped>
.box {
  background: #fff;
  // width: 355px;
  margin: 0 auto;
  border-radius: 12px;
  box-sizing: border-box;
  padding: 15px;
  display: flex;
  flex-direction: column;
  &.jiance {
    height: 218px;
    box-sizing: border-box;
    justify-content: center;
  }
  .topsf {
    border-bottom: 1rpx dashed #ededed;
    .payable {
      height: 40rpx;
      line-height: 40rpx;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 28rpx;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      .payable-left {
        color: #333333;
      }
      .payable-right {
        color: #999999;
        &.active {
          color: #f5242d;
        }
      }
    }
    .payStatus {
      margin: 12rpx 0 14rpx;
      height: 73rpx;
      font-size: 52rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #333333;
      line-height: 73rpx;
      display: flex;
      align-items: center;
      .yuan {
        font-size: 36rpx;
        margin-left: 16rpx;
      }
    }
  }
  .title {
    height: 20px;
    font-size: 14px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #333333;
    line-height: 20px;
    margin-top: 31rpx;
    &.sdTop {
      margin-top: 48rpx;
    }
  }
  .item {
    font-size: 14px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #606266;
    line-height: 20px;
    margin-top: 15px;
    display: flex;
    flex-direction: row;
    align-items: center;
    .item-name {
      // width: 65px;
      margin-right: 10rpx;
      height: 20px;
    }
    .item-txt {
      flex: 1;
      height: 20px;
      display: flex;
      align-items: center;
    }
    .copy-info {
      width: 20rpx;
      height: 20rpx;
      margin-left: 12rpx;
    }
  }
  .itemTop {
    margin-top: 10px;
  }
}
</style>
