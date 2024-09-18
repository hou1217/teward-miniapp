<template>
  <block>
    <view v-if="!netError" class="tab_empty" :style="{ paddingTop: paddingTop + 'rpx', background: bgColor }">
      <icon class="icon-empty"></icon>
      <view class="text" :style="{ color: titleColor }">{{ emptyText }}</view>
      <view v-if="detailEmptyText" class="text-de">{{ detailEmptyText }}</view>
      <view v-if="isRefresh" class="refresh" @tap.stop="refresh">
        刷新页面
      </view>
    </view>
    <view v-if="netError" class="tab_empty" :style="{ paddingTop: paddingTop + 'rpx' }">
      <icon class="icon-net-error"></icon>
      <view class="text">{{ netErrText }}</view>
      <view class="refresh" @tap.stop="refresh">
        刷新页面
      </view>
    </view>
  </block>
</template>

<script>
export default {
  props: {
    netError: {
      type: Boolean,
      default: false
    },
    emptyText: {
      type: String,
      default: ''
    },
    detailEmptyText: {
      type: String,
      default: ''
    },
    netErrText: {
      type: String,
      default: '网络异常'
    },
    // 暂时只支持rpx 可以扩展px
    paddingTop: {
      type: Number,
      default: 178
    },
    titleColor: {
      type: String,
      default: ''
    },
    bgColor: {
      type: String,
      default: ''
    },
    isRefresh: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    refresh() {
      this.$emit('refresh')
    }
  }
}
</script>

<style lang="scss" scoped>
.tab_empty {
  padding-top: 100rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  color: #999;
  line-height: 28rpx;

  .icon-empty {
    display: inline-block;
    width: 200rpx;
    height: 200rpx;
    background: url(https://fscdn.zto.com/fs21/M00/35/6A/CgRRhGFNaWKADJcoAACmLfaOt1w378.png) center center no-repeat;
    background-size: 100% 100%;
  }

  .icon-net-error {
    display: inline-block;
    width: 200rpx;
    height: 200rpx;
    background: url(https://fscdn.zto.com/fs21/M02/35/6A/CgRRhGFNaWKAHJraAADRH2w6S0k123.png) center center no-repeat;
    background-size: 100% 100%;
  }

  .refresh {
    display: inline-block;
    width: 326rpx;
    height: 80rpx;
    background: linear-gradient(139deg, #0659ee 0%, #0279ff 100%);
    border-radius: 42rpx;
    font-size: 32rpx;
    font-weight: bold;
    color: #fff;
    text-align: center;
    line-height: 80rpx;
    margin-top: 40rpx;
  }
  .text-de {
    width: 616rpx;
    font-family: PingFang SC;
    font-size: 24rpx;
    font-weight: 400;
    line-height: 36rpx;
    text-align: center;
    color: #999da3;
    margin-top: 24rpx;
  }
}
</style>
