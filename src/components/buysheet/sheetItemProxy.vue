<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2023-11-07 15:58:14
-->
<template>
  <view class="proxy-item" :class="item.isDisabled ? 'disabledBg' : ''" @tap="checkSheetOther(item)">
    <view class="head">
      <image
        class="platform-logo-img"
        :class="item.isDisabled ? 'disabledOpacity' : ''"
        :src="item.platformLogo"
        mode="aspectFit"
      />
    </view>
    <view class="proxy-right">
      <view class="proxy-top">
        <view class="head-left ellipsis" :class="item.isDisabled ? 'disabled' : ''"
          >{{ item.shopOne || '' }}<span v-if="item.shopTwo" class=" content-title-active">{{ item.shopTwo }}</span
          >{{ item.shopThree || '' }}-{{ item.siteName || '' }}</view
        >
      </view>

      <view class="proxy-ele" :class="item.isDisabled ? 'disabled' : ''">{{ item.eleNo }}</view>
      <view class="proxy-middle" :class="item.isDisabled ? 'disabled' : ''"
        >网点报价：{{
          (item.siteUnitPrice && item.settlementMode === 'spot') ||
          ((item.siteUnitPrice || item.siteUnitPrice === 0) && item.settlementMode === 'offlineMonthly')
            ? `¥${item.siteUnitPrice}`
            : '未设置'
        }}
        | 我的报价：{{
          (item.unitPrice && item.settlementMode === 'spot') ||
          ((item.unitPrice || item.unitPrice === 0) && item.settlementMode === 'offlineMonthly')
            ? `¥${item.unitPrice}`
            : '未设置'
        }}</view
      >
      <view v-if="!item.isDisabled" class="tags">
        <view style="color: #006aff;fontSize: 22rpx;background: #E6F0FF;borderRadius: 4rpx;">现结</view>
        <view
          v-if="item.salesmanName"
          style="color: #006aff;fontSize: 22rpx;background: #E6F0FF;borderRadius: 4rpx;marginLeft:16rpx;"
          >分润</view
        >
        <view v-else style="color: #1F2835;fontSize: 22rpx;background: #F2F3F5;borderRadius: 4rpx;marginLeft:16rpx;"
          >不分润</view
        >
      </view>
      <view v-else class="tags">
        <span v-if="item.settlementMode === 'offlineMonthly'" style="color: #EB2A33;fontSize: 24rpx;"
          >线下结算的面单不可代客户充值</span
        >
        <span v-else style="color: #EB2A33;fontSize: 24rpx;">未设置报价的面单不可代客户充值</span>
      </view>
    </view>
    <view class="proxy-left">
      <view v-if="!source" class="yuan">
        <zto-radio :checked="item.isSelect" :size="'middle'" :disabled="item.isDisabled" />
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'sheetItemProxy',
  props: {
    source: {
      type: String,
      default: ''
    },
    item: {
      type: Object,
      default() {
        return {}
      }
    }
  },
  data() {
    return {}
  },
  onLoad() {},
  onShow() {},
  methods: {
    checkSheetOther(item) {
      if (item.isDisabled) return
      if (this.source === 'selectedAlert') return
      this.$emit('checkSheetOther', item)
    },
    deleteSheet(item) {
      this.$emit('deleteSheet', item)
    },
    clickProxySingle(item) {
      if (item.isDisabled) return
      this.$emit('clickProxySingle', item)
    }
  }
}
</script>
<style lang="scss" scoped>
.disabled {
  color: #c2c4c8 !important;
}
.disabledOpacity {
  opacity: 0.7 !important;
}
.disabledBg {
  color: #fafafa !important;
}
.proxy-bottom-btn {
  border: 2rpx solid #e0e1e3 !important;
}

.proxy-item {
  width: 690rpx;

  margin: 0 auto;
  margin-top: 20rpx;
  display: flex;
  align-items: center;
  flex-direction: row;
  background: #fff;
  border-radius: 20rpx;
  padding-top: 20rpx;
  padding-bottom: 24rpx;
  box-sizing: border-box;
  .head {
    width: 84rpx;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: row;
    .platform-logo-img {
      width: 48rpx;
      height: 48rpx;
    }
  }
  .proxy-right {
    flex: 1;
    background: #fff;
    border-radius: 20rpx;
    .proxy-top {
      width: 550rpx;
      display: flex;
      align-items: center;
      flex-direction: row;
      color: #1f2835;
      font-size: 28rpx;

      .head-left {
        width: 550rpx;
        color: #1f2835;
        .content-title-active {
          color: #006aff;
        }
        &.ellipsis {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }
    }
    .proxy-ele {
      font-family: PingFang SC;
      font-size: 24rpx;
      font-weight: normal;
      line-height: 32rpx;
      height: 32rpx;
      margin-top: 8rpx;
      color: #999da3;
    }
    .proxy-middle {
      font-family: PingFang SC;
      font-size: 24rpx;
      font-weight: normal;
      line-height: 32rpx;
      height: 32rpx;
      margin-top: 8rpx;
      color: #999da3;
    }
    .tags {
      height: 32rpx;
      margin-top: 16rpx;
      display: flex;
      align-items: center;
      & > view {
        box-sizing: border-box;
        padding-top: 3.5rpx;
        padding-bottom: 3.5rpx;
        padding-left: 8rpx;
        padding-right: 8rpx;
      }
    }
    // .proxy-bottom {
    //   padding: 30rpx 20rpx;
    //   margin-top: 24rpx;
    //   display: flex;
    //   justify-content: space-between;
    //   align-items: center;
    //   border-top: 1rpx solid #ebeced;
    //   .proxy-bottom-left {
    //     font-size: 28rpx;
    //     color: #999da3;
    //   }
    //   .proxy-bottom-right {
    //     width: 166rpx;
    //     height: 56rpx;
    //     box-sizing: border-box;
    //     border-radius: 44rpx;
    //     border: 2rpx solid #e0e1e3;
    //     display: flex;
    //     align-items: center;
    //     justify-content: center;
    //     font-size: 26rpx;
    //     color: #1f2835;
    //   }
    // }
  }
  .proxy-left {
    width: 52rpx;
    height: 100%;
    display: flex;
    align-items: center;
    flex-direction: row;
    .yuan {
      font-size: 32rpx;
      color: #999da3;
    }
  }
}
.ellipsis-multiline {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
