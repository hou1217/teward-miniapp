<template>
  <block>
    <view v-if="Number(sheetList.length)" class="result-list">
      <view v-for="(item, index) in sheetList" :key="index" class="result-item" @tap="checkSheetOther(item)">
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
      <view v-if="dataType === 'query' && notMore" class="not-more">
        <view>没找到你的面单？</view>
        <view> 请检查店铺名称/电子面单账号/手机号是否正确，若仍无法查询请联系合作网点咨询具体信息</view>
      </view>
      <view v-if="dataType === 'user' && notMore" class="not-more">
        <view>-暂无更多-</view>
      </view>
    </view>
    <!-- 搜索未匹配 -->
    <view v-if="firstLoad === false && dataType === 'query' && Number(sheetList.length) === 0" class="result-list">
      <zto-list-empty
        :bgColor="'#fff'"
        :titleColor="'#1F2835'"
        emptyText="未找到匹配结果"
        detailEmptyText="请检查店铺名称是否正确，或重新通过面单账号+服务网点的方式查找，或联系网点确认店铺名称录入是否有误"
      ></zto-list-empty>
    </view>
    <!-- 没有绑定面单、没有充值过新手指引 -->
    <view v-if="firstLoad === false && dataType === 'user' && Number(sheetList.length) === 0" class="result-list">
      <guide-con ref="guideCon"></guide-con>
    </view>
  </block>
</template>

<script>
import guideCon from './guideCon'

export default {
  name: 'sheetList',
  components: { guideCon },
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
    checkSheetOther(item) {
      this.$emit('checkSheetOther', item)
    }
  }
}
</script>
<style lang="scss" scoped>
.result-list {
  background: #fff;
  margin-bottom: calc(env(safe-area-inset-bottom));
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
  .not-more {
    width: 616rpx;
    margin: 0 auto;
    padding: 32rpx 0 0;
    text-align: center;
    line-height: 36rpx;
    color: #999;
    font-family: PingFang SC;
    font-size: 24rpx;
    color: #999da3;
  }
}
</style>
