<template>
  <view class="prepayment">
    <view v-if="walletList.length > 0" class="preList">
      <view v-for="(item, index) in walletList" :key="index" class="preone" @click="goUseDeatil(item)">
        <view class="preone-disable" v-if="item.tipsLabel">{{ item.tipsLabel }}</view>
        <view class="pretitle">{{ item.customerName }}（{{ item.siteName }}）</view>
        <view class="premount">
          <text>￥{{ item.balanceMoney }}</text>
          <text class="jiantou"></text>
        </view>
        <view class="preStatus">
          <view class="status"
            ><text>扫描状态</text>
            <text v-if="item.status === 1">禁用</text>
            <text v-else>启用</text>
            <zto-tooltip class="tips" :visible="false">
              <image
                class="account-count-img"
                src="https://fscdn.zto.com/fs41/M0B/12/94/CgRRbWTsFN6AKEtxAAAGoumuHDk486.png"
                mode="aspectFit"
                @tap.stop="onShowTips(item)"
              ></image>
            </zto-tooltip>
          </view>
          <view class="status"
            ><text>警戒金额</text>{{ item.guardMoney }}
            <zto-tooltip class="tips" :visible="false">
              <image
                class="account-count-img"
                src="https://fscdn.zto.com/fs41/M0B/12/94/CgRRbWTsFN6AKEtxAAAGoumuHDk486.png"
                mode="aspectFit"
                @tap.stop="onShowAlert"
              ></image>
            </zto-tooltip>
          </view>
        </view>
        <view class="btns" v-if="item.showPayForElectronicAccount">
          <button
            class="account-btn"
            :class="item.status !== 0 ? 'account-btn-disabled' : ''"
            type="default"
            plain="true"
            @tap.stop.prevent="toBuySheet(item)"
          >
            购买面单
          </button>
        </view>
      </view>
    </view>
    <list-empty v-else>
      <view slot="content" class="emptytext">
        <view class="title">网点暂未帮您开通预付款钱包</view>
        <view class="desc">您可联系合作的网点开通</view>
      </view>
    </list-empty>
    <bottom-submit
      ref="bottomSubmit"
      class="confirmbtn"
      :submitTxt="'绑定客户编码'"
      :submitDisable="false"
      :bgColor="'#fff'"
      @submit="submit"
    ></bottom-submit>
  </view>
</template>

<script>
import { fullLinkTipsEnum } from '@/constants/constants'
import listEmpty from './listEmpty'
import { prePayWalletQueryList } from '@/api/prepayment/prepayment'
import bottomSubmit from '@/components/newBottomSubmit/newBottomSubmit'

export default {
  components: {
    bottomSubmit,
    listEmpty
  },
  mixins: [],
  data() {
    return {
      walletList: []
    }
  },
  onLoad(query) {},
  onShow() {
    this.queryList()
  },

  methods: {
    onShowTips(item) {
      let title = '启用'
      let content = '可正常使用扫描揽收'
      if (item.status === 1) {
        title = '禁用'
        content = '已欠费，余额低于警戒金额，可充值后启用'
      }
      uni.showModal({
        title: `扫描状态-${title}`,
        content,
        showCancel: false,
        confirmText: '我知道了',
        confirmColor: '#0659EE'
      })
    },
    onShowAlert() {
      uni.showModal({
        title: `警戒金额`,
        content: '预付款金额低于警戒金额欠费时，网点将限制客户端的收件扫描',
        showCancel: false,
        confirmText: '我知道了',
        confirmColor: '#0659EE'
      })
    },
    async queryList() {
      const that = this
      try {
        const { status, result } = await prePayWalletQueryList({})
        if (status) {
          let list = result.map(element => {
            const item = that.fullLinkTips(element)
            return { ...element, ...item }
          })
          that.walletList = list || []
        }
      } catch (error) {}
    },
    fullLinkTips(item) {
      const obj = fullLinkTipsEnum.find(element => {
        return element.status === item.status
      })
      return obj || {}
    },
    submit() {
      uni.navigateTo({
        url: `/my/prepayment/bindCustomer`
      })
    },
    goUseDeatil(item) {
      const walletList = JSON.stringify(this.walletList)
      uni.navigateTo({
        url: `/my/prepayment/useHistory/index?customerCode=${item.customerCode}&walletList=${walletList}`
      })
    },
    toBuySheet(item) {
      if (item.status !== 0) {
        uni.showModal({
          title: '提示',
          content: item.buySheetTips || '',
          confirmText: '我知道了',
          showCancel: false,
          confirmColor: '#006aff',
          success(res) {
            if (res.confirm) {
            } else if (res.cancel) {
            }
          }
        })
        return
      }
      uni.navigateTo({
        url: `/pages/buySheet/buySheet?from=prepayList`
      })
    }
  }
}
</script>
<style lang="scss" scoped>
@import '@/scss/themeVar.scss';
.prepayment {
  width: 100%;
  padding: 30rpx 20rpx;
  box-sizing: border-box;
  .emptytext {
    width: 100%;
    padding-top: 32rpx;
    text-align: center;
    .title {
      font-size: 28rpx;
      line-height: 40rpx;
      color: #1f2835;
    }
    .desc {
      font-size: 24rpx;
      line-height: 40rpx;
      color: #999da3;
    }
  }
  .preList {
    width: 100%;
    padding-bottom: 130rpx;
    .preone {
      width: 100%;
      background: #ffffff;
      border-radius: 24rpx;
      padding: 32rpx 28rpx;
      box-sizing: border-box;
      margin-bottom: 20rpx;
      position: relative;
      .preone-disable {
        position: absolute;
        width: 100rpx;
        height: 40rpx;
        font-size: 28rpx;
        text-align: center;
        right: 0;
        top: 0;
        border-radius: 20rpx;
        background: rgba(245, 36, 46, 0.1);
        color: rgba(245, 36, 46, 1);
      }
      .pretitle {
        width: 100%;
        font-size: 24rpx;
        color: #1f2835;
      }
      .premount {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        width: 100%;
        font-size: 40rpx;
        color: #000a19;
        font-weight: bold;
        margin: 16rpx 0;
        .jiantou {
          width: 12rpx;
          height: 12rpx;
          border-top: 1px solid #1f2835;
          border-right: 1px solid #1f2835;
          transform: rotate(45deg);
          margin-left: 15rpx;
        }
      }
      .preStatus {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        width: 100%;
        .status {
          display: flex;
          justify-content: flex-start;
          align-items: center;
          width: 50%;
          font-size: 28rpx;
          color: #999da3;
          &:nth-child(1) {
            width: 40%;
          }
          text {
            margin-right: 10rpx;
          }
          .account-count-img {
            width: 30rpx;
            height: 30rpx;
          }
          .tips {
            width: 30rpx;
            height: 30rpx;
            margin-left: 8rpx;
          }
        }
      }
      .btns {
        height: 60rpx;
        width: 100%;
        margin-top: 50rpx;
        padding-top: 20rpx;
        // box-sizing: border-box;
        position: relative;

        &::before {
          content: '';
          position: absolute;
          left: -28rpx;
          right: -28rpx;
          top: 0;
          z-index: 1;
          height: 1rpx;
          border-top: 1rpx solid #ededed;
        }
        .account-btn {
          float: right !important;
          display: block !important;
          min-width: 150rpx;
          font-size: 24rpx !important;
          height: 60rpx !important;
          line-height: 58rpx !important;
          padding: 0 20rpx !important;
          box-sizing: border-box;
          font-weight: 400;
          color: #006aff;
          border-radius: 30rpx !important;
          border: 1rpx solid #006aff !important;
          background: #fff;
          &.account-btn-disabled {
            border: 1rpx solid #ededed !important;
            color: #1f2835 !important;
            background: #f2f3f5 !important;
          }
        }
      }
    }
  }
}
</style>
