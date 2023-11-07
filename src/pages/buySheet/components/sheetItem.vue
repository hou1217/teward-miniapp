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
      <view class="content-title">{{ item.shopAndSiteName }}</view>
      <view class="content-de">{{ item.eleNo }}</view>
    </view>
    <image
      class="arrow"
      src="https://fscdn.zto.com/fs21/M00/9D/A8/CgRRhWQO5n2AQI6qAAACZt_HDYE595.png"
      mode="scaleToFill"
    />
  </view>
</template>

<script>
export default {
  name: 'sheetItem',
  props: {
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
      this.$emit('checkSheetOther', item)
    }
  }
}
</script>
<style lang="scss" scoped>
.result-item {
  padding: 24rpx 32rpx;
  font-size: 28rpx;
  line-height: 40rpx;
  color: #1f2835;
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
      width: 450rpx;
      height: 32rpx;
      line-height: 32rpx;
      color: #1f2835;
      /* 强制转换成一行显示 */
      white-space: nowrap;
      /* 去除超出盒子的文本 */
      overflow: hidden;
      /* 省略超出盒子的文本 */
      text-overflow: ellipsis;
    }
    .content-de {
      font-size: 24rpx;
      height: 32rpx;
      line-height: 32rpx;
      color: #999da3;
      margin-top: 8rpx;
    }
  }
  .arrow {
    display: inline-block;
    width: 36rpx;
    height: 36rpx;
  }
}
</style>
