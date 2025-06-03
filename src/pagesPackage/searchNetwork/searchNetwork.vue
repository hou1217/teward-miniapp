<template>
  <view class="searchNetwrap">
    <view class="searchheader">
      <view class="search-inner">
        <image
          class="searchImage"
          src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/eda51f4b59a54865a19ccf25c16f9d48.png"
        ></image>
        <input
          v-model.trim="searchKeyword"
          type="text"
          class="searchInput"
          confirm-type="search"
          placeholder-class="placeholder24"
          placeholder="请入网点名称"
          @confirm="onSearchKeyword"
        />
        <view v-if="searchKeyword" class="search-text" @tap="onSearchKeyword">搜索</view>
      </view>
    </view>

    <view class="searchcontent">
      <view class="netlist">
        <view v-for="(item, index) in searchList" :key="index" class="netone" @click="onSelectNet(item)">
          <view class="nettitle"
            ><text>{{ item.siteName }}</text></view
          >
          <view class="adressde">
            <text>{{ item.sitePhone }}</text>
            <text>{{ item.siteAddress }}</text>
          </view>
        </view>
      </view>
      <view class="nonet">
        <text>没有想合作的网点？拨打021-60775577 进行咨询</text>
      </view>
    </view>
  </view>
</template>

<script>
import { querySitesByFullName } from '@/api/applyFaceSheet/applyFaceSheet.api.js'

export default {
  data() {
    return {
      searchKeyword: '',
      searchList: [],
      currentPage: 1,
      pageSize: 12,
      total: 0
    }
  },
  onLoad(options) {
    if (options?.mode === '1') {
      const recommendSite = uni.getStorageSync('recommendSite')
      if (recommendSite?.length > 0) this.searchList = recommendSite
    }
  },
  onShow() {},
  onReachBottom() {
    if (this.total > this.currentPage * this.pageSize) {
      this.currentPage++
      this.haddleGetSitesByFullName()
    }
  },
  methods: {
    onSearchKeyword() {
      if (this.searchKeyword.length > 0) {
        this.currentPage = 1
        this.haddleGetSitesByFullName()
      }
    },
    async haddleGetSitesByFullName() {
      const { status, result, message } = await querySitesByFullName({
        fullName: this.searchKeyword,
        pageSize: 12,
        current: this.currentPage
      })
      if (status) {
        const resultTemp = result || {}
        if (this.currentPage === 1) {
          this.searchList = resultTemp.list || []
        } else {
          this.searchList = [...this.searchList, ...resultTemp.list]
        }
        console.log('this.searchList', this.searchList)
        this.total = resultTemp.total
      } else {
        uni.showToast(message)
      }
    },
    onSelectNet(item) {
      const lastPage = getCurrentPages()[getCurrentPages().length - 2]
      lastPage.$vm.netWork = item
      uni.navigateBack({
        delta: 1
      })
    }
  }
}
</script>

<style lang="scss">
page {
  background: #ffffff;
}
.searchNetwrap {
  width: 100%;
  box-sizing: border-box;
  .searchheader {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    padding: 45rpx 28rpx 16rpx;
    box-sizing: border-box;
    border-bottom: 1rpx solid #e6e6e6;
    background: #ffffff;
    z-index: 999;
    .search-inner {
      position: relative;
      width: 100%;
      display: flex;
      align-items: center;
      .search-text {
        padding-left: 28rpx;
      }
      &.hasInput {
        width: 87%;
      }
      .searchImage {
        position: absolute;
        top: 20rpx;
        left: 30rpx;
        width: 30rpx;
        height: 30rpx;
      }
      .searchInput {
        border-radius: 36rpx;
        height: 68rpx;
        padding-left: 70rpx;
        font-size: 28rpx;
        background-color: #f6f6f6;
        flex: 1;
      }
      .scanImage {
        position: absolute;
        top: 6rpx;
        right: 20rpx;
        width: 60rpx;
        z-index: 1000;
      }
    }
  }

  .searchcontent {
    width: 100%;
    padding-top: 130rpx;

    .netlist {
      width: 100%;
      .netone {
        width: 100%;
        border-bottom: 1rpx solid #e6e6e6;
        padding: 20rpx 28rpx;
        box-sizing: border-box;
        .nettitle {
          width: 100%;
          font-size: 32rpx;
          color: #333333;
          line-height: 46rpx;
          .netarea {
            color: #0659ee;
          }
        }
        .adressde {
          width: 100%;
          line-height: 40rpx;
          font-size: 28rpx;
          color: #999999;
          margin-top: 12rpx;
        }
      }
    }
    .nonet {
      width: 500rpx;
      line-height: 40rpx;
      color: #999999;
      font-size: 28rpx;
      margin: 0 auto;
      margin-top: 32rpx;
      text-align: center;
    }
  }
}
</style>
