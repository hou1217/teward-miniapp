<template>
  <view class="headerwrap">
    <view class="headerinner">
      <view class="wallet">
        <view class="yue"
          ><text>总余额（元）</text
          ><image
            class="account-count-img"
            src="https://fscdn.zto.com/fs41/M0B/12/94/CgRRbWTsFN6AKEtxAAAGoumuHDk486.png"
            mode="aspectFit"
            @tap.stop="onShowTips"
          ></image>
        </view>
        <view class="wallet-mount">
          <view class="mount-left">
            <text>{{ walletObj.totalAndFreezeMoney }}</text>
          </view>
        </view>
        <view v-if="redunfunding > 0" class="alerttext"
          >有{{ redunfunding }}笔订购正在返款中，详情请至快递管家网页端查看。</view
        >
        <view class="walletmountwrap">
          <view class="mountone">
            <view class="mountnum">{{ walletObj.totalMoney }}</view>
            <view class="mounttext">可用余额</view>
          </view>
          <view class="mountone">
            <view class="mountnum">{{ walletObj.freightMoney }}</view>
            <view class="mounttext"
              >优惠寄运费<image
                class="account-count-img"
                src="https://fscdn.zto.com/fs41/M0B/12/94/CgRRbWTsFN6AKEtxAAAGoumuHDk486.png"
                mode="aspectFit"
                @tap.stop="onShowYouTips"
              ></image
            ></view>
          </view>
          <view class="mountone">
            <view class="mountnum">{{ walletObj.freezeMoney }}</view>
            <view class="mounttext">冻结金额</view>
          </view>
        </view>
        <view class="btnswrap">
          <view class="makebtn" @click="onMakeMoney">提现</view>
          <view v-if="inDiscountBillActivity" class="makebtn" @click="onFreightRecharge">运费充值</view>
          <view class="chargebtn" @click="onRecharge">购买面单</view>
        </view>
      </view>
    </view>
    <view class="tabwraplist" :class="{ tabwrapHightPadding: redunfunding > 0 }">
      <view class="tabwraplistinner">
        <zto-tab :tabList="tabList" :defaultTab="avtiveTab" @tabChange="tabChange"></zto-tab>
        <view class="slectwrap">
          <tab-list ref="tabList" :avtiveTab="avtiveTab" @hanldeSearch="handleSearch"> </tab-list>
        </view>
      </view>
    </view>
    <zto-dialog
      ref="totalwalte"
      :isShowTitle="false"
      :maskClick="true"
      :btnList="btnList"
      @confirms="valideTypeBtnConcels"
    >
      <view slot="content" class="info">
        <view class="info-title">说明</view>
        <view class="title-one">
          总余额：账户总金额，总余额=可用余额+冻结金额。
        </view>
        <view class="title-one">
          可用余额：可用于购买面单或提现的金额。
        </view>
        <view class="title-one">
          冻结金额：暂不可使用的金额，订购返款一次性返还并冻结，将按周解冻。中通优惠寄的未结算订单预估运费冻结，结算时解冻。
        </view>
        <view class="title-one">
          优惠寄运费：商家预充值的运费，专项用于“中通优惠寄”的运费支付，可提现。
        </view>
      </view>
    </zto-dialog>
    <zto-dialog
      ref="youhuijiwalte"
      :isShowTitle="false"
      :maskClick="true"
      :btnList="btnList"
      @confirms="valideTypeBtnConcels"
    >
      <view slot="content" class="info">
        <view class="info-title">说明</view>
        <view class="title-one">
          优惠寄运费：商家预充值的运费，专项用于“中通优惠寄”的运费支付，可提现。
        </view>
      </view>
    </zto-dialog>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import TabList from './tabList'
import { showTip } from '@/utils/util.js'

export default {
  components: { TabList },
  props: {
    walletObj: {
      type: Object,
      default: () => {
        return {}
      }
    },
    redunfunding: {
      type: Number,
      default: 0
    },
    inDiscountBillActivity: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      btnList: [{ text: '我知道了', event: 'confirms' }],
      btnText: '近31天',
      dateType: 'last_month',
      range: [
        dayjs(new Date())
          .add(-6, 'day')
          .format('YYYY-MM-DD'),
        dayjs(new Date())
          .add(-1)
          .format('YYYY-MM-DD')
      ],
      tabList: [
        { label: 'totalAndFreeze', value: '总余额明细' },
        { label: 'freeze', value: '冻结金额明细' }
      ],
      avtiveTab: 'totalAndFreeze',
      params: {
        rangeValue: [
          dayjs(new Date())
            .add(-6, 'day')
            .format('YYYY-MM-DD'),
          dayjs(new Date())
            .add(-1)
            .format('YYYY-MM-DD')
        ],
        buyType: '',
        saleType: '',
        handleType: ''
      }
    }
  },
  computed: {
    getParams() {
      const { buyType, saleType, handleType, rangeValue } = this.params
      const param = {
        flowType: saleType,
        detailType: this.avtiveTab,
        startTime: `${rangeValue[0]} 00:00:00`,
        endTime: `${rangeValue[1]} 23:59:59`
      }
      if (this.avtiveTab === 'totalAndFreeze') {
        param.inexType = buyType
      } else {
        param.inexType = handleType
      }
      if (param.flowType) param.flowType = Number(param.flowType)
      if (param.inexType) param.inexType = Number(param.inexType)
      return param
    }
  },
  methods: {
    onRecharge() {
      uni.navigateTo({
        url: `/pages/buySheet/buySheet`
      })
    },
    onMakeMoney() {
      uni.showModal({
        title: '',
        content: '功能开发中，提现请到电脑端vip.zto.com“快递管家-钱包”提现',
        showCancel: false,
        cancelColor: '#333333',
        confirmColor: '#0659EE'
      })
      // showTip('功能开发中，提现请到电脑端vip.zto.com“快递管家-钱包”提现')
    },
    onFreightRecharge() {
      uni.navigateTo({
        url: `/pagesActivity/freightRecharge/index`
      })
    },
    tabChange(data) {
      this.avtiveTab = data
      this.$refs.tabList.resetOption()
      this.$emit('hanldeTab', data)
    },
    handleSearch(data) {
      console.log(data)
      this.params = data
      this.$emit('handleSearch')
    },
    onShowTips() {
      this.$refs.totalwalte.open()
    },
    onShowYouTips() {
      this.$refs.youhuijiwalte.open()
    },
    valideTypeBtnConcels() {
      this.$refs.totalwalte.close()
      this.$refs.youhuijiwalte.close()
    }
  }
}
</script>

<style lang="scss" scoped>
.headerwrap {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 99;
  width: 100%;
  .headerinner {
    position: relative;
    width: 100%;
    height: 372rpx;
    padding: 24rpx;
    background: linear-gradient(254deg, #f8ecec 0%, #e9f8ff 71%);
    box-sizing: border-box;
    z-index: 9;
  }
  .wallet {
    width: 100%;
    border-radius: 20rpx;
    background: linear-gradient(181deg, #ecf5ff 0%, #ffffff 45%);
    box-sizing: border-box;
    border: 2rpx solid #ffffff;
    box-sizing: border-box;
    margin: 0 auto;
    padding: 28rpx;
    .yue {
      width: 100%;
      height: 34rpx;
      font-size: 28rpx;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #999da3;
      line-height: 34rpx;
      display: flex;
      justify-content: center;
      align-items: center;
      .account-count-img {
        width: 28rpx;
        height: 28rpx;
        margin-left: 8rpx;
      }
      .yue-box {
        width: 32rpx;
        height: 32rpx;
        margin-left: 12rpx;
      }
      .yue-wen {
        width: 100%;
        height: 100%;
      }
      .yue-doubble {
        width: 403rpx;
        height: 111rpx;
        box-sizing: border-box;
        position: absolute;
        left: 50px;
        top: -80rpx;
        z-index: 10;
        .yue-doubble-box {
          width: 403rpx;
          height: 93rpx;
          box-sizing: border-box;
          padding: 10rpx 0 0 10rpx;
          background: rgba(0, 0, 0, 0.7);
          border-radius: 16rpx;

          font-size: 26rpx;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #ffffff;
          line-height: 37rpx;
        }
        .yue-doubble-arrow {
          margin-left: 70rpx;

          width: 0;
          height: 0;
          border: 18rpx solid transparent;
          border-bottom: 0 solid transparent;
          border-top-color: rgba(0, 0, 0, 0.75);
        }
      }
    }
    .wallet-mount {
      margin-top: 24rpx;
      font-weight: bold;
      margin-top: 16rpx;
      color: #1f2835;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      .mount-left {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 80rpx;
        font-size: 50rpx;
        .renmin {
          font-size: 40rpx;
          margin-right: 5rpx;
        }
      }
    }
    .alerttext {
      width: 100%;
      font-size: 24rpx;
      color: #ff9900;
      margin-top: 10rpx;
    }
    .walletmountwrap {
      display: flex;
      justify-content: space-around;
      align-items: center;
      width: 100%;
      border-radius: 16rpx;
      padding: 32rpx;
      background: #f7f9fb;
      margin-top: 30rpx;
      box-sizing: border-box;
      .mountone {
        width: 36%;
        .mountnum {
          width: 100%;
          text-align: center;
          font-size: 32rpx;
          font-weight: bold;
          line-height: 32rpx;
          text-align: center;
          color: #444a69;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }
        .mounttext {
          font-size: 24rpx;
          font-weight: normal;
          line-height: 24rpx;
          text-align: center;
          color: #6882a8;
          margin-top: 20rpx;
          display: flex;
          align-items: center;
          .account-count-img {
            width: 28rpx;
            height: 28rpx;
            margin-left: 8rpx;
          }
        }
      }
    }
  }
  .btnswrap {
    width: 100%;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    padding: 28rpx 0 0rpx;
    .chargebtn {
      width: 177rpx;
      height: 60rpx;
      line-height: 60rpx;
      text-align: center;
      border-radius: 30rpx;
      font-size: 28rpx;
      background: #006aff;
      color: #ffffff;
    }
    .makebtn {
      width: 177rpx;
      height: 60rpx;
      line-height: 56rpx;
      text-align: center;
      border-radius: 30rpx;
      font-size: 28rpx;
      border: 2rpx solid #006aff;
      color: #006aff;
      margin-right: 52rpx;
      box-sizing: border-box;
    }
  }

  .tabwraplist {
    padding-top: 125rpx;
    background: #f5f8fc;
    &.tabwrapHightPadding {
      padding-top: 165rpx;
    }
    .tabwraplistinner {
      width: 100%;
      background: #ffffff;
    }
  }
  .info {
    color: #1f2835;
    .info-title {
      font-size: 36rpx;
      font-weight: bold;
      text-align: center;
    }
    .title-one {
      font-size: 30rpx;
      font-weight: 400;
      margin-top: 30rpx;
      text {
        font-weight: bold;
      }
    }
    .title-two {
      font-size: 30rpx;
      font-weight: 400;
      color: #006aff;
    }
  }
}
</style>
