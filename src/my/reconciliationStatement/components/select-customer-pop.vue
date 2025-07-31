<template>
  <send-popup
    ref="sheetCustomer"
    class="customer-customer-pop"
    title="选择客户"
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
          <input
            v-model="account"
            :focus="focus"
            type="text"
            class="query-input"
            placeholder="请输入客户名称/手机号后四位"
            @focus="searchFocus"
            @blur="searchBlur"
          />
          <view v-if="account || focus" class="search-btn" @tap="onSearchCustomer">搜索</view>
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
          <view v-if="customerList.length > 0" class="customer-list">
            <view class="item">
              <view class="customer-column" @tap="radioChange(9999, '')">
                <view class="customer-column-left">
                  <view class="all-customer">全部客户</view>
                </view>
                <view class="customer-column-right">
                  <image
                    v-if="selectIndex === 9999"
                    class="check-icon"
                    src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gou-checked.png"
                  />
                </view>
              </view>
            </view>
            <view v-for="(item, index) in customerList" :key="index" class="item">
              <view class="customer-column" @tap="radioChange(index, item)">
                <view class="customer-column-left">
                  <view class="customer-column-left-name">
                    <view class="customer-detail">
                      <view class="customer-name">刘媛媛</view>
                      <view class="customer-phone">188****6378</view>
                    </view>
                    <view class="customer-address">ZTO-8201691458630004 </view>
                  </view>
                </view>
                <view class="customer-column-right">
                  <image
                    v-if="index === selectIndex"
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

export default {
  components: { MescrollUni },
  props: {
    pro: {
      type: String,
      default: ''
    },
    selectIndex: {
      type: [Number, String],
      default: 9999
    },
    sheet: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      pageName: 'selectCustomerPop',
      customerList: [{}, {}, {}],
      account: '',
      sheetCustomer: '',
      focus: false,
      upOptions: {
        auto: false,
        textLoading: '加载中 ...', // 上拉加载中的文本
        textNoMore: '- 没有更多了 -', // 没有更多数据的提示文本
        page: { num: 0, size: 20 }, // 默认值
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
      pageSize: 10
    }
  },
  computed: {},
  mounted() {
    this.open()
  },
  methods: {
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
    getDataList() {
      uni.showLoading()
      setTimeout(() => {
        uni.hideLoading()
        this.mescroll.endByPage(this.customerList.length, this.customerList.length)
        // this.mescroll.endByPage(isArr ? list.length : 0, result.total)
      }, 500)
    },
    searchBlur() {
      this.focus = false
    },
    searchFocus() {
      this.focus = true
      console.log(this.focus)
    },
    onSearchCustomer() {},
    open() {
      console.log('open=======')
      this.$nextTick(() => {
        this.sheetCustomer = this.selectIndex
        this.$refs.sheetCustomer.open()
      })
    },
    close() {
      this.$nextTick(() => {
        this.$emit('close')
      })
    },
    radioChange(index, item) {
      this.$emit('change', { index, item })
      this.close()
    }
  }
}
</script>

<style scoped lang="scss">
.search-wrap {
  padding: 21rpx 20rpx 12rpx 20rpx;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  border-bottom: 1rpx solid #f5f5f6;
  .query-input {
    border-radius: 44rpx;
    background: #f2f3f5;
    padding: 22rpx 40rpx;
    font-size: 28rpx;
    flex: 1;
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
.scroll-class {
  height: 60vh;
}
.customer-list {
  .customer-column {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 32rpx;
    background-color: #ffffff;
    border-bottom: 1rpx solid #ebeced;
    height: 142rpx;
    .customer-column-right {
      .check-icon {
        width: 32rpx;
        height: 32rpx;
      }
    }
    .customer-column-left {
      flex: 1;
      display: flex;
      align-items: center;
      .all-customer {
        padding-left: 16rpx;
        font-size: 32rpx;
        font-weight: 500;
        color: #1f2835;
      }
      .all-customer-icon {
        width: 46rpx;
        height: 46rpx;
      }
      .platform-logo {
        width: 46rpx;
        height: 46rpx;
        background-size: 42rpx 42rpx;
      }

      .customer-column-left-name {
        width: 100%;
        padding-left: 16rpx;
        .customer-detail {
          display: flex;
          align-items: center;
          .customer-name {
            max-width: 300rpx;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            font-size: 28rpx;
            font-weight: 600;
            color: #1f2835;
          }
          .customer-mobile {
            font-size: 28rpx;
            padding-left: 16rpx;
            color: #999da3;
          }
        }

        .customer-address {
          font-size: 24rpx;
          padding-top: 8rpx;
          color: #999da3;
        }
      }
    }
  }
}
</style>
