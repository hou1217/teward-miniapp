<template>
  <view class="site-select-list">
    <view class="topBox">
      <view class="search-wrap" :class="{ isFocus: isFocus }">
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
            :focus="isFocus"
            maxlength="500"
            confirm-type="search"
            placeholder="请输入网点关键字"
            :enableNative="false"
            placeholder-style="color: #B3B3B3;"
            @input="validateSearch"
            @confirm="handleSearch"
            @focus="focus"
          />
          <view v-if="search" class="cancel-wrap" @tap="clearWaybill">
            <image
              class="close-img"
              src="https://fscdn.zto.com/fs41/M0B/89/19/CgRRbWSbgd6ABgZDAAACtC9SMbY631.png"
              mode="aspectFit"
            />
          </view>
        </view>
        <view v-if="isFocus && search.length" class="focus-btn" @tap="handleSearch">
          <text>查询</text>
        </view>
        <view v-if="isFocus && !search.length" class="focus-btn" @tap="cancelSearch">
          <text>取消</text>
        </view>
      </view>
    </view>
    <mescroll-uni
      ref="mescrollRef"
      :page="pageName"
      :up="upOptions"
      :down="downOptions"
      :top="topH"
      :safearea="true"
      :showEmpty="false"
      :bottom="isBottom"
      @init="initData"
      @up="upCallback"
      @down="downCallback"
      @emptyclick="emptyclick"
    >
      <view v-if="Number(listData.length)" class="tab_list">
        <view class="items_card">
          <block v-for="(item, index) in listData" :key="index">
            <view class="site-col" @tap.stop="selectSite(item)">
              <view class="site-col-info">
                <view class="site-name">{{ item.siteName }}</view>
                <view class="site-info">
                  {{ item.mobileList && item.mobileList.length > 0 ? getMobile(item.mobileList) : '' }}
                  {{ item.siteAddress }}
                </view>
              </view>
            </view>
          </block>
        </view>
      </view>
      <view v-else class="tab_list">
        <zto-list-empty emptyText="暂无数据"></zto-list-empty>
      </view>
    </mescroll-uni>
  </view>
</template>
<script>
import { filterEmoji, filterSpace } from '@/utils/regExps'
import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'
import { querySitesByFullNameApi } from '@/api/storeShopOrder'

export default {
  components: { MescrollUni },
  data() {
    return {
      isFocus: false,
      search: '',
      pageName: 'siteSelectList',
      pageNum: 1,
      pageSize: 10,
      listData: [],
      //  上拉加载配置
      mescroll: null,
      upOptions: {
        auto: false,
        textLoading: '加载中 ...', // 上拉加载中的文本
        textNoMore: '- 没有更多了 -', // 没有更多数据的提示文本
        page: { num: 0, size: 10 }, // 默认值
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
      isBottom: 10,
      topH: 90,
      isLogin: false,
      currentItem: null,
      isLoading: false,
      total: 0,
      isFistLoading: true
    }
  },
  async onShow() {
    // 查询登陆情况
    const res = await this.$handleUserLogin()
    this.isLogin = !!res
    if (this.isLogin && this.isFistLoading) {
      // uni.showLoading({
      //   title: '加载中...',
      //   mask: true
      // })
      // await this.initDictData()
      setTimeout(() => {
        this.mescroll && this.mescroll.scrollTo(0)
        this.mescroll && this.mescroll.triggerDownScroll()
        this.isFistLoading = false
      }, 200)
      this.pageNum = 1
      this.getList()
    }
  },
  methods: {
    getMobile(list) {
      const mobiles = list.map(item => item.mobile)
      return mobiles.join('、')
    },
    selectSite(item) {
      console.log('选择的网点====', item)
      if (!item.mobileList || item.mobileList.length === 0) {
        uni.showToast({
          title: '该网点未绑定手机号',
          mask: true,
          icon: 'none'
        })
        return
      }
      const lastPage = getCurrentPages()[getCurrentPages().length - 2]
      lastPage.$vm.siteSelectChange(item, item.siteCode, item.siteName)
      uni.navigateBack({
        delta: 1
      })
    },
    getList() {
      uni.showLoading()
      querySitesByFullNameApi({
        current: this.pageNum,
        pageSize: this.pageSize,
        fullName: this.search
      })
        .then(res => {
          uni.hideLoading()
          console.log('res===', res)
          if (res.status) {
            this.total = (res.result && res.result.total) || 0
            setTimeout(() => {
              if (this.pageNum === 1) {
                this.listData = (res.result && res.result.list) || []
              } else {
                this.listData = this.listData.concat(res.result.list)
              }
              console.log('this.listData===', this.listData.length)
              console.log('this.total===', this.total)
              console.log('this.mescroll===', this.mescroll)
              this.mescroll.endByPage(this.listData.length, Math.ceil(this.total / this.pageSize))
            }, 500)
          } else {
            setTimeout(() => {
              this.mescroll.endByPage(this.listData.length, Math.ceil(this.total / this.pageSize))
            }, 500)
            uni.showToast({
              title: res.message,
              mask: true,
              icon: 'none'
            })
          }
        })
        .catch(err => {
          uni.hideLoading()
          this.mescroll.endByPage(this.listData.length, Math.ceil(this.total / this.pageSize))
        })
    },
    // 初始方法
    initData(mescroll) {
      this.mescroll = mescroll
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
    focus() {
      this.isFocus = true
    },
    validateSearch(e) {
      this.$nextTick(() => {
        // 表情空格过滤
        this.search = filterEmoji(filterSpace(e.target.value))
      })
    },
    handleSearch() {
      console.log('handleSearch')
      this.mescroll.scrollTo(0)
      this.mescroll.triggerDownScroll()
    },
    // 取消搜索
    cancelSearch() {
      this.isFocus = false
      this.search = ''
      if (this.search) {
        this.handleSearch()
      }
    },
    // 清空搜索运单条件
    clearWaybill() {
      this.$nextTick(() => {
        this.search = ''
        this.handleSearch()
      })
    }
  }
}
</script>
<style scoped lang="scss">
.site-col {
  background-color: #ffffff;
  padding: 32rpx 32rpx 0 32rpx;
  .site-col-info {
    padding-bottom: 32rpx;
    border-bottom: 1rpx solid #ededed;
    .site-name {
      font-size: 28rpx;
      font-weight: 500;
      color: #1f2835;
    }
    .site-info {
      font-size: 24rpx;
      padding-top: 16rpx;
      color: #999da3;
    }
  }
}
.topBox {
  position: fixed;
  left: 0;
  top: 0;
  width: 750rpx;
  background: #fff;
  height: 90rpx;
  z-index: 999;
}
.search-wrap {
  position: relative;
  width: 750rpx;
  height: 90rpx;
  box-sizing: border-box;
  padding: 11rpx 20rpx;
  display: flex;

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
      width: 68rpx;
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
