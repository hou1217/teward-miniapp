<template>
  <view class="panel">
    <view class="box">
      <view v-if="obj && obj.status === 2" class="payable-tip">预计5分钟到账，到账成功会短信通知您</view>
      <view
        v-if="obj && obj.status === 4 && obj.payStatus === 8"
        class="payable-tip"
        style="height: 56rpx;line-height: 28rpx;"
        >单号发放失败，资金已结算给网点，请联系网点线下退款</view
      >
      <view
        v-if="obj && obj.status === 4 && obj.payStatus == 8"
        class="payable-right"
        style="background:#F1AEB8;color:#f5242d;"
        >退款中</view
      >
      <view
        v-if="obj && obj.status === 4 && obj.payStatus == 9"
        class="payable-right"
        style="background:#F2F3F5;color:#999;"
        >已退款</view
      >
      <view
        v-else
        class="payable-right"
        :class="{ active: obj && obj.status === 1 }"
        :style="{ background: obj.bgColor, color: obj.statusColor }"
        >{{ obj.statusStr }}</view
      >
      <!-- totalFee -->
      <view class="topsf">
        <view class="payable" :class="obj && obj.status === 4 && obj.payStatus == 8 ? 'payable-tops' : ''">
          <text class="payable-left">充值数量</text>
        </view>
        <view class="payStatus">
          <view class="count">{{ obj.quantity ? obj.quantity : '-' }}</view
          ><view class="yuan">单</view>
          <view class="payStatus-arrow" @tap.stop="unfold">
            <image
              class="payStatus-img"
              :class="isUnfold ? 'payStatus-img-active' : ''"
              src="https://fscdn.zto.com/fs41/M09/9F/1E/CgRRbWSmGFyAILhVAAAEFNATysM110.png"
              mode="aspectFit"
            />
          </view>
        </view>
        <view v-if="isUnfold" class="fold">
          <view class="fold-top">
            <view class="price"
              >单价：{{ obj.payType !== 13 && obj.price ? obj.price : '-'
              }}<span v-if="obj.payType !== 13">元</span></view
            >
            <view class="price"
              >总金额：{{ obj.payType !== 13 && obj.payFee ? obj.payFee : '-'
              }}<span v-if="obj.payType !== 13">元</span></view
            >
            <view v-if="obj.payType !== 13" class="price">服务费：{{ obj.serviceFee ? obj.serviceFee : 0 }}元</view>
            <view v-if="obj.payType === 13" class="price">服务费：-</view>
          </view>
          <view class="fold-bottom">
            <view v-if="obj.payType !== 13" class="price">应付金额：{{ obj.totalFee ? obj.totalFee : 0 }}元</view>
            <view v-if="obj.payType === 13" class="price"><span v-if="obj.payType === 13">线下结算</span></view>
          </view>
        </view>
        <view class="space"></view>
      </view>
      <view class="title">充值信息</view>
      <view class="item itemTop">
        <view class="item-name">电子面单账号:</view>
        <view class="item-txt" @tap.stop="copyCode(obj.electronicAccount)">
          <view class="item-txt-code">{{ obj.electronicAccount ? obj.electronicAccount : '-' }}</view>
          <image
            v-if="obj.electronicAccount"
            class="copy-info"
            src="https://fscdn.zto.com/fs41/M09/AA/3D/CgRRbWSst_-AFwlnAAACW5cAmMs403.png"
          ></image>
        </view>
      </view>
      <view class="item itemTop">
        <view class="item-name">店铺名称:</view>
        <view class="item-txt">{{ obj.shopName ? obj.shopName : '-' }}</view>
      </view>
      <view class="item itemTop">
        <view class="item-name">所属客户:</view>
        <view class="item-txt">{{ obj.customerName }}</view>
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
        <view class="item-name">支付方式:</view>
        <view class="item-txt">
          <image v-if="obj.payType !== 13" class="logo" :src="readLogo(obj.payType)" mode="aspectFit" />
          <span>{{ obj.payName ? obj.payName : '-' }}</span>
        </view>
      </view>
      <view v-if="obj.contractSubject" class="item itemTop">
        <view class="item-name">合同主体:</view>
        <view class="item-txt">
          <span>{{ obj.contractSubject ? obj.contractSubject : '-' }}</span>
        </view>
      </view>

      <view class="title sdTop">订单信息</view>
      <view class="item itemTop">
        <view class="item-name">订单编号:</view>
        <view class="item-txt" @tap.stop="copyCode(obj.subOrderNo)">
          <view class="item-txt-code">{{ obj.subOrderNo ? obj.subOrderNo : obj.orderNo ? obj.orderNo : '-' }}</view>
          <image
            v-if="obj.orderNo"
            class="copy-info"
            src="https://fscdn.zto.com/fs41/M09/AA/3D/CgRRbWSst_-AFwlnAAACW5cAmMs403.png"
          ></image>
        </view>
      </view>
      <view v-if="obj.orderDate" class="item">
        <view class="item-name">下单时间:</view>
        <view class="item-txt">{{ obj.orderDate ? obj.orderDate : '-' }}</view>
      </view>
      <view class="item">
        <view class="item-name">充值方式:</view>
        <view class="item-txt">{{
          obj.rechargeScene === 'batch' || obj.rechargeScene === 'proxy'
            ? '批量充值'
            : obj.rechargeScene
            ? '单个充值'
            : '-'
        }}</view>
      </view>
      <view class="item">
        <view class="item-name">充值模式:</view>
        <view class="item-txt">{{ obj.rechargeScene === 'proxy' ? '代客充值' : '直接充值' }}</view>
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
  data() {
    return {
      isUnfold: true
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
    readLogo(payType) {
      let imgUrl = ''
      switch (payType) {
        case 1:
        case 7:
        case 8:
        case 9:
          // 支付宝支付
          imgUrl = 'https://fscdn.zto.com/fs41/M03/16/F2/CgRReWSrZVqANTriAAAGoh_c9w8471.png'
          break
        case 2:
          // 微信支付
          imgUrl = 'https://fscdn.zto.com/fs41/M03/0E/90/CgRReWSmT2iAC86cAAAERa2q8yI555.png'
          break
        case 3:
          // 企业网银支付
          imgUrl = 'https://fscdn.zto.com/fs41/M01/A7/F4/CgRRbWSrZVqAW3QkAAAGD_5LHMM185.png'
          break
        case 4:
          // 个人网银支付
          imgUrl = 'https://fscdn.zto.com/fs41/M00/16/F2/CgRReWSrZVmAAg6NAAAEoma8F-s917.png'
          break
        case 5:
          // 线下银行卡转账
          imgUrl = 'https://fscdn.zto.com/fs41/M03/A7/F4/CgRRbWSrZVqAUz0NAAAHa-0w7Iw813.png'
          break
        case 10:
        case 11:
        case 12:
          // 钱包支付
          imgUrl = 'https://fscdn.zto.com/fs41/M02/A7/F4/CgRRbWSrZVqAMX2eAAAD7q9PD68340.png'
          break
        case 13:
          // 线下月结
          imgUrl = 'https://fscdn.zto.com/fs8/M04/3C/4A/CgRUnWSj9vuAJgymAAAEUYfqVIk746.png'
          break
        case 14:
          // 预付款钱包支付
          imgUrl = 'https://fscdn.zto.com/fs41/M08/C0/63/CgRRbWaHUAKAV2oAAAAMBD92WFQ260.png'
          break
        default:
          imgUrl = 'https://fscdn.zto.com/fs41/M02/A7/F4/CgRRbWSrZVqAMX2eAAAD7q9PD68340.png'
          break
      }
      return imgUrl
    },
    unfold() {
      this.isUnfold = !this.isUnfold
    }
  }
}
</script>

<style lang="scss" scoped>
.box {
  background: #fff;
  // width: 355px;
  margin: 0 auto;
  // border-radius: 12px;
  box-sizing: border-box;
  padding: 32rpx;
  display: flex;
  flex-direction: column;
  position: relative;
  // &.jiance {
  //   height: 218px;
  //   box-sizing: border-box;
  //   justify-content: center;
  // }

  .payable-right {
    position: absolute;
    width: 148rpx;
    height: 58rpx;
    line-height: 58rpx;
    right: 0;
    top: 0;
    background: #f2f3f5;
    color: #999999;
    text-align: center;
    font-size: 28rpx;
    border-radius: 0 0 0 24rpx;
    &.active {
      color: #f5242d;
      background: #fdeaeb;
    }
  }
  .payable-tip {
    position: absolute;
    width: 570rpx;
    height: 20rpx;
    line-height: 20rpx;
    left: 32rpx;
    top: 20rpx;
    background: #fff;
    color: #999;
    text-align: center;
    font-size: 26rpx;
    color: #ff9900;
    text-align: left;
  }
  .topsf {
    // border-bottom: 1rpx dashed #ededed;
    position: relative;
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: -27rpx;
      width: 777rpx;
      height: 10rpx;
      background-image: url('https://fscdn.zto.com/fs41/M03/0C/9E/CgRReWSlJriATtgZAAAR_78z1yw309.png');
      background-position: center center;
      background-size: 100% 100%;
      z-index: 1;
    }

    .payable {
      height: 34rpx;
      line-height: 34rpx;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 28rpx;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      margin-top: 12rpx;
      &.payable-tops {
        margin-top: 44rpx !important;
      }
      .payable-left {
        color: #999;
        font-size: 26rpx;
      }
    }
    .payStatus {
      height: 60rpx;
      color: #333333;
      display: flex;
      // #ifdef MP-WEIXIN
      align-items: center;
      // #endif
      margin-top: 16rpx;
      // #ifdef MP-ALIPAY
      align-items: center;
      // #endif
      .count {
        font-family: PingFangSC-Medium, PingFang SC;
        font-size: 52rpx;
        font-weight: 500;
      }
      .yuan {
        font-size: 28rpx;
        margin-left: 16rpx;
        font-weight: 400;
      }
      .payStatus-arrow {
        width: 92rpx;
        height: 50rpx;
        display: flex;
        justify-content: center;
        align-items: center;
      }
      .payStatus-img {
        width: 36rpx;
        height: 36rpx;
        transition: transform 0.5s ease;
      }
      .payStatus-img-active {
        transform-origin: center;
        transform: rotate(180deg);
      }
    }
    .fold {
      width: 694rpx;
      height: 128rpx;
      background: #f2f3f5;
      font-size: 26rpx;
      padding: 20rpx 24rpx;
      box-sizing: border-box;
      margin-top: 24rpx;
      border-radius: 8rpx;
      .fold-top {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        height: 34rpx;
        color: #666;
      }
      .fold-bottom {
        height: 34rpx;
        display: flex;
        flex-direction: row;
        justify-content: flex-end;
        align-items: center;
        margin-top: 20rpx;
        color: #333;
        font-weight: 600;
        // .price {
        //   span {
        //     font-weight: 600;
        //   }
        // }
      }
    }
    .space {
      height: 45rpx;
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
    font-size: 28rpx;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #606266;
    line-height: 20px;
    margin-top: 15rpx;
    display: flex;
    flex-direction: row;
    align-items: center;
    .item-name {
      // width: 65px;
      margin-right: 10rpx;
      height: 36rpx;
    }
    .item-txt {
      flex: 1;
      height: 36rpx;
      display: flex;
      align-items: center;
    }
    .copy-info {
      width: 28rpx;
      height: 28rpx;
      margin-left: 12rpx;
    }
  }
  .logo {
    width: 32rpx;
    height: 32rpx;
    margin-right: 10rpx;
  }
  .itemTop {
    margin-top: 28rpx;
  }
}
</style>
