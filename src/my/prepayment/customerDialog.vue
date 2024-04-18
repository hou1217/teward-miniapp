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
          <view v-if="false" class="emptyWallet">
            <view class="emptytitle">网点暂未帮您开通预付款钱包</view>
          </view>
        </view>
        <view class="prevWalletawrap">
          <view class="wallettitle">电子面单（{{ sheetList.length }}）</view>
          <view v-if="sheetList.length > 0" class="walletList">
            <view v-for="(sheet, index) in sheetList" :key="index" class="walletone"
              >{{ sheet.shopName }}-{{ sheet.siteName }}-{{ sheet.eleNo }}</view
            >
          </view>
          <view v-else class="emptyWallet">
            <view class="emptytitle">网点暂未帮您开通电子面单</view>
            <view class="emptydesc">网点暂未帮您开通电子面单</view>
          </view>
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

export default {
  components: {
    bottomSubmit
  },
  props: {
    sheetList: {
      type: Array,
      default: () => []
    },
    walletList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {}
  },
  onLoad(query) {},
  onShow() {},

  methods: {
    open() {
      this.$refs.dialogSubmitType.open()
    },
    submit() {
      this.$refs.dialogSubmitType.close()
      this.$emit('handleSubmit')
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
