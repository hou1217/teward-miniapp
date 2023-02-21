<template>
  <view class="searchNetwrap">
    <view class="searchheader">
      <view class="search-inner" :class="searchValue ? 'hasInput' : ''">
        <image class="searchImage" src="/static/pages/images/searchImage@3x.png"></image>
        <input
          v-model.trim="searchValue"
          type="text"
          class="searchInput"
          confirm-type="search"
          placeholder-class="placeholder24"
          placeholder="请入职网点名称"
          @input="onInput"
          @confirm="startSearch"
        />
      </view>
    </view>

    <view class="searchcontent">
      <view class="netlist">
        <view class="netone">
          <view class="nettitle"> <text class="netarea">青浦</text><text>—青浦一部</text> </view>
          <view class="adressde">
            <text>18217553898</text>
            <text>上海市青浦区华南路688号上海市青浦区华南路688号</text>
          </view>
        </view>
        <view class="netone">
          <view class="nettitle"> <text class="netarea">青浦</text><text>—青浦一部</text> </view>
          <view class="adressde">
            <text>18217553898</text>
            <text>上海市青浦区华南路688号上海市青浦区华南路688号</text>
          </view>
        </view>
        <view class="netone">
          <view class="nettitle"> <text class="netarea">青浦</text><text>—青浦一部</text> </view>
          <view class="adressde">
            <text>18217553898</text>
            <text>上海市青浦区华南路688号上海市青浦区华南路688号</text>
          </view>
        </view>
      </view>
      <view class="nonet">
        <text>没有想合作的网点？拨打021-6077577
        进行咨询</text>
      </view>
    </view>
  </view>
</template>

<script>
import { queryGoodsType } from '@/utils/certificationService'

export default {
  data() {
    return {
      searchValue: '',
      typeList: [],
      selectList: [],
      goodsTypeList: []
    }
  },
  onLoad() {
    // this.getQueryGoodsType()
  },
  onShow() {},
  methods: {}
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
