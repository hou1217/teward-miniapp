<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2023-11-07 10:09:06
-->
<template>
  <block>
    <view v-if="Number(sheetList.length)" class="result-list">
      <block v-for="(item, index) in sheetList" :key="index">
        <sheet-item-proxy
          ref="sheetItemProxy"
          :item="item"
          @checkSheetOther="checkSheetOther($event, index)"
        ></sheet-item-proxy>
      </block>
      <view v-if="dataType === 'user' && notMore" class="not-more">
        <view>-暂无更多-</view>
      </view>
    </view>
    <!-- 搜索未匹配 -->
    <view v-if="firstLoad === false && Number(sheetList.length) === 0" class="result-list">
      <zto-list-empty
        :bgColor="'#f5f8fc'"
        :titleColor="'#1F2835'"
        :emptyText="dataType === 'query' ? '未找到匹配结果' : '当前客户没有面单'"
        :detailEmptyText="dataType === 'query' ? '请检查客户信息是否正确' : ''"
      ></zto-list-empty>
    </view>
  </block>
</template>

<script>
import sheetItemProxy from './sheetItemProxy'
export default {
  name: 'proxySheetList',
  components: { sheetItemProxy },
  props: {
    sheetList: {
      type: Array,
      default: () => []
    },
    firstLoad: {
      type: Boolean,
      default: true
    },
    dataType: {
      type: String,
      default: ''
    },
    tabIndex: {
      type: Number,
      default: -1
    },
    notMore: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {}
  },
  onLoad() {},
  onShow() {},
  methods: {
    checkSheetOther(item, index) {
      this.$emit('checkSheetOther', item, index)
    },
    refresh() {
      this.$emit('refresh')
    },
    clickProxyItem(item) {
      this.$emit('clickProxyItem', item)
    }
  }
}
</script>
<style lang="scss" scoped>
.result-list {
  // background: #fff;
  background: #f5f8fc;
  margin-bottom: calc(env(safe-area-inset-bottom));
  .itemsd {
    display: flex;
    align-items: center;
    padding-left: 32rpx;
    padding-right: 32rpx;
    position: relative;
    background: #fff;
    &::after {
      position: absolute;
      left: 32rpx;
      right: 0;
      bottom: 0;
      content: '';
      height: 1rpx;
      border-bottom: 1rpx solid #f5f5f6;
    }
    .itemsd-head {
      width: 60rpx;
      height: 60rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 32rpx;
      font-weight: 500;
      color: #006aff;
      border-radius: 30rpx;
      background: #e6f0ff;
    }
    .itemsd-right {
      flex: 1;
      padding-top: 24rpx;
      padding-bottom: 24rpx;
      font-size: 28rpx;
      padding-left: 16rpx;

      .itemsd-name {
        color: #1f2835;
        display: flex;
        align-items: center;
        .itemsd-name-light {
          color: #006aff;
        }
      }
      .itemsd-code {
        color: #999da3;
      }
    }
    .right-icon {
      width: 44rpx;
      height: 44rpx;
    }
  }

  .not-more {
    width: 616rpx;
    margin: 0 auto;
    padding: 32rpx 0 0;
    text-align: center;
    line-height: 36rpx;
    font-family: PingFang SC;
    font-size: 24rpx;
    color: #999da3;
    background: #f5f8fc;
  }
}
.ellipsis {
  /* 强制转换成一行显示 */
  white-space: nowrap;
  /* 去除超出盒子的文本 */
  overflow: hidden;
  /* 省略超出盒子的文本 */
  text-overflow: ellipsis;
}
</style>
