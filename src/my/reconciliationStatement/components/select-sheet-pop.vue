<template>
  <send-popup
    ref="selectSheet"
    class="select-sheet-pop"
    title="选择面单"
    :showClose="true"
    :isMh="true"
    :zIndex="1120"
    :hasTitleLine="true"
    :isSafeArea="true"
    height="70%"
    @close="close"
  >
    <template slot="content">
      <view class="content">
        <view class="search-wrap">
          <view class="search-area">
            <input
              v-model="account"
              :focus="focus"
              type="text"
              class="query-input"
              placeholder="请输入电子面单账号"
              placeholder-style="color: #C0C4CC;"
              @focus="searchFocus"
              @blur="searchBlur"
              @confirm="onSearchSheet"
            />
            <image
              v-if="account"
              class="clear-icon"
              src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/5ba793d2efae473ea5f162da968e311a.png"
              @tap.prevent.stop="clearSearchText"
            />
          </view>
          <view v-if="account || focus" class="search-btn" @tap="onSearchSheet">搜索</view>
        </view>
        <mescroll-uni
          ref="mescrollRef"
          class="init-wrapper"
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
          <view v-if="sheetList.length > 0" class="sheet-list">
            <view class="item">
              <view class="sheet-column" @tap="radioChange(9999, null)">
                <view class="sheet-column-left">
                  <image
                    class="all-sheet-icon"
                    src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/all-sheet.png"
                  />
                  <view class="all-sheet">全部面单</view>
                </view>
                <view class="sheet-column-right">
                  <image
                    v-if="!selectDefault.key"
                    class="check-icon"
                    src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gou-checked.png"
                  />
                </view>
              </view>
            </view>
            <view v-for="(item, index) in sheetList" :key="index" class="item">
              <view class="sheet-column" @tap="radioChange(index, item)">
                <view class="sheet-column-left">
                  <view :class="`platform-logo platform-logo-` + item.eOrderType"></view>
                  <view class="sheet-column-left-name">
                    <view class="name">{{ item.eleAccountName }}-{{ item.eleSiteName }}</view>
                    <view class="sheet-account"> <rich-text :nodes="richTextNodes(item)"></rich-text></view>
                  </view>
                </view>
                <view class="sheet-column-right">
                  <image
                    v-if="item.key === selectDefault.key"
                    class="check-icon"
                    src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gou-checked.png"
                  />
                </view>
              </view>
            </view>
          </view>
          <zto-list-empty v-else emptyText="暂无数据" />
        </mescroll-uni>
      </view>
    </template>
  </send-popup>
</template>
<script>
import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'
import { pageScalperEleAccountApi } from '@/api/customerBill'

export default {
  components: { MescrollUni },
  props: {
    pro: {
      type: String,
      default: ''
    },
    selectDefault: {
      type: Object,
      default: () => {
        return {}
      }
    },
    searchParams: {
      type: Object,
      default: () => {
        return {}
      }
    },
    text: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      pageName: 'selectSheetPop',
      sheetList: [],
      account: '',
      selectSheet: '',
      focus: false,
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
      topH: 210,
      downOptions: {
        auto: false
      },
      isBottom: 20,
      mescroll: null,
      pageNum: 1,
      pageSize: 10,
      total: 0
    }
  },
  computed: {},
  mounted() {
    this.open()
  },
  methods: {
    richTextNodes(item) {
      const text = item.eleAccount
      let html = ''
      let lastIndex = 0 // 上次匹配结束的位置
      const index = text.indexOf(this.account, lastIndex) // 查找关键字的位置
      if (index !== -1) {
        // 如果找到关键字
        if (index > 0) {
          // 如果关键字前面有内容，先添加这部分内容
          html = `<span>${text.slice(lastIndex, index)}</span>`
        }
        html += `<span style="color: #006AFF">${this.account}</span>` // 添加高亮部分
        lastIndex = index + this.account.length // 更新查找的起始位置
      }
      if (lastIndex < text.length) {
        // 添加剩余内容
        html += `<span>${text.slice(lastIndex)}</span>`
      }
      return html
    },
    // 初始方法
    initData(mescroll) {
      this.mescroll = mescroll
    },
    // 上拉加载回调
    upCallback(page) {
      this.pageNum = page.num
      this.pageSize = page.size
      this.getDataList()
    },
    // 下拉刷新回调
    downCallback() {
      this.mescroll.resetUpScroll()
    },
    clearSearchText() {
      this.account = ''
      this.pageNum = 1
      this.downCallback()
    },
    getDataList() {
      uni.showLoading({
        title: '加载中...',
        mask: true
      })
      this.$emit('changeSearchText', this.account)
      pageScalperEleAccountApi({
        pageSize: this.pageSize,
        current: this.pageNum,
        eleAccount: this.account,
        endTime: this.searchParams?.endTime,
        beginTime: this.searchParams?.beginTime
      })
        .then(res => {
          uni.hideLoading({ noConflict: true })
          if (res.status) {
            let content = this.sheetList
            if (this.pageNum === 1) {
              content = []
              if (this.selectDefault && this.selectDefault.key && !this.account) {
                content.push(this.selectDefault)
              }
            }
            console.log('content1===>', content)
            let list = res.list || []
            this.total = res.total
            list = !this.account
              ? list
                  .map(item => {
                    return {
                      ...item,
                      key: `${item.eleAccount}-${item.eleSiteCode}-${item.eOrderType}`
                    }
                  })
                  .filter(i => i.key !== this.selectDefault?.key)
              : list.map(item => {
                  return {
                    ...item,
                    key: `${item.eleAccount}-${item.eleSiteCode}-${item.eOrderType}`
                  }
                })
            console.log('list===>', list)
            content = content.concat(list)
            console.log('content2===>', content)
            setTimeout(() => {
              this.sheetList = content
              console.log('sheetList===>', this.sheetList)
              this.mescroll.endByPage(this.sheetList.length, Math.ceil(this.total / this.pageSize))
            }, 500)
          } else {
            uni.showToast({
              title: res.message,
              mask: true,
              icon: 'none'
            })
            setTimeout(() => {
              this.mescroll.endByPage(this.sheetList.length, Math.ceil(this.total / this.pageSize))
            }, 500)
          }
        })
        .finally(() => {
          uni.hideLoading({ noConflict: true })
        })
      // setTimeout(() => {
      //   uni.hideLoading()
      //   this.mescroll.endByPage(this.sheetList.length, this.sheetList.length)
      //   // this.mescroll.endByPage(isArr ? list.length : 0, result.total)
      // }, 500)
    },
    searchBlur() {
      this.focus = false
    },
    searchFocus() {
      this.focus = true
      console.log(this.focus)
    },
    onSearchSheet() {
      this.pageNum = 1
      this.downCallback()
    },
    open() {
      console.log('open=======', this.selectDefault)
      this.$nextTick(() => {
        this.pageNum = 1
        this.account = this.text
        this.$refs.selectSheet.open()
        this.downCallback()
      })
    },
    close() {
      this.$nextTick(() => {
        this.$emit('close')
      })
    },
    radioChange(index, item) {
      this.$emit('change', item)
      this.close()
    }
  }
}
</script>

<style scoped lang="scss">
.select-sheet-pop {
  width: auto;
  .popup-container {
    height: 70vh;
  }
}
.search-wrap {
  padding: 21rpx 20rpx 12rpx 20rpx;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  position: relative;
  .search-area {
    display: flex;
    align-items: center;
    border-radius: 44rpx;
    background: #f2f3f5;
    flex: 1;
  }
  .clear-icon {
    width: 32rpx;
    height: 32rpx;
    padding: 20rpx 32rpx;
  }
  .query-input {
    border-radius: 44rpx;
    background: #f2f3f5;
    padding: 22rpx 40rpx;
    font-size: 28rpx;
    flex: 1;
    position: relative;
    z-index: 10;
  }
  .search-btn {
    font-size: 28rpx;
    font-weight: 500;
    padding-left: 20rpx;
    color: #006aff;
  }
}
.account-count-wen {
  margin-left: 10rpx;
  ::v-deep .zb-tooltip {
    .zb_tooltip__popper {
      width: auto !important;
      font-size: 12px !important;
      width: 170px !important;
      white-space: normal !important;
    }
  }
}
.account-count-img {
  width: 28rpx;
  height: 28rpx;
  margin-left: 8rpx;
  margin-bottom: -2px;
}
.tips {
  background-color: rgba(250, 173, 20, 0.1);
  padding: 14rpx 20rpx;
  color: #faad14;
  font-size: 24rpx;
}
.sheet-list {
  .sheet-column {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 32rpx;
    background-color: #ffffff;
    border-bottom: 1rpx solid #ebeced;
    height: 142rpx;
    .sheet-column-right {
      .check-icon {
        width: 32rpx;
        height: 32rpx;
      }
    }
    .sheet-column-left {
      flex: 1;
      display: flex;
      align-items: center;
      .all-sheet {
        padding-left: 16rpx;
        font-size: 32rpx;
        font-weight: 500;
        color: #1f2835;
      }
      .all-sheet-icon {
        width: 46rpx;
        height: 46rpx;
      }
      .platform-logo {
        width: 46rpx;
        height: 46rpx;
        background-size: 42rpx 42rpx;
      }

      .sheet-column-left-name {
        width: 100%;
        padding-left: 16rpx;
        .name {
          max-width: 540rpx;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
          font-size: 32rpx;
          font-weight: 500;
          color: #1f2835;
        }
        .sheet-account {
          font-size: 24rpx;
          padding-top: 8rpx;
          color: #999da3;
        }
      }
    }
  }
}
</style>
