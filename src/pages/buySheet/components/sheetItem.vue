<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2023-11-07 15:58:14
-->
<template>
  <view class="result-item" @tap="checkSheetOther(item)">
    <view class="platform-logo">
      <image class="platform-logo-img" :src="item.platformLogo" mode="scaleToFill" />
    </view>
    <view class="content">
      <!-- <view class="content-title">{{ item.shopAndSiteName }}</view>
      <view class="content-de">{{ item.eleNo }}</view> -->
      <view class="content-title">
        <span>{{ item.shopOne }}</span
        ><span v-if="item.shopTwo" class=" content-title-active">{{ item.shopTwo }}</span
        ><span>{{ item.shopThree }}</span
        ><span>-</span
        ><span class="ellipsis" :class="item.shopTwo && item.isHightSite ? 'content-title-active' : ''">
          {{ item.siteName || '' }}</span
        >
      </view>
      <view class="content-de">
        <span>{{ item.eleOne }}</span
        ><span v-if="item.shopTwo" class="content-title-active">{{ item.eleTwo }}</span>
        <span>{{ item.eleThree }}</span>
      </view>
    </view>
    <image
      v-if="item.tabIndex === 0"
      class="arrow"
      src="https://fscdn.zto.com/fs21/M00/9D/A8/CgRRhWQO5n2AQI6qAAACZt_HDYE595.png"
      mode="scaleToFill"
    />
    <view v-if="item.tabIndex === 1 && !source" class="yuan">
      <zto-radio :checked="item.isSelect" :size="'middle'" />
    </view>
    <view v-if="item.tabIndex === 1 && source === 'selectedAlert'" class="clear" @click.stop="deleteSheet(item)">
      <image
        class="clear-img"
        style="width:28rpx;height:28rpx;"
        src="https://fscdn.zto.com/pubucket/dfs1407360564386406401/named/e514a6046f2b4dd599503a5f0b61d8c9.png"
        mode="aspectFit"
      />
    </view>
  </view>
</template>

<script>
export default {
  name: 'sheetItem',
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
      if (this.source === 'selectedAlert') return
      this.$emit('checkSheetOther', item)
    },
    deleteSheet(item) {
      this.$emit('deleteSheet', item)
    }
  }
}
</script>
<style lang="scss" scoped>
.result-item {
  width: 750rpx;
  padding: 24rpx 32rpx;
  box-sizing: border-box;
  font-size: 28rpx;
  line-height: 40rpx;
  color: #1f2835;
  background: #f2f3f5;
  border-bottom: 1rpx solid #f5f5f6;

  display: flex;
  align-items: center;
  &:last-child {
    border: 0;
  }
  .platform-logo {
    width: 48rpx;
    height: 48rpx;
    border-radius: 24rpx;
    background: #f2f3f7;
    .platform-logo-img {
      width: 100%;
      height: 100%;
    }
  }
  .content {
    flex: 1;
    margin-left: 8rpx;
    .content-title {
      width: 530rpx;
      height: 32rpx;
      font-size: 28rpx;
      font-weight: 400;
      line-height: 32rpx;
      color: #1f2835;
      display: flex;
      align-items: center;
      /* 强制转换成一行显示 */
      white-space: nowrap;
      /* 去除超出盒子的文本 */
      overflow: hidden;
      /* 省略超出盒子的文本 */
      text-overflow: ellipsis;
      .ellipsis {
        /* 强制转换成一行显示 */
        white-space: nowrap;
        /* 去除超出盒子的文本 */
        overflow: hidden;
        /* 省略超出盒子的文本 */
        text-overflow: ellipsis;
      }
      .content-title-active {
        color: #006aff;
      }
    }
    .content-de {
      font-size: 24rpx;
      height: 32rpx;
      line-height: 32rpx;
      color: #999da3;
      margin-top: 8rpx;
      font-size: 24rpx;
      display: flex;
      align-items: center;
      .content-title-active {
        color: #006aff;
      }
    }
  }
  .arrow {
    display: inline-block;
    width: 36rpx;
    height: 36rpx;
  }
  .yuan {
    font-size: 32rpx;
    color: #999da3;
  }
  .clear {
    width: 40rpx;
    height: 40rpx;
    position: relative;
    .clear-img {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
    }
  }
}
</style>
