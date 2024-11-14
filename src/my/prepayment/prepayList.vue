<template>
  <view class="prepayment">
    <view v-if="walletList.length > 0 || notOpenList.length > 0" class="preList">
      <view>
        <view v-for="(item, index) in walletList" :key="index" class="preone">
          <view v-if="item.tipsLabel" class="preone-disable">{{ item.tipsLabel }}</view>
          <view class="pretitle">{{ item.customerName | customerNameFilter }}（{{ item.siteName }}）</view>
          <view class="customerCode">{{ item.customerCode }}</view>
          <view>
            <view class="premount" @click="goUseDeatil(item)">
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
            <view v-if="item.showPayForElectronicAccount" class="btns">
              <text
                class="account-btn"
                :class="item.status !== 0 ? 'account-btn-disabled' : ''"
                type="default"
                plain="true"
                @tap.stop.prevent="toBuySheet(item)"
              >
                购买面单
              </text>
            </view>
          </view>
        </view>
      </view>
      <view>
        <view class="noOpennum"
          >以下<text>{{ calNotOpenNum }}</text
          >个客户未开通预付款钱包，如需使用请联系网点开通</view
        >
        <view v-for="(item, index) in notOpenList" :key="index" class="preone">
          <view class="pretitle">{{ item.customerName | customerNameFilter }}（{{ item.siteName }}）</view>
          <view class="customerCodewrapps">
            <text>{{ item.customerCode }}</text>
            <view class="concatsitewrap" @click="onConcat(item)">
              <text>联系网点</text>
              <text class="righticon"></text>
            </view>
          </view>
        </view>
      </view>
    </view>
    <list-empty v-else>
      <view slot="content" class="emptytext">
        <view class="title">暂未绑定预付款钱包</view>
        <view class="desc">如需使用请先绑定客户编码</view>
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
import { siteSiteInfoApi } from '@/api/quickRefund/quickRefund'

export default {
  components: {
    bottomSubmit,
    listEmpty
  },
  filters: {
    customerNameFilter(val) {
      if (val && val.length > 16) return `${val.slice(0, 16)}...`
      return val
    }
  },
  mixins: [],
  data() {
    return {
      walletList: [],
      notOpenList: []
    }
  },
  computed: {
    calNotOpenNum() {
      return this.notOpenList.length
    }
  },
  onLoad(query) {},
  onShow() {
    this.queryList()
  },

  methods: {
    onShowTips(item) {
      let title = '启用'
      let content = '钱包余额高于或等于警戒金额时，扫描启用，此时可进行揽件扫描'
      if (item.status === 1) {
        title = '禁用'
        content = '钱包余额低于警戒金额时，扫描禁用，此时不可进行揽件扫描'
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
        content: '钱包余额低于警戒金额，账户将禁用，仅可进行充值，不可进行扫描',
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
          const list = result.map(element => {
            const item = that.fullLinkTips(element)
            return { ...element, ...item }
          })
          that.walletList = list.filter(ele => ele.walletStatus !== null)
          that.notOpenList = list.filter(ele => ele.walletStatus === null)
        }
      } catch (error) {}
    },
    fullLinkTips(item) {
      const obj = fullLinkTipsEnum.find(element => {
        return element.status === item.walletStatus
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
    async onConcat(item) {
      try {
        const { siteCode } = item
        const { status, result } = await siteSiteInfoApi({ siteCode })
        if (status && result) {
          if (result?.contactNumber) {
            uni.makePhoneCall({ phoneNumber: result.contactNumber })
          } else {
            uni.showToast({
              title: '暂无网点联系电话',
              icon: 'none'
            })
          }
        }
      } catch (error) {}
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
    padding-bottom: 200rpx;
    .noOpennum {
      width: 100%;
      font-size: 24rpx;
      color: #1f2835;
      padding-bottom: 20rpx;
      text {
        color: #006aff;
      }
    }
    .preone {
      width: 100%;
      background: #ffffff;
      border-radius: 24rpx;
      padding: 32rpx 28rpx 20rpx 28rpx;
      box-sizing: border-box;
      margin-bottom: 20rpx;
      position: relative;
      .preone-disable {
        position: absolute;
        width: 100rpx;
        height: 40rpx;
        font-size: 28rpx;
        text-align: center;
        right: 20rpx;
        top: 30rpx;
        border-radius: 8rpx;
        border: 1rpx solid #f25c5c;
        color: #f25c5c;
      }
      .pretitle {
        width: 100%;
        font-size: 24rpx;
        color: #1f2835;
      }
      .customerCode {
        width: 100%;
        font-size: 28rpx;
        color: #5c626c;
      }
      .customerCodewrapps {
        width: 100%;
        font-size: 28rpx;
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: #5c626c;
      }
      .concatsitewrap {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        width: 30%;
        font-size: 24rpx;
        color: #006aff;
        .righticon {
          width: 12rpx;
          height: 12rpx;
          border-top: 2rpx solid #006aff;
          border-right: 2rpx solid #006aff;
          -webkit-transform: rotate(45deg);
          transform: rotate(45deg);
          margin-left: 15rpx;
          margin-left: 10rpx;
        }
      }
      .noRemovewrap {
        width: 100%;
        padding: 30rpx 60rpx;
        box-sizing: border-box;
        border-top: 1rpx solid #e7e7e7;
        margin-top: 6rpx;
        .removetext {
          width: 100%;
          padding: 10rpx 0;
          font-size: 28rpx;
          color: #1f2835;
        }
        .concatSite {
          width: 160rpx;
          height: 58rpx;
          line-height: 58rpx;
          background: #006aff;
          border-radius: 29rpx;
          font-size: 28rpx;
          text-align: center;
          color: #ffffff;
          margin: 0 auto;
        }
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
        display: flex;
        justify-content: flex-end;
        align-items: center;
        width: 100%;
        border-top: 1rpx dashed rgba(0, 22, 46, 0.1);
        margin-top: 20rpx;
        padding-top: 20rpx;
        .account-btn {
          display: block;
          width: 150rpx;
          font-size: 24rpx;
          height: 60rpx;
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
            color: #999999 !important;
            background: #f2f3f5 !important;
          }
        }
      }
    }
  }
}
</style>
