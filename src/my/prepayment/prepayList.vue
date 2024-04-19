<template>
  <view class="prepayment">
    <view v-if="walletList.length > 0" class="preList">
      <view v-for="(item, index) in walletList" :key="index" class="preone" @click="goUseDeatil(item)">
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
                @tap.stop="onShowAlert()"
              ></image>
            </zto-tooltip>
          </view>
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
      if(item.status===1){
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
    onShowAlert(){
      uni.showModal({
          title: `警戒金额`,
          content:'预付款金额低于警戒金额欠费时，网点将限制客户端的收件扫描',
          showCancel: false,
          confirmText: '我知道了',
          confirmColor: '#0659EE'
        })
    },
    async queryList() {
      try {
        const { status, result } = await prePayWalletQueryList({})
        if (status) {
          this.walletList = result || []
        }
      } catch (error) {}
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
    }
  }
}
</script>
<style lang="scss" scoped>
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
    .preone {
      width: 100%;
      background: #ffffff;
      border-radius: 24rpx;
      padding: 32rpx 28rpx;
      box-sizing: border-box;
      margin-bottom: 20rpx;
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
    }
  }
}
</style>
