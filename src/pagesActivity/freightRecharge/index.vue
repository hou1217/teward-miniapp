<template>
  <view class="freight_recharge_wrap">
    <apply-sucess v-if="isSucess"></apply-sucess>
    <view v-if="!isSucess" class="tipswrap">
      <image
        src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/b8e136f455e44bc6a58601976c79ff22.png"
        mode="widthFix"
        lazy-load="false"
      ></image>
      <text>参与“中通优惠寄”后需预充运费，用于优惠寄 活动的运费扣除，可提现</text>
    </view>
    <view class="bodywrap">
      <view class="contentinner">
        <view class="mymount"
          >我的账户<text class="mountcale">{{ calMobile }}</text></view
        >
        <view class="chargeWrap">
          <view
            v-for="item in ['500', '1000', '5000', '10000']"
            :key="item"
            class="chargemount"
            :class="{ active: rechargeVale === item }"
            @tap="onSelectMount(item)"
            ><text>{{ item }}</text
            >元</view
          >
        </view>
        <view class="owenmount">
          <input
            v-model="rechargeVale"
            type="number"
            placeholder="自定义输入充值金额"
            maxlength="10"
            @input="clearNotNum"
          />
          <text>元</text>
        </view>
        <view class="chargetype">
          <text>充值方式</text>
          <view class="typeinner">
            <image
              src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/aba62adb65f44b17a624aecc5a3ba98d.png"
            ></image>
            <text>微信支付</text>
          </view>
        </view>
        <view class="chargebtn" @tap="onSubmit">
          <text>去充值</text>
          <view class="labelwarp">
            <image
              src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/eeef0b702cbd457c8b3dcfe6d54137dc.png"
              mode="widthFix"
            >
            </image>
            <text>最晚2个小时到账</text>
          </view>
        </view>
        <view class="ticketwrap" @tap.stop="onAgree">
          <icon v-if="!agree" class="know" type="circle" size="14" />
          <icon v-if="agree" class="know" type="success" size="14" color="#0659EE" />
          <view class="ticketcontent">我已同意并阅读<text @tap.stop.prevent="onViewText">《充值购买协议》</text></view>
        </view>
      </view>
      <order-guide v-if="isSucess"></order-guide>
    </view>
    <!-- 购买协议 -->
    <agreement ref="agreement" @agreeAgreement="agreeAgreement"></agreement>
  </view>
</template>

<script>
import { rechargeBillWalletBalanceApi } from '@/api/discountApi'
import agreement from '@/components/buysheet/agreement'
import { showTip } from '@/utils/util'
import applySucess from './component/applySucess.vue'
import orderGuide from './component/orderGuideSuccess.vue'

const app = getApp()
export default {
  name: 'freightRecharge',
  components: { agreement, applySucess, orderGuide },
  data() {
    return {
      isSucess: false, // 是否是报名成功后进来的
      agree: false,
      rechargeVale: null,
      pageClose: false,
      rechargeChannel: 1 // 0:支付宝  1：微信
    }
  },
  computed: {
    calMobile() {
      if (app.globalData.store.getters.mobile) {
        const mobile = app.globalData.store.getters.mobile
        return `${mobile.substr(0, 3)}****${mobile.substr(7, 4)}`
      }
      return ''
    },
    userInfo() {
      const loginInfos = uni.getStorageSync('loginInfos')
      return loginInfos || {}
    }
  },
  onLoad(options) {
    if (options.from === 'apply') {
      this.isSucess = true
    }
    if (options.needBack) {
      this.pageClose = true
    }
  },
  onShow() {},
  methods: {
    onSubmit() {
      const that = this
      if (!this.rechargeVale) {
        showTip('请输入购买金额')
        return
      }
      if (!this.agree) {
        showTip('请同意充值购买协议')
        return
      }
      uni.showLoading()
      rechargeBillWalletBalanceApi({
        clientType: 1, // 客户端类型0:PC,1:小程序,2:APP,3:H5
        unionId: this.userInfo.openid, // 微信小程序充值对应open_id支付宝小程序对应uid
        amount: Number(this.rechargeVale),
        rechargeChannel: this.rechargeChannel
      })
        .then(res => {
          if (res.status) {
            // uni.navigateTo({
            //   url: `/pagesActivity/openCasher/openCasher?url=${encodeURIComponent(res.result)}`
            // })
            const payRes = JSON.parse(res.result)
            uni.requestPayment({
              provider: 'wxpay',
              orderInfo: '',
              timeStamp: payRes.timeStamp,
              nonceStr: payRes.nonceStr,
              package: payRes.prepayId,
              signType: payRes.signType,
              paySign: payRes.paySign,
              success() {
                uni.hideLoading()
                setTimeout(() => {
                  showTip('支付成功', '', 2000)
                  if (that.pageClose) {
                    uni.navigateBack()
                    return
                  }
                  uni.navigateTo({
                    url: `/pagesActivity/freightRecharge/rechargeSuccess?money=${that.rechargeVale}`
                  })
                }, 1000)
              },
              fail(err) {
                uni.hideLoading()
                setTimeout(() => {
                  showTip('支付失败，请重试', '', 2000)
                }, 1000)
              }
            })
          } else {
            uni.hideLoading()
            showTip(res.message)
          }
        })
        .catch(err => {
          uni.hideLoading()
        })
    },
    onAgree() {
      this.agree = !this.agree
    },
    onViewText() {
      this.$refs.agreement.open()
    },
    agreeAgreement() {
      this.agree = true
    },
    onSelectMount(num) {
      this.rechargeVale = num
    },
    clearNotNum(e) {
      // 使用正则表达式只允许输入数字和小数点
      let numText = e.detail.value.replace(/[^\d.]/g, '')
      // 限制小数点后最多两位
      numText = numText.replace(/(\.\d{2})\d+/, '$1')
      // 如果输入以小数点开头，则删除小数点
      numText = numText.replace(/^\./, '')
      this.$nextTick(() => {
        this.rechargeVale = numText
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.freight_recharge_wrap {
  width: 100%;
  .tipswrap {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    width: 100%;
    padding: 20rpx;
    font-size: 24rpx;
    color: #ff9900;
    background: #fff5e6;
    box-sizing: border-box;
    image {
      width: 26rpx;
      height: 26rpx;
      margin-right: 12rpx;
    }
  }
  .bodywrap {
    width: 100%;
    padding: 20rpx;
    box-sizing: border-box;
    .contentinner {
      width: 100%;
      padding: 32rpx;
      border-radius: 20rpx;
      background: #ffffff;
      box-sizing: border-box;
    }
    .mymount {
      width: 100%;
      font-size: 32rpx;
      color: rgba(0, 22, 46, 1);
      .mountcale {
        font-size: 24rpx;
        margin-left: 16rpx;
      }
    }
    .chargeWrap {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      width: 100%;
      margin-top: 30rpx;
      .chargemount {
        width: 200rpx;
        height: 116rpx;
        line-height: 112rpx;
        text-align: center;
        border-radius: 20rpx;
        font-size: 24rpx;
        border: 2rpx solid #d8e0e7;
        color: #000000;
        margin-bottom: 30rpx;
        box-sizing: border-box;
        &.active {
          font-weight: bold;
          background: #f4faff;
          border: 2px solid #006aff;
          color: #006aff;
        }
        text {
          font-size: 42rpx;
        }
      }
    }
    .owenmount {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      height: 112rpx;
      border-radius: 20rpx;
      background: #f2f3f5;
      padding: 0 48rpx;
      color: #000000;
      box-sizing: border-box;
      input {
        width: 90%;
        font-weight: bold;
        font-size: 36rpx;
      }
      text {
        font-size: 24rpx;
      }
    }
    .chargetype {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      margin-top: 30rpx;
      text {
        font-size: 32rpx;
        color: #000000;
      }
      .typeinner {
        width: auto;
        display: flex;
        justify-content: flex-end;
        align-items: center;
        image {
          width: 32rpx;
          height: 32rpx;
          margin-right: 12rpx;
        }
        text {
          font-size: 28rpx;
          color: #1f2835;
        }
      }
    }
    .chargebtn {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      height: 88rpx;
      border-radius: 44rpx;
      background: #006aff;
      font-size: 32rpx;
      color: #ffffff;
      margin-top: 46rpx;
      padding-left: 150rpx;
      box-sizing: border-box;
      &:active {
        opacity: 0.7;
      }
      .labelwarp {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        width: auto;
        text {
          display: inline-block;
          height: 32rpx;
          line-height: 32rpx;
          border-radius: 8rpx;
          background: #ff9900;
          font-size: 20rpx;
          padding: 0 8rpx;
          color: #ffffff;
        }
        image {
          width: 8rpx;
          height: 12rpx;
        }
      }
    }
    .ticketwrap {
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-top: 24rpx;
      .know {
        margin-right: 12rpx;
      }
      .ticketcontent {
        width: auto;
        font-size: 20rpx;
        color: #4d5c6d;
        text {
          color: #006aff;
        }
      }
    }
  }
}
</style>
