<template>
   <send-popup
      ref="dialogSubmitType"
      title="客户编码关联信息"
    >
      <view slot="content" class="previnfo">
        <view class="prevWalletawrap">
          <view class="wallettitle">预付款钱包（3）</view>
          <view class="walletList">
            <view class="walletone">客户姓名(网点)<text>￥74848484.000</text></view>
            <view class="walletone">客户姓名(网点)<text>￥74848484.000</text></view>
            <view class="walletone">客户姓名(网点)<text>￥74848484.000</text></view>
          </view>
          <view v-if="false" class="emptyWallet">
            <view class="emptytitle">网点暂未帮您开通预付款钱包</view>
          </view>
        </view>
        <view class="prevWalletawrap">
          <view class="wallettitle">电子面单（6）</view>
          <view v-if="false" class="walletList">
            <view class="walletone">店铺名-网点-ZTO4895959595060</view>
            <view class="walletone">店铺名-网点-ZTO4895959595060</view>
            <view class="walletone">店铺名-网点-ZTO4895959595060</view>
          </view>
          <view class="emptyWallet">
            <view class="emptytitle">网点暂未帮您开通电子面单</view>
            <view class="emptydesc">网点暂未帮您开通电子面单</view>
          </view>
        </view>
        <bottom-submit
          class="confirmbtn"
          ref="bottomSubmit"
          :submitTxt="'确认绑定'"
          :submitDisable="false"
          :bgColor="'#fff'"
          @submit="submit"
        ></bottom-submit>
      </view>
    </send-popup>
</template>

<script>
import bottomSubmit from '@/components/bottomSubmit/bottomSubmit'
const app = getApp()
export default {
  mixins: [],
  components: {
    bottomSubmit
  },
  data() {
    return {}
  },
  onLoad(query) {},
  onShow() {},

  methods: {
    open(){
      this.$refs.dialogSubmitType.open()
    },
    submit(){
      this.$refs.dialogSubmitType.close()
    }
  }
}
</script>
<style lang="scss">
.confirmbtn{
    .send-footer-submit{
      left: 0;
    }
  }
</style>
<style lang="scss" scoped>
.previnfo{
  width: 100%;
  padding: 0 32rpx 126rpx;
  box-sizing: border-box;
  .prevWalletawrap{
    .wallettitle{
      width: 100%;
      font-size: 28rpx;
      line-height: 36rpx;
      color: #999DA3;
      padding: 40rpx 0 32rpx;
    }
    .walletList{
      .walletone{
        width: 100%;
        font-size: 28rpx;
        line-height: 36rpx;
        color: #1F2835;
        margin-bottom: 36rpx;
        &:nth-last-child(1){
          margin: 0;
        }
      }
    }
    .emptyWallet{
      width: 100%;
      height: 160rpx;
      padding-top: 42rpx;
      border-radius: 16rpx;
      background: #F5F8FC;
      box-sizing: border-box;
      .emptytitle{
        width: 100%;
        text-align: center;
        font-size: 28rpx;
        line-height: 36rpx;
        color: #1F2835;
      }
      .emptydesc{
        font-size: 24rpx;
        font-weight: normal;
        line-height: 32rpx;
        color: #999DA3;
        margin-top: 8rpx;
        text-align: center;
      }
    }
  }
}
</style>
