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
          maxlength="50"
          confirm-type="search"
          placeholder="请输入要共享的店铺"
          placeholder-style="color: #B3B3B3;"
          @input="searchShop"
          @confirm="onConfirmSearch"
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
    <view v-if="Number(list.length) && list.length > 0" class="tab_list">
      <view v-for="(item, index) in list" :key="index" class="items_card" @tap.stop.prevent="selectShop(item)">
        <view class="share-info">
          <image
            class="share-platform-icon"
            :src="
              options.from === 'other'
                ? `https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/platform-logo/${item.platformId}-icon.png`
                : `https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/platform-logo/${item.paltformId}-icon.png`
            "
          ></image>
          <view class="share-shop-name">
            <rich-text :nodes="richTextNodes(item)"></rich-text>
          </view>
        </view>
      </view>
    </view>
    <view v-else class="tab_list">
      <zto-list-empty emptyText="暂无数据"></zto-list-empty>
    </view>
  </view>
</template>
<script>
import dayjs from 'dayjs'
import { listShopsApi, pageCustomerShopApi } from '@/api/shareSheet'

export default {
  name: 'search',
  data() {
    return {
      search: '',
      isFocus: false,
      selectH: 0,
      isShaiXuan: false,
      isInputSearch: false,
      listData: [],
      pageNum: 1,
      pageSize: 6,
      options: {},
      list: [],
      allList: []
    }
  },
  onLoad(options) {
    this.options = options
    console.log(options)
    if (options.from === 'my') {
      this.getOwnList()
    }
  },
  methods: {
    richTextNodes(item) {
      const text = this.options.from === 'other' ? item.platformShopName : item.shopName
      let html = ''
      let lastIndex = 0 // 上次匹配结束的位置
      const index = text.indexOf(this.search, lastIndex) // 查找关键字的位置
      if (index !== -1) {
        // 如果找到关键字
        if (index > 0) {
          // 如果关键字前面有内容，先添加这部分内容
          html = `<span>${text.slice(lastIndex, index)}</span>`
        }
        html += `<span style="color: #006AFF">${this.search}</span>` // 添加高亮部分
        lastIndex = index + this.search.length // 更新查找的起始位置
      }
      if (lastIndex < text.length) {
        // 添加剩余内容
        html += `<span>${text.slice(lastIndex)}</span>`
      }
      return html
    },
    onConfirmSearch() {
      if (this.options.from === 'my') {
        this.searchShop()
        return
      }
      this.pageNum = 1
      this.pageSize = 6
      this.getList()
    },
    searchShop() {
      if (this.options.from === 'other') {
        this.pageNum = 1
        this.pageSize = 6
        this.getList()
        return
      }
      if (this.search.length >= 2) {
        this.list = this.allList.filter(item => item.shopName && item.shopName.includes(this.search))
        console.log('this.list====', this.list)
      } else {
        this.list = [...this.allList]
      }
    },
    getOwnList() {
      pageCustomerShopApi({
        current: 1,
        pageSize: 500
      }).then(res => {
        if (res.status) {
          this.list = res.list.filter(item => {
            // 非过期数据
            const isNotOverDate = dayjs().isBefore(dayjs(item.overDate))
            // 线上平台
            const isOnlinePlatform = !['OpenKDGJ', 'LocalOffline', 'JB'].includes(item.paltformId)
            // 仅支持 淘宝（包括1688）、抖音、PDD、快手
            const isSupport = ['TaoBao', 'LuBan', 'Pdd', 'KuaiShou'].includes(item.paltformId)

            return isNotOverDate && isOnlinePlatform && isSupport
          })
          this.allList = [...this.list]
          console.log('this.list====', this.list)
          console.log('this.allList====', this.allList)
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            duration: 2000
          })
        }
      })
    },
    getList() {
      console.log('getList=====')
      uni.showLoading({
        mask: true
      })
      listShopsApi({
        shopName: this.search,
        platformId: this.options.platform,
        excludeShopId: this.options.excludeShopId
      }).then(res => {
        uni.hideLoading({ noConflict: true })
        if (res.status) {
          this.list = res.result || []
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none'
          })
        }
      })
    },
    clearSearch() {
      this.search = ''
    },
    selectShop(item) {
      const lastPage = getCurrentPages()[getCurrentPages().length - 2]
      if (this.options.from === 'my') {
        lastPage.$vm.shopSelectChange(item)
        uni.navigateBack({
          delta: 1
        })
      } else {
        lastPage.$vm.otherShopSelectChange(item)
        uni.navigateBack({
          delta: 1
        })
      }
    }
  }
}
</script>
<style scoped lang="scss">
.tab_list {
  padding-top: 92rpx;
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
        border-radius: 50%;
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
