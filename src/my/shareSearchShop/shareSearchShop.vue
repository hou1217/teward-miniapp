<script>
import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'

export default {
  name: 'search',
  components: { MescrollUni },
  data() {
    return {
      search: '',
      isFocus: false,
      selectH: 0,
      isShaiXuan: false,
      isInputSearch: false,
      listData: [{ index: 1 }, { index: 2 }],
      mescroll: null,
      upOptions: {
        auto: false,
        textLoading: '加载中 ...', // 上拉加载中的文本
        textNoMore: '- 没有更多了 -', // 没有更多数据的提示文本
        page: { num: 0, size: 6 }, // 默认值
        noMoreSize: 5, // 如果列表已无数据,可设置列表的总数量要大于5条才显示无更多数据;
        // 列表第一页无任何数据时,显示的空布局

        toTop: {
          // 回到顶部按钮,需配置src才显示
          bottom: 200, // 到底部的距离
          safearea: false
        },
        empty: {
          use: false // 是否启用
        }
      },
      downOptions: {
        auto: false
      },
      isBottom: 200,
      topH: 92,
      pageNum: 1,
      pageSize: 6
    }
  },
  methods: {
    // 初始方法
    initData(meScroll) {
      this.mescroll = meScroll
    },
    // 上拉加载回调
    upCallback(page) {
      this.pageNum = page.num
      this.pageSize = page.size
      this.getList()
    },
    // 下拉刷新回调
    downCallback() {
      this.mescroll.resetUpScroll()
    },
    onSelectChannel(e) {
      console.log(e)
      this.pageNum = 1
      this.pageSize = 6
      this.searchText = e.search
      this.channel = e.channel
      this.getList()
    },
    getList() {
      console.log('getList=====')
      this.mescroll.endByPage(0, 0)
    },
    clearSearch() {
      this.search = ''
    },
    selectShop(item) {
      this.$store.commit('SET_SELECT_SHOP', { data: '111111' })
      console.log(this.$store)
      uni.navigateBack({
        delta: 1
      })
    }
  }
}
</script>

<template>
  <view>
    <view class="search-wrap">
      <view class="search-input-wrap">
        <view class="search">
          <image
            class="search-img"
            src="https://fscdn.zto.com/fs41/M02/8A/25/CgRReWQQQK6AS0KrAAAFsPKuo5s995.png"
            mode="aspectFit"
          />
        </view>
        <input
          v-model="search"
          class="search-input"
          maxlength="500"
          confirm-type="search"
          placeholder="请选择要共享的店铺"
          placeholder-style="color: #B3B3B3;"
          @confirm="getList"
        />
        <view v-if="search" class="cancel-wrap" @tap="clearSearch">
          <image
            class="close-img"
            src="https://fscdn.zto.com/fs41/M0B/89/19/CgRRbWSbgd6ABgZDAAACtC9SMbY631.png"
            mode="aspectFit"
          />
        </view>
      </view>
    </view>
    <mescroll-uni
      ref="mescrollRef"
      :page="pageNum"
      :up="upOptions"
      :down="downOptions"
      :top="topH"
      :safearea="true"
      :showEmpty="false"
      :bottom="isBottom"
      @init="initData"
      @up="upCallback"
      @down="downCallback"
    >
      <view v-if="Number(listData.length)" class="tab_list">
        <view v-for="(item, index) in listData" :key="index" class="items_card" @tap.stop.prevent="selectShop(item)">
          <view class="share-info">
            <image
              class="share-platform-icon"
              src="https://fscdn.zto.com/fs41/M09/8D/C1/CgRReWQRkzaAYfcTAAAHI10q32Y713.png"
            ></image>
            <view class="share-shop-name">刘璟瑶的小店啊-松江五部</view>
          </view>
        </view>
      </view>
      <view v-else class="tab_list">
        <zto-list-empty emptyText="暂无数据"></zto-list-empty>
      </view>
    </mescroll-uni>
  </view>
</template>

<style scoped lang="scss">
.tab_list {
  .items_card {
    .share-info {
      display: flex;
      align-items: center;
      padding: 28rpx;
      background-color: #fff;
      border-bottom: 1rpx solid #ebeced;
      .share-platform-icon {
        width: 42rpx;
        height: 42rpx;
      }
      .share-shop-name {
        padding-left: 20rpx;
        font-size: 32rpx;
        font-weight: 600;
        color: #1f2835;
      }
    }
  }
}
.search-wrap {
  position: fixed;
  width: 750rpx;
  height: 90rpx;
  top: 0;
  left: 0;
  z-index: 10;
  box-sizing: border-box;
  padding: 11rpx 20rpx;
  display: flex;
  background-color: #ffffff;
  .search-input-wrap {
    position: relative;
    flex: 1;
    display: flex;
    align-items: center;
    height: 68rpx;
    border-radius: 33rpx;
    background: #f3f3f3;
    overflow: hidden;
    padding: 0 28rpx;
    .search {
      width: 32rpx;
      height: 32rpx;
      // #ifdef MP-WEIXIN
      margin-bottom: 7rpx;
      // #endif

      .search-img {
        width: 100%;
        height: 100%;
      }
    }

    .search-input {
      flex: 1;
      height: 68rpx;
      line-height: 68rpx;
      margin-left: 20rpx;
      box-sizing: border-box;
      font-size: 28rpx;
      color: #333;
      background: transparent;
      margin-right: 30rpx;
    }

    .cancel-wrap {
      position: relative;
      width: 48rpx;
      height: 68rpx;

      .close-img {
        position: absolute;
        width: 32rpx;
        height: 32rpx;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
      }
    }

    .flexCenter {
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .scanImage {
      width: 32rpx;
      height: 32rpx;
    }
  }
  .shaixuan-img {
    width: 36rpx;
    height: 36rpx;
  }
  .scan-wrap,
  .focus-btn {
    width: 80rpx;
    height: 68rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28rpx;
    color: #333;
    margin-left: 10rpx;
  }
}
</style>
