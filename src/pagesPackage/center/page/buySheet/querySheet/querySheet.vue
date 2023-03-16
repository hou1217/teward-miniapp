<template>
  <view class="query">
    <view class="query-header">
      <view class="query-box">
        <view class="query-icon"></view>
        <input type="text" class="query-input" placeholder="请输入要充值的店铺名称或面单账号" />
      </view>
    </view>
    <view class="query-result">
      <view v-if="!sheetList.length" class="result-history">
        <view class="history-title" :class="{ 'no-border': !sheetHistoryList.length }">历史记录</view>
        <view class="result-list">
          <view v-for="(item, index) in sheetHistoryList" :key="index" class="result-item" @tap="checkSheet(item)">{{
            item.platformId
          }}</view>
        </view>
      </view>
      <view class="result-list">
        <view v-for="(item, index) in sheetList" :key="index" class="result-item" @tap="checkSheet(item)">{{
          item.platformId
        }}</view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  components: {},
  data() {
    return {
      sheetList: [
        // {
        //   eleNo: '1',
        //   eleSheetType: '类型',
        //   platformId: '电子面单名称',
        //   desc: '中文类型'
        // },
        // {
        //   eleNo: '1',
        //   eleSheetType: '类型',
        //   platformId: '电子面单名称',
        //   desc: '中文类型'
        // },
        // {
        //   eleNo: '1',
        //   eleSheetType: '类型',
        //   platformId: '电子面单名称',
        //   desc: '中文类型'
        // },
        // {
        //   eleNo: '1',
        //   eleSheetType: '类型',
        //   platformId: '电子面单名称',
        //   desc: '中文类型'
        // },
        // {
        //   eleNo: '1',
        //   eleSheetType: '类型',
        //   platformId: '电子面单名称',
        //   desc: '中文类型'
        // },
        // {
        //   eleNo: '1',
        //   eleSheetType: '类型',
        //   platformId: '电子面单名称',
        //   desc: '中文类型'
        // },
        // {
        //   eleNo: '1',
        //   eleSheetType: '类型',
        //   platformId: '电子面单名称',
        //   desc: '中文类型'
        // },
        // {
        //   eleNo: '1',
        //   eleSheetType: '类型',
        //   platformId: '电子面单名称',
        //   desc: '中文类型'
        // }
      ],
      sheetHistoryList: [
        {
          eleNo: '1',
          eleSheetType: '类型',
          platformId: '电子面单名称-历史-历史',
          desc: '中文类型'
        },
        {
          eleNo: '1',
          eleSheetType: '类型',
          platformId: '电子面单名称-历史',
          desc: '中文类型'
        },
        {
          eleNo: '1',
          eleSheetType: '类型',
          platformId: '电子面单名称-历史',
          desc: '中文类型'
        },
        {
          eleNo: '1',
          eleSheetType: '类型',
          platformId: '电子面单名称-历史',
          desc: '中文类型'
        },
        {
          eleNo: '1',
          eleSheetType: '类型',
          platformId: '电子面单名称-历史',
          desc: '中文类型'
        },
        {
          eleNo: '1',
          eleSheetType: '类型',
          platformId: '电子面单名称-历史',
          desc: '中文类型'
        },
        {
          eleNo: '1',
          eleSheetType: '类型',
          platformId: '电子面单名称-历史',
          desc: '中文类型'
        },
        {
          eleNo: '1',
          eleSheetType: '类型',
          platformId: '电子面单名称-历史',
          desc: '中文类型'
        }
      ]
    }
  },
  onLoad() {},
  onShow() {},
  methods: {
    checkSheet(item) {
      console.log(item, 'item')
    }
  }
}
</script>
<style lang="scss">
.query {
  .query-header {
    padding: 10rpx 20rpx;
    background: #fff;
    border-bottom: 1px solid #eee;
    position: relative;
    z-index: 2;
    .query-box {
      display: flex;
      align-items: center;
      width: 710rpx;
      height: 70rpx;
      line-height: 70rpx;
      border-radius: 34rpx;
      background: #f3f3f3;
      padding: 0 28rpx;
      box-sizing: border-box;
      margin: 0 auto;
      .query-icon {
        width: 32rpx;
        height: 32rpx;
        background: url('https://fscdn.zto.com/fs21/M03/77/CA/CgRRhGQRhueAfTNPAAAGAaq5UI8090.png') no-repeat;
        background-size: 100%;
      }
      .query-input {
        flex: 1;
        font-size: 28rpx;
        padding: 14rpx;
        background: #f3f3f3;
      }
    }
  }
  .query-result {
    width: 100%;
    height: 100%;
    padding-top: 90rpx;
    box-sizing: border-box;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    overflow: auto;
    .history-title {
      padding: 35rpx 28rpx;
      font-size: 28rpx;
      line-height: 42rpx;
      color: #999;
      background: #fff;
      border-bottom: 1px solid #eee;
      &.no-border {
        border: 0;
      }
    }
    .result-list {
      background: #fff;
      padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
      .result-item {
        padding: 35rpx 28rpx;
        font-size: 28rpx;
        line-height: 42rpx;
        color: #333;
        border-bottom: 1px solid #eee;
      }
    }
  }
}
</style>
