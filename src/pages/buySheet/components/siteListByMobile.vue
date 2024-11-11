<template>
  <view>
    <uni-popup ref="sitePopup" type="bottom" :mask-click="true" @touchmove.stop.prevent="clear">
      <view class="sheet-popup">
        <view class="sheet-popup-reset" :class="choiceSite.siteCode ? '' : 'sheet-popup-reset-disabled'" @tap="reset"
          >重置</view
        >
        <view class="sheet-popup-close" @tap="close"></view>
        <view class="sheet-popup-header">筛选网点</view>
        <view class="site-seach">
          <zto-search-input
            ref="siteSeach"
            v-model="search"
            :searchType="searchType"
            :isFocus="isFocus"
            :placeholdStr="'请输入网点名称或编码'"
            @focus="focus"
            @blur="blur"
            @input="validateSearch"
            @clearWaybill="clearWaybill"
            @confirm="handleSearch"
          ></zto-search-input>
        </view>
        <scroll-view
          :scroll-y="true"
          :scroll-top="scrollTop"
          class="query-result"
          @scrolltolower="searchSiteNext"
          @scroll="scroll"
        >
          <view class="sheet-popup-list">
            <view
              v-for="(item, index) in siteList"
              :key="index"
              class="sheet-popup-item"
              :class="{ checked: choiceSite.siteCode === item.siteCode }"
              @tap="choiceSiteClick(item)"
            >
              <view class="siteName"
                ><span>{{ item.siteName }}</span
                ><span class="siteName-code">（编号：{{ item.siteCode }}）</span></view
              >
              <view class="siteAddress ellipsis">
                <!-- <span>{{ item.outerPhone ? item.outerPhone : '' }}</span> -->
                <!-- <span class="siteAddress-sd">{{ item.siteAddress || '' }}</span> -->
                {{ item.siteAddress || '' }}
              </view>
            </view>
            <view v-if="notMore" class="not-more">{{ !siteList.length ? '搜索网点无结果' : '没有更多了' }}</view>
          </view>
        </scroll-view>
      </view>
    </uni-popup>
  </view>
</template>
<script>
import uniPopup from '@/components/uni-popup/uni-popup'

export default {
  components: {
    uniPopup
  },
  props: {
    siteList: {
      type: Array,
      default: () => []
    },
    siteChecked: {
      type: Object,
      default: () => {}
    },
    pageIndex: {
      type: Number,
      default: 1
    },
    pageSize: {
      type: Number,
      default: 50
    },
    pageTotal: {
      type: Number,
      default: 0
    },
    notMore: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      isFocus: false,
      search: '',
      // 1. default 2. showConcel 3. showSearch
      searchType: 'default',
      oldScrollTop: 0,
      scrollTop: 0, // 滚动条位置
      choiceSite: {}
    }
  },
  watch: {
    siteChecked: {
      handler(newValue, oldValue) {
        this.$nextTick(() => {
          this.choiceSite = JSON.parse(JSON.stringify(newValue || {}))
        })
      },

      immediate: true,
      deep: true
    }
  },
  options: {
    styleIsolation: 'shared',
    virtualHost: true
  },
  methods: {
    reset() {
      this.search = ''
      this.choiceSiteClick({})
    },
    validateSearch(e) {
      const that = this
      console.log('---validateSearch:', e)
      setTimeout(() => {
        // 表情空格过滤
        that.search = e
        that.$emit('handleSearch', 'start', that.search)
      }, 10)
    },
    focus() {
      this.$nextTick(() => {
        this.isFocus = true
      })
    },
    blur() {
      this.isFocus = true
      this.$nextTick(() => {
        this.isFocus = false
      })
    },
    // 清空搜索运单条件
    clearWaybill() {
      this.$nextTick(() => {
        this.search = ''
        this.handleSearch()
      })
    },
    // 取消搜索
    // cancelSearch() {
    //   this.isFocus = false
    //   this.search = ''
    //   if (this.search) {
    //     this.handleSearch()
    //   }
    // },
    // 刷新搜索条件
    handleSearch() {
      this.$emit('handleSearch', 'start', this.search)
    },
    choiceSiteClick(item) {
      if (item.siteCode === this.choiceSite.siteCode) return
      this.$emit('changeChoice', item)
      this.close()
    },
    // 打开弹框
    open() {
      this.$refs.sitePopup.open()
    },
    // 关闭弹框
    close() {
      this.$refs.sitePopup.close()
    },
    // 模糊查询合作网点 - 触底加载
    searchSiteNext() {
      this.$emit('searchSiteNext', this.search)
    },
    scroll(e) {
      this.oldScrollTop = e.detail.scrollTop
    },
    goTop() {
      // 解决view层不同步的问题
      this.scrollTop = this.oldScrollTop
      this.$nextTick(function() {
        this.scrollTop = 0
      })
    },
    clear(e) {
      // TODO nvue 取消冒泡
      e.stopPropagation()
    }
  }
}
</script>
<style scoped lang="scss">
.sheet-popup {
  position: relative;
  background: #fff;
  border-top-left-radius: 24rpx;
  border-top-right-radius: 24rpx;
  .sheet-popup-reset {
    width: 80rpx;
    height: 32rpx;
    position: absolute;
    text-align: center;
    font-size: 28rpx;
    left: 28rpx;
    top: 28rpx;
    opacity: 1;
    pointer-events: auto;
    &.sheet-popup-reset-disabled {
      pointer-events: none !important;
      opacity: 0.7;
    }
  }
  .sheet-popup-close {
    width: 56rpx;
    height: 56rpx;
    background: url('https://fscdn.zto.com/fs41/M08/8F/B4/CgRReWQSfXiASxhRAAACRPMyPPk730.png') no-repeat center center;
    background-size: 50%;
    position: absolute;
    right: 14rpx;
    top: 14rpx;
  }
  .sheet-popup-header {
    line-height: 90rpx;
    font-size: 32rpx;
    font-weight: 500;
    color: #333;
    text-align: center;
    // border-bottom: 1px solid #eee;
  }
  .site-seach {
    position: relative;
    height: 92rpx;
    box-sizing: border-box;
    // &::after {
    //   position: absolute;
    //   content: '';
    //   left: 0;
    //   bottom: 0;
    //   right: 0;
    //   height: 1rpx;
    //   z-index: 2;
    //   border-bottom: 1rpx solid #ededed;
    // }
  }
  ::v-deep {
    .search-wrap {
      height: 92rpx !important;
      position: absolute !important;
    }
  }
  .query-result {
    width: 100%;
    height: 686rpx;
    overflow: hidden;
  }
  .sheet-popup-list {
    .sheet-popup-item {
      padding: 30rpx 28rpx;
      font-size: 28rpx;
      line-height: 42rpx;
      color: #333;
      border-bottom: 1px solid #eee;
      // position: relative;
      &.checked {
        color: #0659ee;
        background: url('https://fscdn.zto.com/fs41/M0B/6D/04/CgRReWawLKuACd1FAAAD53c0DMg245.png') no-repeat 680rpx
          center;
        background-size: 32rpx;
      }
      &:last-child {
        border: 0;
        margin-bottom: calc(env(safe-area-inset-bottom));
      }
      .siteName {
        color: #1f2835;
        font-size: 28rpx;
        .siteName-code {
          color: #999da3;
        }
      }
      .siteAddress {
        color: #999da3;
        font-size: 28rpx;
        max-width: 640rpx;
        margin-top: 16rpx;
      }
    }
    .not-more {
      padding: 20rpx 0;
      text-align: center;
      font-size: 24rpx;
      line-height: 40rpx;
      color: #999;
    }
  }
}
.ellipsis {
  white-space: nowrap; /* 确保文本在一行内显示 */
  overflow: hidden; /* 隐藏溢出的内容 */
  text-overflow: ellipsis; /* 使用省略号表示文本溢出 */
}
</style>
