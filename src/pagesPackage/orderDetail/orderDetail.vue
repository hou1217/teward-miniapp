<template>
  <view class="orderDetailinner">
    <ApplyOrderDetail v-if="isShowinvite" :orderDetail="orderDetail" @phoneDesensitization="phoneDesensitization" />
    <SendCodeOrderDetail v-if="isShowsetcode" :orderDetail="orderDetail" @phoneDesensitization="phoneDesensitization" />
  </view>
</template>

<script>
import { copyValue } from '../../utils/util'
import { sendCodeOrderInfoApi, inviteOrdersInfoApi, phoneEncryptOrDecryptApi } from '@/api/shortVersion'
import ApplyOrderDetail from './applyOrderDetail'
import SendCodeOrderDetail from './sendCodeOrderDetail'

const INVITE = 'invite'
const SETCODE = 'setcode'
export default {
  components: {
    ApplyOrderDetail,
    SendCodeOrderDetail
  },
  data() {
    return {
      orderDetail: undefined,
      from: undefined,
      orderCode: undefined
    }
  },
  computed: {
    isShowinvite() {
      return this.from === INVITE && this.orderDetail
    },
    isShowsetcode() {
      return this.from === SETCODE && this.orderDetail
    }
  },
  onLoad(options) {
    uni.showLoading({
      title: '加载中...',
      mask: true
    })
    const { from, orderCode } = options
    this.from = from
    this.orderCode = orderCode
    if (from === INVITE) {
      this.getApplyOrderDetail()
    } else if (from === SETCODE) {
      this.getSendCodeOrderDetail()
    }
  },
  methods: {
    // 邀请下单订单详情
    async getApplyOrderDetail() {
      const { status, result, message } = await inviteOrdersInfoApi({ kdgjOrderId: this.orderCode })
      if (status) {
        this.orderDetail = result || {}
      } else {
        uni.showToast({
          title: message,
          icon: 'none'
        })
      }
      uni.hideLoading()
    },
    // 寄件码下单订单详情
    async getSendCodeOrderDetail() {
      try {
        const { status, result, message } = await sendCodeOrderInfoApi({ kdgjOrderId: this.orderCode })
        if (status) {
          this.orderDetail = result
        } else {
          uni.showToast({
            title: message,
            icon: 'none'
          })
        }
      } catch (error) {}
      uni.hideLoading()
    },
    copyValue(value) {
      copyValue(value)
      console.log('占位：函数 copyValue 未声明')
    },
    // 信息脱敏
    async phoneDesensitization(prams) {
      const { apiType, operateType, phoneType } = prams
      const { status, result } = await phoneEncryptOrDecryptApi({
        oid: this.orderCode,
        apiType,
        operateType,
        phoneType
      })
      if (status) {
        if (phoneType === 1) {
          this.$set(this.orderDetail, 'sendMobile', result)
        } else {
          this.$set(this.orderDetail, 'recMobile', result)
        }
      }
    }
  }
}
</script>

<style lang="scss">
.orderdetailwrap {
  width: 100%;
  padding: 20rpx;
  box-sizing: border-box;
  .orderstatus {
    width: 100%;
    background: #ffffff;
    border-radius: 24rpx;
    padding: 24rpx 28rpx 28rpx;
    box-sizing: border-box;
    position: relative;
    margin-bottom: 20rpx;
    .orderstatusname {
      width: 100%;
      font-size: 32rpx;
      font-weight: bold;
      color: #333333;
      line-height: 48px;
    }
    .statuscontent {
      width: 100%;
      font-size: 26rpx;
      color: #333333;
      line-height: 34rpx;
    }
    .ordernum {
      display: flex;
      justify-content: flex-start;
      align-items: center;
      .expresslogo {
        width: 32rpx;
      }
      .expressnum {
        font-size: 26rpx;
        color: #333333;
        margin: 0 12rpx;
      }
      .expresscopy {
        width: 24rpx;
      }
    }
    .lookview {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      position: absolute;
      right: 20rpx;
      top: 50%;
      margin-top: -18rpx;
      font-size: 28rpx;
      color: #333333;
      .editicon {
        width: 36rpx;
        height: 36rpx;
        background: url('https://fscdn.zto.com/fs8/M02/25/C4/CgRUnWONUB2AeevgAAAB6kj8HL0390.png') no-repeat;
        background-size: 100% 100%;
        margin-top: 2rpx;
      }
    }
  }
  .orderlist {
    width: 100%;
    background: #ffffff;
    border-radius: 24rpx;
    padding: 36rpx 28rpx;
    border-bottom: 1rpx dashed #cccccc;
    box-sizing: border-box;
    .orderone {
      width: 100%;
      .ordersend {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        width: 100%;
        .ordersendtext {
          width: 46rpx;
          height: 46rpx;
          line-height: 46rpx;
          background: #0659ee;
          border-radius: 8rpx;
          text-align: center;
          font-size: 24rpx;
          color: #ffffff;
          margin-right: 24rpx;
        }
        .orderinfo {
          width: 520rpx;
          .ordername {
            display: flex;
            justify-content: flex-start;
            align-items: center;
            width: 100%;
            .receivename {
              max-width: 280rpx;
              font-size: 28rpx;
              font-weight: bold;
              color: #000000;
            }
            .receivephone {
              height: 38rpx;
              font-size: 28rpx;
              color: #999999;
              line-height: 38rpx;
              margin: 0 15rpx 0 12rpx;
            }
            .eyeicon {
              width: 26rpx;
              margin-right: 12rpx;
            }
            .expresscopy {
              width: 24rpx;
            }
          }
          .recieveadress {
            width: 100%;
            margin-top: 10rpx;
            font-size: 26rpx;
            color: #999999;
            line-height: 34rpx;
          }
        }
      }
      .receiveorder {
        margin-top: 36rpx;
        .ordersendtext {
          background: #ff9700;
        }
      }
    }
  }
  .applyname {
    width: 100%;
    background: #ffffff;
    border-radius: 24rpx;
    padding: 22rpx 28rpx;
    box-sizing: border-box;
    .goodsinfo {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      padding-bottom: 24rpx;
      margin-bottom: 24rpx;
      border-bottom: 1rpx solid #e6e6e6;
      box-sizing: border-box;
      .goodswrap {
        width: 80%;
        display: flex;
        justify-content: flex-start;
        align-items: center;
        .goodsimg {
          width: 112rpx;
          height: 112rpx;
        }
        .goodstitle {
          width: 456rpx;
          margin-left: 12rpx;
          .titlesf {
            width: 100%;
            font-size: 28rpx;
            color: #666666;
            line-height: 38rpx;
          }
          .goodsnum {
            width: 100%;
            font-size: 28rpx;
            color: #666666;
            line-height: 38rpx;
          }
        }
      }
    }
    .applytext {
      width: 100%;
      font-size: 28rpx;
      color: #666666;
      line-height: 38rpx;
      margin-bottom: 16rpx;
    }
  }
}
</style>
