<script>
import { mapState } from 'vuex'

export default {
  name: 'shareSheet',
  components: {},
  data() {
    return {
      selectH: 200,
      searchList: [{}],
      focus: false,
      selectSheetObj: null,
      search: '',
      shareType: '',
      number: '',
      checked: true
    }
  },
  computed: {
    ...mapState({
      selectShop: state => state.shareSheet.selectShop, // 选中的合作网点
      selectOtherShop: state => state.shareSheet.selectOtherShop
    }),
    isDisabled() {
      return !this.selectSheetObj || !this.shareType || (this.shareType === 2 && !this.number)
    }
  },
  mounted() {
    console.log(this.selectShop)
  },
  methods: {
    focusInput(e) {
      console.log(e)
      uni.navigateTo({
        url: '/my/shareSearchShop/shareSearchShop'
      })
    },
    selectSheet(item) {
      console.log(item)
      this.selectSheetObj = '123123'
    },
    clearSearch() {
      this.search = ''
    },
    searchSheet() {
      console.log('searchSheet=====')
    },
    searchBlur() {
      console.log('searchBlur=====')
      this.focus = false
    },
    selectType(index) {
      this.shareType = index
    },
    sureShare() {
      if (!this.selectSheetObj) {
        uni.showToast({
          title: '请输入要共享的电子面单账号',
          icon: 'none'
        })
        return
      }
      if (!this.shareType) {
        uni.showToast({
          title: '请选择要共享的共享方式',
          icon: 'none'
        })
        return
      }
      if (this.shareType === 2 && !this.number) {
        uni.showToast({
          title: '请输入要设置的额度',
          icon: 'none'
        })
        return
      }
      console.log(this.selectSheetObj)
    },
    goH5() {
      uni.navigateTo({
        url: '/pages/openH5View/index?scene=http://localhost:8081/test'
      })
    }
  }
}
</script>

<template>
  <view class="share-shop-list-wrap">
    <view class="share-wrap">
      <view class="share-shop">
        <view class="share-header">选择店铺</view>
        <view class="share-shop-info" @tap.stop.prevent="focusInput">
          <view v-if="!selectShop || !selectShop.data" class="share-shop-info-left">
            <view class="share-shop-placeholder">请选中要共享的店铺</view>
          </view>
          <view v-else class="share-shop-info-left">
            <image
              class="share-platform-icon"
              src="https://fscdn.zto.com/fs41/M09/8D/C1/CgRReWQRkzaAYfcTAAAHI10q32Y713.png"
            ></image>
            <view class="share-shop-name">{{ selectShop.data }}刘璟瑶的小店啊-松江五部</view>
          </view>
          <view class="share-shop-info-right">
            <image
              class="right-icon"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/right-icon-gray.png"
            ></image>
          </view>
        </view>
      </view>
      <view class="share-shop">
        <view class="share-header">选择该店铺下的电子面单</view>
        <view class="share-shop-sheet-list">
          <view class="share-shop-sheet-col">
            <view class="share-shop-sheet-col-left">
              <view class="sheet-name">刘静瑶的小店-上海总部-ZTO888888888</view>
              <view class="sheet-number">面单余额：100</view>
            </view>
            <view class="share-shop-sheet-col-right">
              <checkbox :checked="checked" />
            </view>
          </view>
          <view class="share-shop-sheet-col">
            <view class="share-shop-sheet-col-left">
              <view class="sheet-name">刘静瑶的小店-上海总部-ZTO888888888</view>
              <view class="sheet-number">面单余额：100</view>
            </view>
            <view class="share-shop-sheet-col-right">
              <checkbox :checked="checked" />
            </view>
          </view>
          <view class="share-shop-sheet-col">
            <view class="share-shop-sheet-col-left disabled">
              <view class="sheet-name"
                ><view>刘静瑶的小店-上海总部-ZTO888888888</view><view class="tag">禁用</view></view
              >
              <view class="sheet-number">面单余额：100</view>
            </view>
            <view class="share-shop-sheet-col-right"> </view>
          </view>
          <view class="more-btn">
            <view class="more-text">更多面单</view>
            <image
              class="more-icon"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/arrow-down.png"
            ></image>
          </view>
        </view>
      </view>
    </view>
    <view class="share-wrap">
      <view class="share-shop">
        <view class="share-header">对方店铺</view>
        <view class="share-shop-info" @tap.stop.prevent="focusInput">
          <view v-if="!selectShop" class="share-shop-info-left">
            <view class="share-shop-placeholder">请选中对方店铺名称</view>
          </view>
          <view v-else class="share-shop-info-left">
            <image
              class="share-platform-icon"
              src="https://fscdn.zto.com/fs41/M09/8D/C1/CgRReWQRkzaAYfcTAAAHI10q32Y713.png"
            ></image>
            <view class="share-shop-name">刘璟瑶的小店啊-松江五部</view>
          </view>
          <view class="share-shop-info-right">
            <image
              class="right-icon"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/right-icon-gray.png"
            ></image>
          </view>
        </view>
      </view>
      <view class="share-shop">
        <view class="share-header">选择要共享给的管家账号</view>
        <view class="share-shop-sheet-list">
          <view class="share-shop-sheet-col">
            <view class="share-shop-sheet-col-left">
              <view class="sheet-name">刘静瑶的小店-上海总部-ZTO888888888</view>
            </view>
            <view class="share-shop-sheet-col-right">
              <checkbox :checked="checked" />
            </view>
          </view>
          <view class="share-shop-sheet-col">
            <view class="share-shop-sheet-col-left">
              <view class="sheet-name">刘静瑶的小店-上海总部-ZTO888888888</view>
            </view>
            <view class="share-shop-sheet-col-right">
              <checkbox :checked="checked" />
            </view>
          </view>
          <view class="share-shop-sheet-col">
            <view class="share-shop-sheet-col-left disabled">
              <view class="sheet-name"
                ><view>刘静瑶的小店-上海总部-ZTO888888888</view><view class="tag">禁用</view></view
              >
            </view>
            <view class="share-shop-sheet-col-right"> </view>
          </view>
          <view class="more-btn">
            <view class="more-text">更多账号</view>
            <image
              class="more-icon"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/arrow-down.png"
            ></image>
          </view>
        </view>
      </view>
    </view>
    <view class="share-wrap">
      <view class="share-shop">
        <view class="share-header">共享方式</view>
        <view class="share-type-list">
          <view class="share-type-col" :class="shareType === 1 ? 'active' : ''" @tap.stop.prevent="selectType(1)"
            >无限额</view
          >
          <view class="share-type-col" :class="shareType === 2 ? 'active' : ''" @tap.stop.prevent="selectType(2)"
            >限定使用额度</view
          >
        </view>
      </view>
      <view v-if="shareType === 2" class="share-shop">
        <view class="share-header">设置使用额度</view>
        <view class="share-col">
          <input v-model="number" type="text" class="share-input" placeholder="请输入要设置的额度" />
        </view>
      </view>
    </view>
    <view class="footer">
      <view class="bottom-list">
        <view class="bottom-primary-btn" :class="isDisabled ? 'disabled' : ''" @tap.stop.prevent="sureShare">
          确认共享
        </view>
      </view>
    </view>
  </view>
</template>

<style scoped lang="scss">
.share-shop-list-wrap {
  padding-bottom: 200rpx;
}
.share-wrap {
  margin: 20rpx;
  background-color: #ffffff;
  border-radius: 24rpx;
  .share-shop {
    padding: 32rpx 28rpx;
    border-bottom: 1rpx solid #f5f5f6;
    &:last-child {
      border-bottom: none;
    }
    .share-shop-sheet-list {
      .more-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        .more-text {
          font-size: 24rpx;
          color: #5c626c;
        }
        .more-icon {
          width: 36rpx;
          height: 36rpx;
        }
      }
      .share-shop-sheet-col {
        border-radius: 20rpx;
        background: #f8f9fa;
        padding: 24rpx 28rpx;
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 20rpx;

        .share-shop-sheet-col-left {
          &.disabled {
            opacity: 0.3;
          }
          .sheet-name {
            font-size: 28rpx;
            color: #1f2835;
            display: flex;
            align-items: center;
            .tag {
              border-radius: 8rpx;
              background: #c2c4c8;
              border: 1rpx solid #fafafa;
              font-size: 22rpx;
              font-weight: 600;
              color: #ffffff;
              padding: 4rpx 8rpx;
              margin-left: 6rpx;
            }
          }
          .sheet-number {
            font-size: 24rpx;
            padding-top: 16rpx;
            color: #999da3;
          }
        }
      }
    }
    .share-type-list {
      padding-bottom: 8rpx;
      display: flex;
      .share-type-col {
        margin-right: 24rpx;
        padding: 8rpx 32rpx;
        border-radius: 351rpx;
        background: #f2f3f5;
        font-size: 28rpx;
        color: #1f2835;
        &.active {
          background: #e6f0ff;
          color: #006aff;
        }
      }
    }
    .share-shop-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      .share-shop-info-right {
        width: 36rpx;
        height: 36rpx;
        .right-icon {
          width: 36rpx;
          height: 36rpx;
        }
      }
      .share-shop-info-left {
        display: flex;
        align-items: center;
        .share-shop-placeholder {
          font-size: 32rpx;
          color: #c2c4c8;
        }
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
    .share-col {
      position: relative;
      display: flex;
      align-items: center;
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
    .share-header {
      font-size: 28rpx;
      color: #5c626c;
      padding-bottom: 32rpx;
    }
    .share-input {
      font-size: 32rpx;
      height: 68rpx;
      flex: 1;
    }
  }
}
.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  padding-bottom: env(safe-area-inset-bottom);
  background-color: #ffffff;
  z-index: 100;
  .bottom-list {
    display: flex;
    align-items: center;
    justify-content: space-evenly;

    padding: 20rpx 32rpx;
    .bottom-default-btn {
      text-align: center;
      border-radius: 44rpx;
      border: 2rpx solid #e0e1e3;
      width: 100%;
      padding: 20rpx 0;
      font-size: 32rpx;
      color: #1f2835;
    }
    .bottom-primary-btn {
      text-align: center;
      border-radius: 44rpx;
      background-color: #006aff;
      padding: 20rpx 0;
      width: 100%;
      font-size: 32rpx;
      color: #ffffff;
      &.disabled {
        opacity: 0.3;
      }
    }
  }
}
.tui-dropdownlist-mask {
  position: fixed;
  top: 208rpx;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 9;
  transition: all 0.2s ease-in-out;
  opacity: 0;
  visibility: hidden;
  overflow: hidden;

  &.tui-mask-show {
    opacity: 1;
    visibility: visible;
  }
}
.tui-dropdownlist {
  width: 100%;
  position: absolute;
  background: #fff;
  overflow: hidden;
  box-sizing: border-box;
  // padding-top: 10rpx;
  // padding-bottom: 26rpx;
  left: 0;
  top: 208rpx;
  visibility: hidden;
  transition: all 0.2s ease-in-out;
  z-index: 101;
  overflow-y: auto;
  &.tui-dropdownlist-show {
    visibility: visible;
  }
  .sheet-item {
    display: flex;
    align-items: center;
    border-bottom: 1rpx solid #ededed;
    padding: 24rpx 36rpx;
    .platform-icon {
      width: 36rpx;
      height: 36rpx;
    }
    .sheet-info {
      padding-left: 12rpx;
      .sheet-name {
        color: #1f2835;
        font-size: 28rpx;
      }
      .sheet-account {
        color: #999da3;
        font-size: 24rpx;
        padding-top: 8rpx;
      }
    }
  }
  .tui-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 112rpx;
    border-bottom: 1rpx solid #ededed;
    padding: 0 40rpx;
    font-size: 28rpx;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #333333;
    line-height: 28rpx;
    &:last-child {
      border-bottom: none;
    }
    .tui-item-txt {
      &.active {
        color: #006aff;
      }
    }
    .tui-item-img {
      width: 32rpx;
      height: 32rpx;
    }
  }

  .uni-date-changed {
    padding-top: 12rpx;
    height: 80rpx;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
    .regainPay {
      width: 300rpx;
      height: 80rpx;
      box-sizing: border-box;
      border-radius: 40rpx;
      border: 2rpx solid #0659ee;
      background: #fff;
      font-size: 32rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #0659ee;
      line-height: 78rpx;
      text-align: center;
      margin-right: 34rpx;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .uni-datetime-picker--btn {
      width: 300rpx;
      height: 80rpx;
      box-sizing: border-box;
      border-radius: 40rpx;
      background: #0659ee;
      font-size: 32rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #fff;
      line-height: 80rpx;
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }

  .option-list-inner {
    padding: 10rpx 20rpx;
    display: flex;
    justify-content: space-between;
    align-items: center;
    overflow: visible;
  }
  .time-type-btn {
    font-size: 24rpx;
    line-height: 60rpx;
    padding: 0rpx 30rpx;
    box-sizing: border-box;
    text-align: center;
    border-radius: 30rpx;
    color: #333;
    background: #f3f3f3;

    &.fromCheck {
      padding: 0;
      margin: 0 5rpx;
      width: 170rpx;
    }

    &.active {
      color: #006aff;
      background: rgb(238, 246, 255);
    }
  }
}
</style>
