<template>
  <view class="share-sheet-list-wrap">
    <search
      class="search-area"
      @selectChannel="onSelectChannel"
      @confirm="confirmSearch"
      @change="changeSearchText"
    ></search>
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
    >
      <view v-if="Number(listData.length) && listData.length > 0" class="tab_list">
        <view v-for="(item, index) in listData" :key="index" class="items_card">
          <view class="share-info">
            <view class="share-sheet-info">
              <view class="share-sheet-info-wrap">
                <view class="platform-logo" :class="`platform-logo-` + item.eleSheetType"></view>
                <view class="share-sheet-detail">
                  <view class="share-sheet-name"
                    ><view class="share-sheet-name-text"
                      >{{ item.shopName ? item.shopName + '-' : '' }}{{ item.expressName ? item.expressName + '-' : ''
                      }}{{ item.siteName || item.siteCode || '' }}</view
                    ><view
                      class="share-sheet-status"
                      :class="item.shareStatus === 2 || item.shareStatus === 3 ? 'stop' : ''"
                      >{{
                        item.shareStatus === 1
                          ? '共享中'
                          : item.shareStatus === 2
                          ? '停止共享'
                          : item.shareStatus === 3
                          ? '删除共享'
                          : ''
                      }}</view
                    ></view
                  >
                  <view v-if="item.electricCode" class="share-sheet-account">{{ item.electricCode }}</view>
                </view>
              </view>
            </view>
            <view class="share-sheet-text"
              >面单余额：{{
                item.shareFrom === 2 ? '无限额' : !item.shareNum && item.shareNum !== 0 ? '-' : item.shareNum
              }}</view
            >
            <view class="share-sheet-text"
              >对方账号：{{ item.useRemark || item.shareUserName || '-' }} {{ item.mobile || '-' }}</view
            >
            <view class="share-sheet-text">
              <view>对方店铺：</view>
              <!--              <view>{{ item.useUserShopName ? richTextNodes(item.useUserShopName) : '-' }}</view>-->
              <rich-text v-if="item.useUserShopName" :nodes="richTextNodes(item.useUserShopName)"></rich-text>
              <!--              <view v-if="item.useUserShopName" v-html="richTextNodes(item.useUserShopName)"></view>-->
              <view v-else>-</view>
            </view>
          </view>
          <view class="btn-list">
            <view class="btn-list-left">
              <view v-if="item.shareStatus === 1" type="text" class="stop-btn" @tap.stop.prevent="stopShare(item, 1)"
                >停用</view
              >
            </view>
            <view class="btn-list-right">
              <view
                v-if="item.shareStatus === 2 || item.shareStatus === 3"
                class="default-btn"
                @tap.stop.prevent="deleteShare(item, 3)"
                >删除共享</view
              >
              <view
                v-if="item.shareStatus === 2 || item.shareStatus === 3"
                class="default-btn"
                @tap.stop.prevent="openShare(item, 2)"
                >开启共享</view
              >
              <view v-if="item.shareStatus === 1" class="default-btn" @tap.stop.prevent="setRemark(item)"
                >添加备注</view
              >
              <view v-if="item.shareStatus === 1" class="default-btn" @tap.stop.prevent="setShareNumber(item)"
                >共享额度</view
              >
              <view class="default-btn" @tap.stop.prevent="goShareDetail(item)">共享明细</view>
            </view>
          </view>
        </view>
      </view>
      <view v-else class="tab_list">
        <zto-list-empty emptyText="暂无数据"></zto-list-empty>
      </view>
    </mescroll-uni>
    <view class="footer">
      <view class="bottom-list">
        <view class="bottom-search-btn" @tap="goSearch">
          <image
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:a383f96e4c5f4d77938fcb9c1142268f.png"
            class="search-icon"
          />
          <view class="search-text">单号查询</view>
        </view>
        <view class="bottom-default-btn" @tap.stop.prevent="goShareShop">
          共享店铺面单
        </view>
        <view class="bottom-primary-btn" @tap.stop.prevent="goShareSheet">
          共享面单
        </view>
      </view>
    </view>
    <set-remark-pop
      v-if="setRemarkVisible"
      :model="objInfo"
      @close="closeSetRemark"
      @success="refreshData"
    ></set-remark-pop>
    <set-share-number-pop
      v-if="setShareNumberVisible"
      :model="objInfo"
      @close="closeSetShareNumber"
      @success="refreshData"
    />
  </view>
</template>
<script>
import { changeShareStatusApi, pageShareElectronicOutListApi } from '@/api/shareSheet/index'
import search from './search.vue'
import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'
import SetRemarkPop from './set-remark-pop.vue'
import SetShareNumberPop from './set-share-number-pop.vue'

export default {
  name: 'shareSheetList',
  components: { SetShareNumberPop, SetRemarkPop, MescrollUni, search },
  data() {
    return {
      strings: '<div style="text-align:center;">sssss</div>',
      pageName: 'shareSheetList',
      pageNum: 1,
      pageSize: 6,
      searchText: '',
      channel: null,
      selectH: 0,
      maskVisible: false,
      mescroll: null,
      upOptions: {
        auto: false,
        textLoading: '加载中 ...', // 上拉加载中的文本
        textNoMore: '- 没有更多了 -', // 没有更多数据的提示文本
        page: { num: 0, size: 6 }, // 默认值
        noMoreSize: 2, // 如果列表已无数据,可设置列表的总数量要大于5条才显示无更多数据;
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
      listData: [],
      objInfo: {},
      setRemarkVisible: false,
      setShareNumberVisible: false
    }
  },
  onLoad(options) {
    // #ifdef H5
    this.isBottom = 126
    // #endif
  },
  onShow() {
    setTimeout(() => {
      this.mescroll && this.mescroll.scrollTo(0)
      this.mescroll && this.mescroll.triggerDownScroll()
    }, 500)
    this.pageNum = 1
    this.getList()
    // this.getList()
  },
  methods: {
    richTextNodes(text) {
      let html = ''
      let lastIndex = 0 // 上次匹配结束的位置
      const index = text.indexOf(this.searchText, lastIndex) // 查找关键字的位置
      if (index !== -1) {
        // 如果找到关键字
        if (index > 0) {
          // 如果关键字前面有内容，先添加这部分内容
          html = `<span>${text.slice(lastIndex, index)}</span>`
        }
        html += `<span style="color: #006AFF">${this.searchText}</span>` // 添加高亮部分
        lastIndex = index + this.searchText.length // 更新查找的起始位置
      }
      if (lastIndex < text.length) {
        // 添加剩余内容
        html += `<span>${text.slice(lastIndex)}</span>`
      }
      return html
    },
    goSearch() {
      uni.navigateTo({
        url: '/my/searchShareSheet/searchShareSheet'
      })
    },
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
      setTimeout(() => {
        this.mescroll && this.mescroll.scrollTo(0)
        this.mescroll && this.mescroll.triggerDownScroll()
      }, 800)
      this.pageNum = 1
      this.pageSize = 6
      this.channel = e.channel
      this.getList()
    },
    changeSearchText(data) {
      this.searchText = data
    },
    confirmSearch(data) {
      setTimeout(() => {
        this.mescroll && this.mescroll.scrollTo(0)
        this.mescroll && this.mescroll.triggerDownScroll()
      }, 800)
      this.searchText = data
      this.pageNum = 1
      this.pageSize = 6
      this.getList()
    },
    getList() {
      console.log('getList=====')
      console.log('this.pageNum', this.pageNum)
      uni.showLoading({
        mask: true
      })
      pageShareElectronicOutListApi({
        current: this.pageNum,
        pageSize: this.pageSize,
        shareStatus: this.channel,
        keyword: this.searchText
      })
        .then(res => {
          uni.hideLoading({ noConflict: true })
          console.log('res.list ==>', res.list)
          const result = res.list ? res.list : {}
          let content = this.listData
          if (this.pageNum === 1) {
            content = []
            this.mescroll && this.mescroll.scrollTo(0)
          }
          let list = result || []
          const isArr = list && Array.isArray(list)
          list = isArr ? list : []
          this.total = res.total
          setTimeout(() => {
            this.listData = content.concat(list)
            this.mescroll.endByPage(isArr ? list.length : 0, res.total)
          }, 500)
          // if (this.refreshing) {
          //   this.listData = []
          //   this.refreshing = false
          // }
          // this.listData = this.listData.concat(res.list)
          // console.log('this.listData====>', this.listData)
          // this.finished = this.listData.length >= res.total
        })
        .catch(() => {
          this.mescroll.endByPage(0, 0)
        })
        .finally(() => {
          this.loading = false
        })
    },
    setRemark(item) {
      this.objInfo = item
      this.setRemarkVisible = true
    },
    closeSetRemark() {
      this.setRemarkVisible = false
    },
    refreshData() {
      setTimeout(() => {
        this.mescroll && this.mescroll.triggerDownScroll()
      }, 800)
      this.pageNum = 1
      this.pageSize = 6
      this.getList()
    },
    setShareNumber(item) {
      this.objInfo = item
      this.setShareNumberVisible = true
    },
    closeSetShareNumber() {
      this.setShareNumberVisible = false
    },
    changeShareStatus(data, type) {
      changeShareStatusApi({
        operateType: type,
        shareAccount: data.shareUserName,
        electronicAccount: data.electricCode,
        vendorCode: data.vendorCode,
        expressNo: data.expressNo,
        expressName: data.expressName,
        shopId: data.shopId,
        siteCode: data.siteCode,
        siteName: data.siteName,
        eorderType: data.eleSheetType,
        originalShareType: data.shareFrom,
        operateChannel: 1
      }).then(res => {
        if (res.status) {
          uni.showToast({
            title: '操作成功！',
            mask: true,
            icon: 'none'
          })
          this.refreshData()
        } else {
          uni.showToast({
            title: res.message,
            mask: true,
            icon: 'none'
          })
        }
      })
    },
    stopShare(data, type) {
      uni.showModal({
        title: '确定要停止共享吗？',
        content: '停止共享后对方将无法获取该电子面单账号下的单号，共享的单号余额将立即被回收',
        cancelText: '取消',
        confirmText: '确定',
        confirmColor: '#006AFF',
        cancelColor: '#999DA3',
        success: res => {
          if (res.confirm) {
            this.changeShareStatus(data, type)
          } else {
            console.log('用户取消了绑单')
          }
        }
      })
    },
    deleteShare(data, type) {
      uni.showModal({
        title: '提示',
        content: '确定要删除共享吗？',
        cancelText: '取消',
        confirmText: '确定',
        confirmColor: '#006AFF',
        cancelColor: '#999DA3',
        success: res => {
          if (res.confirm) {
            this.changeShareStatus(data, type)
          } else {
            console.log('用户取消了绑单')
          }
        }
      })
    },
    openShare(data, type) {
      uni.showModal({
        title: '',
        content: '确定开启面单共享？',
        cancelText: '取消',
        confirmText: '确定',
        confirmColor: '#006AFF',
        cancelColor: '#999DA3',
        success: res => {
          if (res.confirm) {
            this.changeShareStatus(data, type)
          } else {
            console.log('用户取消了绑单')
          }
        }
      })
    },
    goShareShop() {
      uni.navigateTo({
        url: '/my/shareShopSheet/shareShopSheet'
      })
    },
    goShareSheet() {
      uni.navigateTo({
        url: '/my/shareSheet/shareSheet'
      })
    },
    goShareDetail(item) {
      uni.navigateTo({
        url: `/my/shareDetail/shareDetail?sheet=${JSON.stringify(item)}`
      })
    }
  }
}
</script>
<style scoped lang="scss">
.search-area {
  position: fixed;
  z-index: 100;
}
.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  padding-bottom: env(safe-area-inset-bottom);
  background-color: #ffffff;
  .bottom-list {
    display: flex;
    align-items: center;
    justify-content: space-evenly;

    padding: 20rpx 0;
    .bottom-search-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      .search-icon {
        width: 50rpx;
        height: 50rpx;
      }
      .search-text {
        font-size: 24rpx;
        color: #1f2835;
      }
    }
    .bottom-default-btn {
      text-align: center;
      border-radius: 44rpx;
      border: 2rpx solid #e0e1e3;
      width: 260rpx;
      padding: 20rpx 0;
      font-size: 32rpx;
      color: #1f2835;
    }
    .bottom-primary-btn {
      text-align: center;
      border-radius: 44rpx;
      background-color: #006aff;
      padding: 20rpx 0;
      width: 260rpx;
      font-size: 32rpx;
      color: #ffffff;
    }
  }
}

.tab_list {
  padding: 20rpx;
  .items_card {
    margin-bottom: 20rpx;
    background-color: #ffffff;
    border-radius: 20rpx;
    .btn-list {
      padding: 20rpx 28rpx;
      display: flex;
      align-items: center;
      justify-content: space-between;
      .btn-list-left {
        .stop-btn {
          font-size: 24rpx;
          color: #999da3;
        }
      }
      .btn-list-right {
        display: flex;
        align-items: center;
        .default-btn {
          padding: 12rpx 28rpx;
          margin-left: 24rpx;
          border-radius: 44rpx;
          border: 1rpx solid #e0e1e3;
          font-size: 24rpx;
          color: #1f2835;
        }
      }
    }
    .share-info {
      padding-bottom: 12rpx;
      border-bottom: 1rpx solid #ebeced;
      .share-sheet-text {
        padding: 0 28rpx 12rpx 28rpx;
        font-size: 24rpx;
        color: #5c626c;
        display: flex;
        align-items: center;
      }
      .share-sheet-info {
        padding: 34rpx 28rpx 24rpx 28rpx;
        .share-sheet-status {
          border-radius: 8rpx;
          border: 1rpx solid #ffb84d;
          padding: 2rpx 8rpx;
          font-size: 22rpx;
          font-weight: 600;
          color: #ff9900;
          &.stop {
            border: 1rpx solid #f16a70;
            color: #eb2a33;
          }
        }
        .share-sheet-info-wrap {
          display: flex;
          align-items: center;
          .platform-logo {
            width: 40rpx;
            height: 40rpx;
            background-size: 36rpx 36rpx;
          }
          .share-sheet-detail {
            padding-left: 10rpx;
            width: 100%;
            .share-sheet-name {
              font-size: 28rpx;
              font-weight: 600;
              color: #1f2835;
              display: flex;
              justify-content: space-between;
            }
            .share-sheet-name-text {
              flex: 1;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
            .share-sheet-account {
              font-size: 24rpx;
              padding-top: 4px;
              color: #999da3;
            }
          }
        }
      }
    }
  }
}
</style>
