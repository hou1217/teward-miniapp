<template>
  <view class="query">
    <view class="query-header">
      <view class="query-box">
        <view class="query-icon"></view>
        <input type="text" class="query-input" placeholder="请输入合作网点" />
      </view>
    </view>
    <view class="query-result">
      <view class="result-list">
        <view v-for="(item, index) in siteList" :key="index" class="result-item" @tap="checkSite(item)">{{
          item.siteName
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
      siteList: [
        {
          siteName: '青浦城区',
          siteCode: '02100'
        },
        {
          siteName: '青浦城区',
          siteCode: '02100'
        },
        {
          siteName: '青浦城区',
          siteCode: '02100'
        },
        {
          siteName: '青浦城区',
          siteCode: '02100'
        },
        {
          siteName: '青浦城区',
          siteCode: '02100'
        },
        {
          siteName: '青浦城区',
          siteCode: '02100'
        },
        {
          siteName: '青浦城区',
          siteCode: '02100'
        },
        {
          siteName: '青浦城区',
          siteCode: '02100'
        },
        {
          siteName: '青浦城区',
          siteCode: '02100'
        },
        {
          siteName: '青浦城区',
          siteCode: '02100'
        },
        {
          siteName: '青浦城区',
          siteCode: '02100'
        },
        {
          siteName: '青浦城区',
          siteCode: '02100'
        },
        {
          siteName: '青浦城区',
          siteCode: '02100'
        },
        {
          siteName: '青浦城区',
          siteCode: '02100'
        },
        {
          siteName: '青浦城区',
          siteCode: '02100'
        },
        {
          siteName: '青浦城区',
          siteCode: '02100'
        },
        {
          siteName: '青浦城区',
          siteCode: '02100'
        },
        {
          siteName: '青浦城区',
          siteCode: '02100'
        },
        {
          siteName: '青浦城区',
          siteCode: '02100'
        },
        {
          siteName: '青浦城区',
          siteCode: '02100'
        },
        {
          siteName: '青浦城区',
          siteCode: '02100'
        }
      ]
    }
  },
  onLoad() {},
  onShow() {},
  methods: {
    checkSite(item) {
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
