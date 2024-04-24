<template>
  <send-popup ref="dialogSubmitType" title="客户编码关联信息">
    <view slot="content">
      <view class="previnfo">
        <view class="prevWalletawrap">
          <view class="wallettitle">预付款钱包（{{ walletList.length }}）</view>
          <view v-if="walletList.length > 0" class="walletList">
            <view v-for="(wallet, index) in walletList" :key="index" class="walletone"
              >{{ wallet.customerName }}({{ wallet.siteName }})<text>￥{{ wallet.balanceMoney }}</text></view
            >
          </view>
          <view v-else class="emptyWallet">
            <view class="emptytitle">网点暂未帮您开通预付款钱包</view>
            <view class="emptydesc">您可联系合作的网点开通</view>
          </view>
        </view>
        <view class="prevWalletawrap">
          <view class="wallettitle">电子面单（{{ sheetList.length }}）</view>
          <scroll-view v-if="sheetList.length > 0" scroll-y="true" class="walletList sheetList" @scrolltolower="lower">
            <view v-for="(sheet, index) in sheetList" :key="index" class="walletone"
              >{{ sheet.shopName }}-{{ sheet.siteName }}-{{ sheet.eleNo }}</view
            >
          </scroll-view>
          <view v-else class="emptyWallet">
            <view class="emptytitle">网点暂未帮您开通电子面单</view>
            <view class="emptydesc">您可联系合作的网点开通</view>
          </view>
          <view v-if="isBottom" class="isBottom">到底了~</view>
        </view>
      </view>
      <bottom-submit
        ref="bottomSubmit"
        class="confirmbtn"
        :submitTxt="'确认绑定'"
        :submitDisable="false"
        :bgColor="'#fff'"
        @submit="submit"
      ></bottom-submit>
    </view>
  </send-popup>
</template>

<script>
import bottomSubmit from '@/components/newBottomSubmit/newBottomSubmit'
import { findPrePayWalletApi, querySheetByCustomerCodeApi } from '@/api/prepayment/prepayment'

export default {
  components: {
    bottomSubmit
  },
  props: {
    customerCode: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      walletList: [],
      sheetList: [],
      current: 1,
      total: 0
    }
  },
  computed: {
    isBottom() {
      return this.sheetList.length >= this.total && this.sheetList.length > 0
    }
  },
  onLoad(query) {},
  onShow() {},

  methods: {
    open() {
      this.$refs.dialogSubmitType.open()
      this.walletList = []
      this.sheetList = []
      this.current = 1
      this.total = 0
      this.querySheetByCustomerCode()
      this.findPrePayWallet()
    },
    // 根据客户编码查询面单
    async querySheetByCustomerCode() {
      uni.showLoading()
      try {
        const { status, result, message } = await querySheetByCustomerCodeApi({
          customerCode: this.customerCode,
          pageSize: 10,
          current: this.current
        })
        if (status && result && result.list.length > 0) {
          if (this.current === 1) {
            this.sheetList = result.list
          } else {
            this.sheetList = this.sheetList.concat(result.list)
          }
          this.total = result.total
        }
        uni.hideLoading()
      } catch (error) {
        uni.hideLoading()
      }
    },
    // 根据客户编码查询客户的预付款钱包
    async findPrePayWallet() {
      try {
        const { status, result, message } = await findPrePayWalletApi({ customerCode: this.customerCode })
        if (status && result) {
          this.walletList = [result] || []
        }
      } catch (error) {}
    },
    submit() {
      this.$refs.dialogSubmitType.close()
      this.$emit('handleSubmit')
    },
    lower() {
      if (this.isBottom) {
        return
      }
      this.current++
      this.querySheetByCustomerCode()
    }
  }
}
</script>
<style lang="scss">
.confirmbtn {
  .send-footer-submit {
    left: 0;
  }
}
</style>
<style lang="scss" scoped>
.previnfo {
  width: 100%;
  padding: 0 32rpx 180rpx;
  box-sizing: border-box;
  .prevWalletawrap {
    .wallettitle {
      width: 100%;
      font-size: 28rpx;
      line-height: 36rpx;
      color: #999da3;
      padding: 40rpx 0 32rpx;
    }
    .walletList {
      width: 100%;
      &.sheetList {
        height: 300rpx;
      }
      .walletone {
        width: 100%;
        font-size: 28rpx;
        line-height: 36rpx;
        color: #1f2835;
        margin-bottom: 36rpx;
        &:nth-last-child(1) {
          margin: 0;
        }
      }
    }
    .isBottom {
      text-align: center;
      color: #999da3;
      font-size: 28rpx;
      margin-top: 12rpx;
    }
    .emptyWallet {
      width: 100%;
      height: 160rpx;
      padding-top: 42rpx;
      border-radius: 16rpx;
      background: #f5f8fc;
      box-sizing: border-box;
      .emptytitle {
        width: 100%;
        text-align: center;
        font-size: 28rpx;
        line-height: 36rpx;
        color: #1f2835;
      }
      .emptydesc {
        font-size: 24rpx;
        font-weight: normal;
        line-height: 32rpx;
        color: #999da3;
        margin-top: 8rpx;
        text-align: center;
      }
    }
  }
}
</style>
