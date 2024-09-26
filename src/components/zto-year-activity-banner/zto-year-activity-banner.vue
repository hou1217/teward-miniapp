<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2023-12-29 15:13:15
-->
<template>
  <view
    v-if="isVisible && mfaGray"
    class="banner"
    :class="{
      'banner-padding-bottom': isHasBottom,
      topH: source === 'afterSalesList',
      topTwoH: source === 'createAfterSale' || source === 'createOrder'
    }"
  >
    <image
      v-if="source !== 'createOrder'"
      class="leftIcon"
      src="https://fscdn.zto.com/pubucket/dfs1407360564386406401/named/a5ace2998a764dfc889833b56dc460c6.png"
      mode="aspectFit"
    />
    <view class="middle" :class="source === 'createOrder' ? 'middle-pad-left' : ''">
      <image
        v-if="source === 'buySheet'"
        class="middle-title"
        src="https://fscdn.zto.com/pubucket/dfs1407360564386406401/named/ece17dbb63844e878abf5afde119f317.png"
        mode="aspectFit"
      />
      <image
        v-if="source === 'createOrder'"
        class="middle-title-two"
        src="https://fscdn.zto.com/pubucket/dfs1407360564386406401/named/443b5076547e47ef93717e75cb59381f.png"
        mode="aspectFit"
      />
      <image
        v-if="source === 'afterSalesList' || source === 'createAfterSale'"
        class="middle-title-three"
        src="https://fscdn.zto.com/pubucket/dfs1407360564386406401/named/973348bbbb1847e58630eea40342c664.png"
        mode="aspectFit"
      />
      <view v-if="source !== 'createOrder'" class="middle-bottom">
        {{ middleDetail }}
      </view>
      <view v-else class="middle-bottom" :class="source === 'createOrder' ? 'middle-bottom-w' : ''">
        3000元＜单笔充值≤6000元，抽奖次数＋1；<br />6000元＜单笔充值≤10000元；抽奖次数＋3；<br />单笔充值＞10000元，抽奖次数＋7！
      </view>
    </view>
    <view class="btn-bg" @tap.stop="goLottery">
      <text>去抽奖</text>
    </view>
    <image
      class="close"
      src="https://fscdn.zto.com/pubucket/dfs1407360564386406401/named/d7e6ef4a6f144784b03ad4224ff2e064.png"
      mode="aspectFit"
      @tap.stop="closed"
    ></image>
    <image
      class="xing"
      src="https://fscdn.zto.com/pubucket/dfs1407360564386406401/named/ff86da05201846958937d40d625bcb9c.png"
      mode="aspectFit"
      @tap.stop="goLottery"
    ></image>
  </view>
</template>

<script>
const app = getApp()
export default {
  props: {
    pro: {
      type: String,
      default: ''
    },
    isVisible: {
      type: Boolean,
      default: false
    },
    mfaGray: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {}
  },
  // options: {
  //   styleIsolation: 'shared',
  //   virtualHost: true
  // },
  computed: {
    isHasBottom() {
      const { pro } = this
      return pro === 'createOrder' || pro === 'createAfterSale'
    },
    source() {
      const { pro } = this
      return pro
    },
    middleDetail() {
      const { pro } = this
      if (pro === 'buySheet') {
        return '首次线上充值、单面单单笔充值实付金额＞3000元，单笔最高可获得8次抽奖机会！'
      }
      if (pro === 'createOrder') {
        return `3000元＜单笔充值≤6000元，抽奖次数＋1；6000元＜单笔充值≤10000元；抽奖次数＋3；单笔充值＞10000元，抽奖次数＋7！`
      }
      if (pro === 'afterSalesList' || pro === 'createAfterSale') {
        return '每日在非售后群聊的任一管家渠道发起售后,可获得1次抽奖机会'
      }
      return ''
    }
  },
  created() {
    const tips = `year-activity-banner-${this.source}`
    app.globalData.zcatTrack(tips)
  },
  mounted() {},
  methods: {
    closed() {
      this.$emit('closed')
    },
    goLottery() {
      const tips = `year-activity-banner-click-${this.source}`
      app.globalData.zcatTrack(tips)
      this.$emit('goLottery')
    }
  }
}
</script>
<style lang="scss" scoped>
.banner {
  position: fixed;
  width: 702rpx;
  height: 178rpx;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  // margin: 0 auto;
  top: 220rpx;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(0deg, #ffa86e 0%, #ff3c3d 100%);
  border-radius: 16rpx;
  overflow: hidden;
  z-index: 2;
  &.topH {
    top: 180rpx;
  }
  &.topTwoH {
    top: 0;
  }
  &.banner-padding-bottom {
    margin-bottom: 20rpx;
  }
  .leftIcon {
    width: 116rpx;
    height: 138rpx;
    box-sizing: border-box;
    align-self: flex-start;
    margin-right: 19rpx;
  }
  .middle {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    &.middle-pad-left {
      padding-left: 29rpx;
    }
    .middle-title {
      width: 320rpx;
      height: 49rpx;
      margin-left: -6rpx;
    }
    .middle-title-two {
      width: 426rpx;
      height: 62rpx;
      margin-left: -10rpx;
    }
    .middle-title-three {
      width: 286rpx;
      height: 51rpx;
      margin-left: -6rpx;
    }
    .middle-bottom {
      margin-top: 8rpx;
      width: 370rpx;
      min-height: 52rpx;
      box-sizing: border-box;
      line-height: 26rpx;
      font-size: 24rpx;
      color: #ffebc2;
      &.middle-bottom-w {
        width: 500rpx;
        margin-top: -6rpx;
      }
    }
  }
  .btn-bg {
    width: 173rpx;
    height: 79rpx;
    box-sizing: border-box;
    background-image: url('https://fscdn.zto.com/pubucket/dfs1407360564386406401/named/fc3c0d99b9764770bc6d88490cb35dd6.png');
    background-size: 100% auto;
    background-position: center center;

    display: flex;
    justify-content: center;
    align-items: center;
    color: #4b2600;
    font-size: 24rpx;
    font-family: Alibaba PuHuiTi;
    font-weight: 500;
    // opacity: 0.9;
  }
  .close {
    position: absolute;
    width: 40rpx;
    height: 40rpx;
    right: 0;
    top: 0;
    z-index: 1;
  }
  .xing {
    position: absolute;
    width: 131rpx;
    height: 132rpx;
    right: 100rpx;
    top: 50%;
    transform: translateY(-50%);
    z-index: 1;
  }
}
</style>
