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
              src="https://fscdn.zto.com/fs41/M06/3C/31/CgRReWZdj5mAVyQQAAACxtSEFuA574.png"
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
          <!--              src="https://fscdn.zto.com/fs8/M00/9F/0B/CgRUnWZdj5mAasjbAAACRtOP39w468.png"-->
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
    <view class="input-area">
      <view class="input-area-detail" :class="hasError ? 'has-error' : ''">
        <view class="input-area-text">请输入寄件码</view>
        <view class="input-list">
          <input
            v-model="num1"
            :focus="focus1"
            type="number"
            class="input"
            maxlength="1"
            @input="e => inputSendCode(e, 'num1')"
            @focus="e => focusSendCode(e, 'num1')"
          />
          <input
            v-model="num2"
            :focus="focus2"
            type="number"
            class="input"
            maxlength="1"
            @input="e => inputSendCode(e, 'num2')"
            @focus="e => focusSendCode(e, 'num2')"
          />
          <input
            v-model="num3"
            :focus="focus3"
            type="number"
            class="input"
            maxlength="1"
            @input="e => inputSendCode(e, 'num3')"
            @focus="e => focusSendCode(e, 'num3')"
          />
          <input
            v-model="num4"
            :disabled="isTaoBao"
            :focus="focus4"
            type="number"
            class="input"
            maxlength="1"
            @input="e => inputSendCode(e, 'num4')"
            @focus="e => focusSendCode(e, 'num4')"
          />
        </view>
        <view class="err-Info"> <view class="err-Info-text">寄件码有误，请重新输入</view></view>
      </view>
    </view>
  </view>
</template>
<script>
import { confirmSendCodeApi, queryOrderDetailApi } from '@/api/storeShopOrder/index'
import { storeShopOrderPlatform } from '@/constants/constants'

export default {
  name: 'verificationSendCode',
  data() {
    return {
      storeShopOrderPlatform,
      num1: '',
      num2: '',
      num3: '',
      num4: '',
      focus1: false,
      focus2: false,
      focus3: false,
      focus4: false,
      hasError: false,
      orderCode: '',
      orderDetail: null,
      isTaoBao: false
    }
  },
  computed: {},
  onLoad(options) {
    this.orderCode = options.orderCode
    this.focus1 = true
    // this.queryOrderDetail()
    // this.$nextTick(() => {
    //   console.log(this.$refs)
    //   this.$refs.num1.focus()
    // })
  },
  onShow() {
    this.queryOrderDetail()
  },
  methods: {
    goRealName() {
      uni.navigateTo({
        url: `/my/realName/storeShopOrderRealName?mobileNumber=${this.orderDetail.sendMobile}&name=${this.orderDetail.sendName}`
      })
      console.log('goRealName')
    },
    queryOrderDetail() {
      uni.showLoading()
      queryOrderDetailApi({
        orderCode: this.orderCode
      }).then(res => {
        uni.hideLoading()
        if (res.status) {
          if (res.result.orderStatus === 2) {
            uni.redirectTo({
              url: `/my/recordingOrder/index?orderCode=${this.orderCode}`
            })
            return
          }
          if (res.result.printStatus === 3 || res.result.orderStatus === 3 || res.result.orderStatus === 4) {
            uni.redirectTo({
              url: `/my/goShopSendDetail/index?orderCode=${this.orderCode}`
            })
            return
          }
          this.orderDetail = res.result
          if (
            res.result.vericode &&
            res.result.vericode[3] !== null &&
            res.result.vericode[3] !== undefined &&
            res.result.vericode[3] !== ''
          ) {
            this.isTaoBao = true
            this.num4 = res.result.vericode[3]
          }
        } else {
          uni.showToast({
            title: res.message,
            mask: true,
            icon: 'none'
          })
        }
      })
    },
    focusSendCode(e, type) {
      this.focus1 = false
      this.focus2 = false
      this.focus3 = false
      this.focus4 = false
      if (type === 'num1') {
        this.focus1 = true
      } else if (type === 'num2') {
        this.focus2 = true
      } else if (type === 'num3') {
        this.focus3 = true
      } else if (type === 'num4') {
        this.focus4 = true
      }
    },
    inputSendCode(e, type) {
      console.log(e, type)
      // const keyCode = e.target.keyCode || e.target.which || e.target.charCode
      // // 8 是退格键的键码（Backspace）
      // console.log('删除键的逻辑===keyCode', keyCode)
      // if (keyCode === 8) {
      //   // 在这里处理删除键的逻辑
      //   if (type === 'num2') {
      //     console.log('删除键的逻辑===this.num2', this.num2)
      //     if (this.num2.length === 0) {
      //       this.focus2 = false
      //       this.focus1 = true
      //       console.log('删除键的逻辑===this.focus2', this.focus2)
      //       console.log('删除键的逻辑===this.focus1', this.focus1)
      //     }
      //   }
      //   if (type === 'num3') {
      //     console.log('删除键的逻辑===this.num3', this.num3)
      //     if (this.num3.length === 0) {
      //       this.focus3 = false
      //       this.focus2 = true
      //       console.log('删除键的逻辑===this.focus3', this.focus3)
      //       console.log('删除键的逻辑===this.focus2', this.focus2)
      //     }
      //   }
      //   if (type === 'num4') {
      //     console.log('删除键的逻辑===this.num4', this.num4)
      //     if (this.num4.length === 0) {
      //       this.focus4 = false
      //       this.focus3 = true
      //       console.log('删除键的逻辑===this.focus3', this.focus3)
      //       console.log('删除键的逻辑===this.focus4', this.focus4)
      //     }
      //   }
      //   console.log('删除键的逻辑===', this.focus1, this.focus2, this.focus3)
      // }
      const that = this
      this.hasError = false
      if (type === 'num1') {
        this.num1 = e.detail.value
        if (this.num1.length > 0) {
          this.focus1 = false
          this.focus2 = true
        }
      } else if (type === 'num2') {
        this.num2 = e.detail.value
        if (this.num2.length > 0) {
          this.focus2 = false
          this.focus3 = true
        }
      } else if (type === 'num3') {
        this.num3 = e.detail.value
        if (this.num3.length > 0) {
          this.focus3 = false
          if (!this.isTaoBao) {
            this.focus4 = true
          }
          // if (this.num1 !== '' && this.num2 !== '' && this.num3 !== '') {
          //   console.log('submit')
          //   uni.showLoading({
          //     title: '核销中...',
          //     mask: true
          //   })
          //   confirmSendCodeApi({
          //     vericode: `${this.num1}${this.num2}${this.num3}${this.num4}`,
          //     orderCode: this.orderCode
          //   }).then(res => {
          //     uni.hideLoading()
          //     if (res.status) {
          //       uni.showModal({
          //         title: '核销成功',
          //         content: `请及时录入重量，并提醒客户支付运费`,
          //         cancelText: '我知道了',
          //         confirmText: '录单',
          //         cancelColor: '#333',
          //         confirmColor: '#006aff',
          //         success(res) {
          //           if (res.confirm) {
          //             uni.redirectTo({
          //               url: `/my/recordingOrder/index?orderCode=${that.orderCode}`
          //             })
          //           } else if (res.cancel) {
          //             uni.redirectTo({
          //               url: `/my/goShopSendList/index`
          //             })
          //           }
          //         }
          //       })
          //     } else {
          //       this.$nextTick(() => {
          //         this.hasError = true
          //         this.num1 = ''
          //         this.num2 = ''
          //         this.num3 = ''
          //         console.log(this.hasError)
          //       })
          //     }
          //   })
          // }
        }
      } else if (type === 'num4') {
        this.num4 = e.detail.value
        if (this.num4.length > 0) {
          this.focus4 = false
        }
      }
      if (this.num1 !== '' && this.num2 !== '' && this.num3 !== '' && this.num4 !== '') {
        console.log('submit')
        uni.showLoading({
          title: '核销中...',
          mask: true
        })
        confirmSendCodeApi({
          vericode: `${this.num1}${this.num2}${this.num3}${this.num4}`,
          orderCode: this.orderCode
        }).then(res => {
          uni.hideLoading()
          if (res.status) {
            uni.showModal({
              title: '核销成功',
              content: `请及时录入重量，并提醒客户支付运费`,
              cancelText: '我知道了',
              confirmText: '录单',
              cancelColor: '#333',
              confirmColor: '#006aff',
              success(res) {
                if (res.confirm) {
                  uni.redirectTo({
                    url: `/my/recordingOrder/index?orderCode=${that.orderCode}`
                  })
                } else if (res.cancel) {
                  uni.redirectTo({
                    url: `/my/goShopSendList/index`
                  })
                }
              }
            })
          } else {
            this.$nextTick(() => {
              this.hasError = true
              this.num1 = ''
              this.num2 = ''
              this.num3 = ''
              if (!this.isTaoBao) {
                this.num4 = ''
              }
              console.log(this.hasError)
            })
          }
        })
      }
      console.log('focus===', this.focus1, this.focus2, this.focus3)
    }
  }
}
</script>
<style lang="scss" scoped>
.record-item {
  min-height: 100vh;
  width: 100%;
  // height: 277rpx;
  box-sizing: border-box;
  background: #ffffff;
  .input-area {
    padding: 16rpx 32rpx;
    .input-area-detail {
      border-radius: 12rpx;
      background: #f5f8fc;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 40rpx 60rpx 0 60rpx;
      &.has-error {
        .input-list {
          .input {
            border: 2rpx solid #eb2a33;
            &:last-child {
              border: 2rpx solid #e0e1e3;
            }
          }
        }
        .err-Info {
          .err-Info-text {
            display: block;
          }
        }
      }
      .err-Info {
        .err-Info-text {
          font-size: 24rpx;
          color: #eb2a33;
          display: none;
        }
        height: 42rpx;
        padding: 0 0 16rpx 0;
      }
      .input-area-text {
        font-size: 28rpx;
        color: #1f2835;
      }
      .input-list {
        display: flex;
        align-items: center;
        justify-content: center;
        .input {
          width: 80rpx;
          height: 80rpx;
          border: 2rpx solid #e0e1e3;
          border-radius: 8rpx;
          background: #ffffff;
          margin: 24rpx;
          text-align: center;
        }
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
