<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2023-11-07 10:09:06
-->
<template>
  <block>
    <view v-if="(tabIndex === 0 || tabIndex === 1) && Number(sheetList.length)" class="result-list">
      <block v-for="(item, index) in sheetList" :key="index">
        <sheet-item ref="sheetItem" :item="item" @checkSheetOther="checkSheetOther($event, index)"></sheet-item>
      </block>
      <view v-if="dataType === 'query' && notMore" class="not-more">
        <view>没找到你的面单？</view>
        <view> 请检查店铺名称/电子面单账号/手机号是否正确，若仍无法查询请联系合作网点咨询具体信息</view>
      </view>
      <view v-if="dataType === 'user' && notMore" class="not-more">
        <view>-暂无更多-</view>
      </view>
    </view>
    <view v-if="tabIndex === 2 && Number(sheetList.length)" class="result-list">
      <block v-for="(item, index) in sheetList" :key="index">
        <view class="itemsd" @tap="clickProxyItem(item)">
          <view class="itemsd-head">{{ item.head }}</view>
          <view class="itemsd-right">
            <view class="itemsd-name ellipsis-multiline">
              {{ item.nameOne || '' }}<span class="itemsd-name-light">{{ item.nameTwo || '' }}</span
              >{{ item.nameThree || '' }}({{ item.sheetTotal || 0 }})
            </view>
            <view v-if="item.crmCustomerCode" class="itemsd-code">{{ item.crmCustomerCode }}</view>
          </view>
          <image
            class="right-icon"
            mode="aspectFit"
            src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
          ></image>
        </view>
      </block>
      <view v-if="dataType === 'user' && notMore" class="not-more">
        <view>-暂无更多-</view>
      </view>
    </view>
    <!-- 搜索未匹配 -->
    <view
      v-if="
        (firstLoad === false &&
          dataType === 'query' &&
          Number(sheetList.length) === 0 &&
          (tabIndex === 0 || tabIndex === 1)) ||
          (Number(sheetList.length) === 0 && tabIndex === 2 && firstLoad === false)
      "
      class="result-list"
    >
      <!-- :isRefresh="tabIndex === 2 ? true : false" -->
      <zto-list-empty
        v-if="tabIndex === 0 || tabIndex === 1"
        :bgColor="'#f5f8fc'"
        :titleColor="'#1F2835'"
        emptyText="未找到匹配结果"
        :detailEmptyText="'请检查店铺名称/电子面单账号/手机号是否正确，若仍无法查询请联系合作网点咨询具体信息'"
      ></zto-list-empty>
      <zto-list-empty
        v-if="tabIndex === 2"
        :bgColor="'#f5f8fc'"
        :titleColor="'#1F2835'"
        :emptyText="dataType === 'query' ? '未找到匹配结果' : '暂无分管的客户'"
        :detailEmptyText="dataType === 'query' ? '请检查客户名称/编码是否正确' : ''"
      ></zto-list-empty>
    </view>
  </block>
</template>

<script>
import sheetItem from './sheetItem'

export default {
  name: 'sheetList',
  components: { sheetItem },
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
        width: 550rpx;
        // line-height: 30rpx;
        // max-height: 70rpx;
        // line-height: 35rpx;
        text-align: left;
        color: #1f2835;
        // display: flex;
        // align-items: center;
        // justify-content: flex-start;
        overflow: hidden;
        .itemsd-name-light {
          color: #006aff;
        }
        &.ellipsis-multiline {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-overflow: ellipsis;
          // max-height: 70rpx; /* 设置为行高的两倍 */
          // line-height: 35rpx; /* 这里的行高应与下面p标签中的行高一致 */
        }
      }
      .itemsd-code {
        color: #999da3;
        margin-top: 12rpx;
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
