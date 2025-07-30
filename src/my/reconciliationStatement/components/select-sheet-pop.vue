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
    @close="close"
  >
    <template slot="content">
      <view class="content">
        <view class="search-wrap">
          <input v-model="account" type="text" class="query-input" placeholder="请输入电子面单账号" />
          <view v-if="account" class="search-btn" @tap="onSearchSheet">搜索</view>
        </view>
        <scroll-view scroll-y="true" class="scroll-class">
          <view v-if="sheetList.length > 0" class="sheet-list">
            <view class="item">
              <view class="sheet-column" @tap="radioChange(9999, '')">
                <view class="sheet-column-left">
                  <image
                    class="all-sheet-icon"
                    src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/all-sheet.png"
                  />
                  <view class="all-sheet">全部面单</view>
                </view>
                <view class="sheet-column-right">
                  <image
                    v-if="selectIndex === 9999"
                    class="check-icon"
                    src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gou-checked.png"
                  />
                </view>
              </view>
            </view>
            <view v-for="(item, index) in sheetList" :key="index" class="item">
              <view class="sheet-column" @tap="radioChange(index, item)">
                <view class="sheet-column-left">
                  <view class="platform-logo platform-logo-2"></view>
                  <view class="sheet-column-left-name">
                    <view class="name">某某某专卖店-松江二部网点</view>
                    <view class="sheet-account">ZTO-8201691458630004 </view>
                  </view>
                </view>
                <view class="sheet-column-right">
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
        </scroll-view>
      </view>
    </template>
  </send-popup>
</template>
<script>
const app = getApp()
export default {
  components: {},
  props: {
    pro: {
      type: String,
      default: ''
    },
    selectIndex: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      sheetList: [{}, {}, {}],
      account: '',
      selectSheet: ''
    }
  },
  computed: {},
  mounted() {
    this.open()
  },
  methods: {
    onSearchSheet() {},
    open() {
      console.log('open=======')
      this.$nextTick(() => {
        this.selectSheet = this.selectIndex
        this.$refs.selectSheet.open()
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
